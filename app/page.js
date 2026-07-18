import Link from 'next/link';
import { getArticles } from '../lib/articles';
import HomeLibrary from '../components/HomeLibrary';
import NewsletterForm from '../components/NewsletterForm';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  const articles = getArticles();
  
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-eyebrow">Looking a Little Closer</span>
          <h1 className="kinetic-head">
            <span className="line"><span>Things Worth</span></span>
            <span className="line"><span>Understanding</span></span>
          </h1>
          <div className="hero-sub">
            <p>Some questions stay with me longer than others. Instead of settling for the first answer I find, I like to slow down, learn a little more, and see where my curiosity leads. This is where I share what I discover, one idea at a time.</p>
          </div>
        </div>
      </section>

      {/* Library and Categories Component */}
      <HomeLibrary initialArticles={articles} />

      {/* Final CTA Section */}
      <section className="final-cta reveal">
        <h2>One Question Always Leads to Another</h2>
        <p>Every blog begins with a question I wanted to understand a little better. If you'd like to see where the next one leads, I'd love to have you along.</p>
      </section>

      {/* Newsletter Signup Form */}
      <NewsletterForm />

      {/* Initialize Scroll Reveal Animations */}
      <ScrollReveal />
    </main>
  );
}
