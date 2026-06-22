import React, { useState } from 'react';
import axios from 'axios';
import { useApi } from '../hooks/useApi';
import { Link } from 'react-router-dom';

function Loader() {
  return (
    <div className="loader-wrap">
      <div className="loader" />
      <p className="loader-text">SCANNING UNIVERSE...</p>
    </div>
  );
}

export default function Home() {
  const { data: apod, loading, error } = useApi('/api/nasa/apod?count=1');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const item = Array.isArray(apod) ? apod[0] : apod;

  const saveApod = async () => {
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
      setSaved(true);
    } catch {
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="hero">
        <h1 className="hero-title">CosmicVault</h1>
        <p className="hero-sub">
          Your personal gateway to the universe — real NASA data, Mars rover
          photos, asteroid tracking and more.
        </p>
        <div className="hero-badges">
          <span className="badge">🛰 NASA APIs</span>
          <span className="badge">🔴 Mars Rover</span>
          <span className="badge">☄️ Asteroids</span>
          <span className="badge">📸 APOD Daily</span>
          <span className="badge">⭐ Save Favourites</span>
        </div>
      </div>

      <h2 className="page-title">🌌 Astronomy Picture of the Day</h2>
      <p className="page-subtitle">Real image from NASA — refreshed daily</p>

      {loading && <Loader />}
      {error && <div className="error-box">⚠ {error}</div>}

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
            <div className="apod-date">📅 {item.date}</div>
            <h3 className="apod-title">{item.title}</h3>
            <p className="apod-desc">{item.explanation}</p>
            <br />
            <button
              className={`btn ${saved ? 'btn-ghost' : 'btn-primary'}`}
              onClick={saveApod}
              disabled={saving || saved}
              style={{ marginTop: '1rem' }}
            >
              {saving ? '⏳ Saving...' : saved ? '✅ Saved!' : '⭐ Save to Favourites'}
            </button>
          </div>
        </div>
      )}

      <h2 className="page-title" style={{ marginBottom: '1.5rem' }}>
        🚀 Explore More
      </h2>
      <div className="cards-grid">
        {[
          { to: '/mars', icon: '🔴', title: 'Mars Rover Gallery', desc: 'Browse real photos taken by Curiosity, Opportunity & Perseverance on the Martian surface.' },
          { to: '/asteroids', icon: '☄️', title: 'Near-Earth Asteroids', desc: 'Track asteroids approaching Earth this week — see size, speed and hazard level.' },
          { to: '/favourites', icon: '⭐', title: 'My Saved Collection', desc: 'All your saved space discoveries in one place. Your personal space museum.' },
        ].map((card) => (
          <Link to={card.to} className="card" key={card.to} style={{ textDecoration: 'none' }}>
            <div className="card-body" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{card.icon}</div>
              <h3 className="card-title" style={{ fontSize: '1.1rem', marginBottom: '0.7rem' }}>
                {card.title}
              </h3>
              <p className="card-desc">{card.desc}</p>
              <span className="btn btn-ghost" style={{ marginTop: '0.5rem' }}>
                Explore →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
