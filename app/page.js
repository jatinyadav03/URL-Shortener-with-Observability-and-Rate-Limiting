'use client';

import { useState } from 'react';
import { Link2, Copy, Check, BarChart3, AlertCircle } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ originalUrl: url, customCode }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setResult({
        original: data.originalUrl,
        short: `${window.location.origin}/${data.shortCode}`,
        code: data.shortCode
      });
      setUrl('');
      setCustomCode('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (result) {
      await navigator.clipboard.writeText(result.short);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Shorten Your Links</h1>
        <p className={styles.subtitle}>
          A premium, fast, and secure URL shortener with built-in analytics and rate limiting.
        </p>
      </div>

      <div className={`card ${styles.formCard} animate-fade-in`}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="url">Destination URL</label>
            <input
              type="url"
              id="url"
              className="input-field"
              placeholder="https://example.com/very/long/url..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="custom">Custom Alias (Optional)</label>
            <input
              type="text"
              id="custom"
              className="input-field"
              placeholder="e.g. my-campaign"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
            />
          </div>

          {error && (
            <div className={styles.formGroup}>
              <p className={styles.errorMsg}>
                <AlertCircle size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                {error}
              </p>
            </div>
          )}

          <div className={styles.buttonContainer}>
            <button type="submit" className="btn-primary" disabled={loading || !url}>
              {loading ? 'Shortening...' : (
                <>
                  Shorten URL <Link2 size={18} />
                </>
              )}
            </button>
          </div>
        </form>

        {result && (
          <div className={`card ${styles.resultCard} animate-fade-in`}>
            <h3>Your Short URL is Ready!</h3>
            <div className={styles.shortUrlContainer}>
              <a href={result.short} target="_blank" rel="noopener noreferrer" className={styles.shortUrl}>
                {result.short}
              </a>
              <button onClick={copyToClipboard} className={styles.copyBtn} title="Copy to clipboard">
                {copied ? <Check size={20} color="var(--success)" /> : <Copy size={20} />}
              </button>
            </div>
            
            <a href={`/stats/${result.code}`} className={styles.statsLink}>
              <BarChart3 size={16} /> View Analytics for this link
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
