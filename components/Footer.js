import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Left Column */}
          <div className="footer-col brand-col">
            <h3>Shikha Patel</h3>
            <p>Writing about the questions that make me stop and think.</p>
          </div>
          
          {/* Middle Column */}
          <div className="footer-col links-col">
            <h4>Explore</h4>
            <nav>
              <Link href="/about">About</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/#subscribe">Subscribe</Link>
            </nav>
          </div>
          
          {/* Right Column */}
          <div className="footer-col links-col">
            <h4>Elsewhere</h4>
            <nav>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="mailto:hello@shikhapatel.com">Email</a>
            </nav>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© 2026 Shikha Patel</p>
          <p>Built with curiosity.</p>
        </div>
      </div>
    </footer>
  );
}
