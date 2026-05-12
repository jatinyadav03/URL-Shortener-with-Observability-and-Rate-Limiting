import './globals.css';

export const metadata = {
  title: 'Premium URL Shortener',
  description: 'A modern, fast, and secure URL shortener with real-time analytics, rate limiting, and observability.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="container" style={{ paddingBottom: '0', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
            <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: 'var(--primary)' }}>Short</span>Link
            </a>
          </div>
          <nav>
            <a href="https://github.com/jatinyadav03/URL-Shortener-with-Observability-and-Rate-Limiting.git" target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>GitHub</a>
          </nav>
        </header>
        {children}
        <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem', borderTop: '1px solid var(--card-border)' }}>
          Built with Next.js, MongoDB, and Vanilla CSS.
        </footer>
      </body>
    </html>
  );
}
