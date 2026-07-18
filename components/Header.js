"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark-mode');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  };

  const handleScrollToLibrary = (e) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById('library');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#library';
    }
  };

  const handleScrollToSubscribe = (e) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById('subscribe');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If not on homepage, redirect to home and append hash
      window.location.href = '/#subscribe';
    }
  };

  return (
    <>
      <header>
        <Link href="/" className="logo">
          Shikha Patel
        </Link>
        
        {/* Desktop Navigation */}
        <div className="header-right">
          <nav>
            <Link href="/about">About</Link>
            <a href="#library" onClick={handleScrollToLibrary}>Blog</a>
          </nav>
          
          <div className="cta-theme-group">
            <button className="nav-cta header-desktop-cta" onClick={handleScrollToSubscribe}>
              Subscribe
            </button>

            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={20} className="theme-icon" /> : <Sun size={20} className="theme-icon" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={`menu-btn ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
        <a href="#library" onClick={handleScrollToLibrary}>Blog</a>
        <div className="mobile-cta-row">
          <button className="nav-cta" onClick={handleScrollToSubscribe}>
            Subscribe
          </button>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} className="theme-icon" /> : <Sun size={20} className="theme-icon" />}
          </button>
        </div>
      </div>
    </>
  );
}
