"use client";

import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHasError(false);

    const emailTrimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);

    if (!isValid) {
      setHasError(true);
      setStatus('error');
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: emailTrimmed }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setEmail('');
        setMessage("You're on the list. Thank you for reading.");
      } else {
        setStatus('error');
        setHasError(true);
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus('error');
      setHasError(true);
      setMessage("Failed to subscribe. Please check your connection.");
    }
  };

  return (
    <section className="newsletter reveal" id="subscribe" style={{ opacity: 1, transform: 'none' }}>
      <h2>Keep Reading</h2>
      {status !== 'idle' && message && (
        <p id="newsletterMsg" className={hasError ? 'text-red font-medium' : ''}>
          {message}
        </p>
      )}
      
      {status !== 'success' && (
        <form onSubmit={handleSubmit} className="form-row" id="newsletterForm">
          <input
            type="email"
            id="newsletterEmail"
            placeholder="your email address"
            aria-label="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (hasError) {
                setHasError(false);
                setMessage('');
              }
            }}
            style={{
              borderColor: hasError ? 'var(--red)' : 'var(--ink)',
            }}
            disabled={status === 'loading'}
          />
          <button 
            type="submit" 
            id="newsletterBtn"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      )}
    </section>
  );
}
