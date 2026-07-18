import { getArticles } from '../../lib/articles';
import BlogIndex from '../../components/BlogIndex';

export default function BlogPage() {
  const articles = getArticles();
  
  return (
    <main className="min-h-screen">
      <BlogIndex initialArticles={articles} />
    </main>
  );
}
