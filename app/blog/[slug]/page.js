import { getArticleBySlug, getArticles } from '../../../lib/articles';
import { marked } from 'marked';
import Link from 'next/link';
import ArticleCard from '../../../components/ArticleCard';
import NewsletterForm from '../../../components/NewsletterForm';
import ScrollReveal from '../../../components/ScrollReveal';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const articles = getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  // Parse markdown body to HTML
  const contentHtml = marked.parse(article.content || '');

  // Format date
  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Fetch all articles to compute related articles
  const allArticles = getArticles();
  
  // Filter out the current article and find related articles
  const otherArticles = allArticles.filter((a) => a.slug !== params.slug);
  
  // Prefer other articles with the same tag, then fall back to recent ones
  const relatedArticles = [
    ...otherArticles.filter((a) => a.tag === article.tag),
    ...otherArticles.filter((a) => a.tag !== article.tag)
  ].slice(0, 3); // Show top 3 related articles

  return (
    <main className="min-h-screen">
      {/* Article Header / Hero */}
      <article className="hero pb-6">
        <div className="mb-6">
          <Link href="/blog" className="btn-ghost font-semibold text-sm">
            ← Back to blog
          </Link>
        </div>
        
        <span className="card-body p-0 block mb-6">
          <span className="tag inline-block">{article.tag}</span>
        </span>

        <h1 className="font-archivo text-4xl md:text-5xl font-extrabold tracking-tight line-clamp-none max-w-4xl text-left leading-tight">
          {article.title}
        </h1>

        <p className="text-sm text-ink-soft mt-4 font-medium">
          Published on {formattedDate} • Written by Shikha Patel
        </p>
      </article>

      {/* Main Body Content */}
      <section className="grid-section reveal pt-0">
        <div className="bg-paper border border-line rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-left">
          <div 
            className="prose"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </div>
      </section>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <section className="grid-section reveal border-t border-line pt-16">
          <div className="grid-head">
            <h2>Related articles</h2>
            <p>More evidence-based insights that you might find interesting.</p>
          </div>
          <div className="grid">
            {relatedArticles.map((rel) => (
              <ArticleCard
                key={rel.slug}
                slug={rel.slug}
                title={rel.title}
                tag={rel.tag}
                excerpt={rel.excerpt}
              />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter Signup Form */}
      <NewsletterForm />

      {/* Initialize Scroll Reveal Animations */}
      <ScrollReveal />
    </main>
  );
}
