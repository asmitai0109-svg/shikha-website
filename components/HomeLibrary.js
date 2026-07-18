"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HomeLibrary({ initialArticles }) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [isFading, setIsFading] = useState(false);

  // Helper to calculate estimated reading time
  const getReadingTime = (content) => {
    if (!content) return "1 min read";
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 200));
    return `${minutes} min read`;
  };

  const handleCategorySelect = (tag) => {
    setIsFading(true);
    setTimeout(() => {
      setSelectedTag(prev => prev === tag ? "All" : tag);
      setIsFading(false);
    }, 200);
  };

  const handleCardClick = (tag) => {
    handleCategorySelect(tag);
    // Smoothly scroll to the article library section
    const element = document.getElementById('library');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredArticles = selectedTag === "All"
    ? initialArticles
    : initialArticles.filter(article => article.tag === selectedTag);

  return (
    <>
      {/* Category Section */}
      <section className="rail-section reveal">
        <div className="rail-head">
          <h2>Start Anywhere</h2>
        </div>
        <div className="rail">
          {/* Card 01 - Nutrition */}
          <div 
            onClick={() => handleCardClick("Nutrition")}
            className={`pill-card clickable-card ${selectedTag === "Nutrition" ? "active-card" : ""}`}
            style={{ cursor: 'pointer' }}
          >
            <span className="num">01</span>
            <h3>Nutrition</h3>
            <p>Breakfast cereals, salt intake, reading food labels, and common food myths.</p>
          </div>

          {/* Card 02 - Child Health */}
          <div 
            onClick={() => handleCardClick("Child Health")}
            className={`pill-card clickable-card ${selectedTag === "Child Health" ? "active-card" : ""}`}
            style={{ cursor: 'pointer' }}
          >
            <span className="num">02</span>
            <h3>Child Health</h3>
            <p>Analyzing vitamin gummies, modern nutrient gaps, and child development.</p>
          </div>

          {/* Card 03 - Mental Health */}
          <div 
            onClick={() => handleCardClick("Mental Health")}
            className={`pill-card clickable-card ${selectedTag === "Mental Health" ? "active-card" : ""}`}
            style={{ cursor: 'pointer' }}
          >
            <span className="num">03</span>
            <h3>Mental Health</h3>
            <p>The effects of screen time and modern lifestyles on a child's mental well-being.</p>
          </div>
        </div>
      </section>

      {/* Library Section */}
      <section className="library-section" id="library">
        <div className="library-head">
          <h2>Browse Articles</h2>
        </div>

        {/* Dynamic Editorial List */}
        <div className={`editorial-list ${isFading ? 'fading' : ''}`}>
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => {
              const readTime = getReadingTime(article.content);
              return (
                <div key={article.slug} className="editorial-list-item">
                  <div className="article-meta-row">
                    <span className="editorial-item-tag">{article.tag}</span>
                    <span className="read-time">{readTime}</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="editorial-item-excerpt">{article.excerpt}</p>
                  <Link href={`/blog/${article.slug}`} className="editorial-read-btn">
                    Read article &rarr;
                  </Link>
                </div>
              );
            })
          ) : (
            <div className="no-results bg-paper border border-line rounded-3xl p-12 text-center">
              <p className="text-ink-soft mb-4">No articles published in this category yet.</p>
              <button 
                onClick={() => handleCategorySelect("All")} 
                className="btn-primary text-xs py-2 px-4"
              >
                Show All Articles
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
