"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function BlogIndexContent({ initialArticles }) {
  const searchParams = useSearchParams();
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    const tag = searchParams.get('tag');
    const validTags = ["Nutrition", "Child Health", "Mental Health"];
    if (tag && validTags.includes(tag)) {
      setSelectedTag(tag);
    } else {
      setSelectedTag("All");
    }
  }, [searchParams]);

  const filteredArticles = selectedTag === "All"
    ? initialArticles
    : initialArticles.filter(article => article.tag === selectedTag);

  return (
    <div className="category-page-container">
      {/* Category Header */}
      <header className="category-header">
        <h1 className="category-title">Browse Articles</h1>
        <p className="category-intro">
          A collection of evidence-based articles written in simple language to help readers understand everyday health questions.
        </p>
      </header>

      {/* Editorial Vertical List of Articles */}
      <div className="editorial-list">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <div key={article.slug} className="editorial-list-item">
              <span className="editorial-item-tag">{article.tag}</span>
              <h3>{article.title}</h3>
              <p className="editorial-item-excerpt">{article.excerpt}</p>
              <Link href={`/blog/${article.slug}`} className="editorial-read-btn">
                Read article &rarr;
              </Link>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-paper border border-line rounded-3xl">
            <p className="text-ink-soft">No articles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BlogIndex({ initialArticles }) {
  return (
    <Suspense fallback={<div className="text-center py-20 text-ink-soft">Loading articles...</div>}>
      <BlogIndexContent initialArticles={initialArticles} />
    </Suspense>
  );
}
