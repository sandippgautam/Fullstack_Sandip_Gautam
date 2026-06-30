import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';

function Loader() {
  return (
    <div className="loader-wrap">
      <div className="loader" />
      <p className="loader-label">Loading from NASA...</p>
    </div>
  );
}

export default function Home() {
  const { data: apod, loading, error } = useApi('/api/nasa/apod?count=1');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const item = Array.isArray(apod) ? apod[0] : apod;

  const save = async () => {
    if (!item) return;
    setSaving(true);
    try {
      await axios.post('/api/favourites', {
        type: 'apod',
        nasaId: item.date,
        title: item.title,
        imageUrl: item.url,
        description: item.explanation,
        date: item.date,
      });
    } catch {}
    setSaved(true);
    setSaving(false);
  };

  return (
    <div className="page">
      <div className="hero">
        <p className="hero-eyebrow">NASA Open APIs · Real Space Data</p>
        <h1 className="hero-title">Explore the <em>Universe</em></h1>
        <p className="hero-sub">
          Real images from NASA — Mars rover photos, near-Earth asteroids, and
          the astronomy picture of the day, all in one place.
        </p>
        <div className="hero-pills">
          <span className="pill">🛰 Astronomy Picture of the Day</span>
          <span className="pill">🔴 Mars Rover Gallery</span>
          <span className="pill">☄️ Near-Earth Asteroids</span>
          <span className="pill">⭐ Save Favourites</span>
        </div>
      </div>

      <div className="page-header">
        <span className="page-tag">Daily Feature</span>
        <h2 className="page-title">Astronomy Picture of the Day</h2>
        <p className="page-subtitle">Real image or video from NASA — refreshed every day</p>
      </div>

      {loading && <Loader />}
      {error && <div className="error-box">Failed to load: {error}</div>}

      {item && (
        <div className="apod-card">
          <div className="apod-media">
            {item.media_type === 'video' ? (
              <iframe src={item.url} title={item.title} allowFullScreen />
            ) : (
              <img src={item.url} alt={item.title} />
            )}
          </div>
          <div className="apod-info">
            <p className="apod-date">{item.date}</p>
            <h3 className="apod-title">{item.title}</h3>
            <p className="apod-desc">{item.explanation}</p>
            {item.copyright && (
              <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>
                © {item.copyright}
              </p>
            )}
            <button
              className={`btn ${saved ? 'btn-outline' : 'btn-primary'}`}
              onClick={save}
              disabled={saving || saved}
              style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
            >
              {saving ? 'Saving…' : saved ? '✓ Saved' : '+ Save to collection'}
            </button>
          </div>
        </div>
      )}

      <p className="section-title">Explore More</p>
      <div className="cards-grid">
        {[
          { to: '/mars', icon: '🔴', title: 'Mars Rover Gallery', desc: 'Browse real photos taken by Curiosity, Opportunity and Perseverance on the Martian surface.' },
          { to: '/asteroids', icon: '☄️', title: 'Near-Earth Asteroids', desc: 'Track asteroids approaching Earth this week — diameter, velocity and hazard level.' },
          { to: '/favourites', icon: '⭐', title: 'My Collection', desc: 'All the space discoveries you have saved — your personal space museum.' },
        ].map((c) => (
          <Link to={c.to} className="explore-card" key={c.to}>
            <div className="explore-icon">{c.icon}</div>
            <p className="explore-title">{c.title}</p>
            <p className="explore-desc">{c.desc}</p>
            <span className="explore-link">Explore →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
