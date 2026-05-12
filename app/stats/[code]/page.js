'use client';

import { use, useEffect, useState } from 'react';
import { ExternalLink, Users, MousePointerClick, Activity, Globe } from 'lucide-react';
import styles from './page.module.css';

export default function StatsPage({ params }) {
  const { code } = use(params);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(`/api/stats/${code}`);
        const json = await res.json();

        if (!res.ok) {
          throw new Error(json.error || 'Failed to fetch stats');
        }

        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [code]);

  if (loading) {
    return <div className={styles.loading}>Loading analytics...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!data) return null;

  return (
    <main className={`container ${styles.main}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Analytics for /{data.shortCode}</h1>
          <a href={data.originalUrl} target="_blank" rel="noopener noreferrer" className={styles.originalUrl}>
            {data.originalUrl} <ExternalLink size={16} />
          </a>
        </div>
        <a href="/" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
          Shorten Another URL
        </a>
      </div>

      <div className={styles.statsGrid}>
        <div className={`card ${styles.statCard}`}>
          <div className={styles.statValue}>{data.totalClicks}</div>
          <div className={styles.statLabel}><MousePointerClick size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />Total Clicks</div>
        </div>
        <div className={`card ${styles.statCard}`}>
          <div className={styles.statValue}>{data.uniqueClicks}</div>
          <div className={styles.statLabel}><Users size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />Unique Visitors</div>
        </div>
        <div className={`card ${styles.statCard}`}>
          <div className={styles.statValue}>{data.recentClicks}</div>
          <div className={styles.statLabel}><Activity size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />Last 7 Days</div>
        </div>
      </div>

      <div className={styles.dashboardGrid}>
        <div className="card">
          <h2 className={styles.panelTitle}><Globe size={20} /> Top Referrers</h2>
          {data.topReferrers.length > 0 ? (
            <ul className={styles.list}>
              {data.topReferrers.map((ref, i) => (
                <li key={i} className={styles.listItem}>
                  <span className={styles.itemLabel}>{ref.name}</span>
                  <span className={styles.itemValue}>{ref.count} clicks</span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No referrers data available yet.</p>
          )}
        </div>

        <div className="card">
          <h2 className={styles.panelTitle}><Activity size={20} /> Recent Activity</h2>
          {data.recentActivity.length > 0 ? (
            <ul className={styles.list}>
              {data.recentActivity.map((activity, i) => (
                <li key={i} className={styles.listItem}>
                  <span className={styles.itemDate}>
                    {new Date(activity.timestamp).toLocaleString()}
                  </span>
                  <span className={styles.itemValue} style={{ fontSize: '0.85rem', maxWidth: '50%', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {activity.referrer || 'Direct'}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No recent activity to display.</p>
          )}
        </div>
      </div>
    </main>
  );
}
