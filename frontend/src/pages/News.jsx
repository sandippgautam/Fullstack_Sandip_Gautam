import React, { useState } from 'react';
import { useApi } from '../hooks/useApi';

const FALLBACK_IMG = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/400px-FullMoon2010.jpg';

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 3600) return `${Math.round(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.round(diff / 3600)}h ago`;
  return `${Math.round(diff / 86400)}d ago`;
}

export default function News() {
  const { data, loading, error } = useApi('/api/news', []);
  const [search, setSearch] = useState('');

  const articles = (data || []).filter((a) =>
    search === '' || a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Space News</span>
        <h1 className="page-title">Latest from Space</h1>
        <p className="page-subtitle">Real-time space news from NASA, SpaceX, ESA and more</p>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search news…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: 'var(--bg-card)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '0.48rem 1rem',
            fontSize: '0.84rem',
            outline: 'none',
            fontFamily: 'DM Sans, sans-serif',
            minWidth: '220px',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
        />
        {search && (
          <button className="btn btn-outline" onClick={() => setSearch('')}>Clear</button>
        )}
        <span style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginLeft: 'auto' }}>
          {articles.length} article{articles.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-label">Loading space news…</p>
        </div>
      )}

      {error && <div className="error-box">Error loading news: {error}</div>}

      {/* Featured article */}
      {articles[0] && !loading && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '2rem', boxShadow: 'var(--shadow-md)', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="featured-article">
          <img
            src={articles[0].image_url || FALLBACK_IMG}
            alt={articles[0].title}
            onError={(e) => { e.target.src = FALLBACK_IMG; }}
            style={{ width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover', display: 'block' }}
          />
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="page-tag" style={{ margin: 0 }}>Featured</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>{articles[0].news_site} · {timeAgo(articles[0].published_at)}</span>
            </div>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em', lineHeight: 1.3 }}>{articles[0].title}</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{articles[0].summary}</p>
            <a href={articles[0].url} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ alignSelf: 'flex-start', textDecoration: 'none' }}>
              Read full article ↗
            </a>
          </div>
        </div>
      )}

      <div className="cards-grid">
        {articles.slice(1).map((article) => (
          <div className="card" key={article.id}>
            <img
              className="card-img"
              src={article.image_url || FALLBACK_IMG}
              alt={article.title}
              loading="lazy"
              onError={(e) => { e.target.src = FALLBACK_IMG; }}
            />
            <div className="card-body">
              <span className="card-tag">{article.news_site} · {timeAgo(article.published_at)}</span>
              <p className="card-title">{article.title}</p>
              <p className="card-desc">{article.summary}</p>
              <a href={article.url} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ textDecoration: 'none' }}>
                Read ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
