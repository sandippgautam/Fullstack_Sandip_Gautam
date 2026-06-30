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

const EXPLORE = [
  { to: '/mars', icon: '🔴', title: 'Mars Rover Gallery', desc: 'Real photos from Curiosity, Opportunity and Perseverance on the Martian surface.' },
  { to: '/asteroids', icon: '☄️', title: 'Asteroid Tracker', desc: 'Near-Earth objects approaching this week — size, velocity and hazard level.' },
  { to: '/iss', icon: '🛰', title: 'ISS Live Tracker', desc: 'Real-time International Space Station position updating every 5 seconds on a world map.' },
  { to: '/weather', icon: '🌤', title: 'Space Weather', desc: 'Solar wind, geomagnetic conditions and aurora visibility forecast from NOAA.' },
  { to: '/launches', icon: '🚀', title: 'Rocket Launches', desc: 'Upcoming launches from SpaceX, NASA, ESA and more — with live countdown timers.' },
  { to: '/planets', icon: '🪐', title: 'Planet Explorer', desc: 'All 8 planets — real data on size, temperature, gravity, moons and distance from the Sun.' },
];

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
          Real images from NASA — Mars rover photos, ISS tracking, asteroid alerts,
          space weather, rocket launches and more, all in one place.
        </p>
        <div className="hero-pills">
          <span className="pill">🛰 ISS Live Tracker</span>
          <span className="pill">🌤 Space Weather</span>
          <span className="pill">🚀 Launch Calendar</span>
          <span className="pill">🪐 Planet Explorer</span>
          <span className="pill">☄️ Asteroids</span>
          <span className="pill">📰 Space News</span>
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
              <img src={item.url} alt={item.title}
                onError={(e) => { e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/400px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg'; }} />
            )}
          </div>
          <div className="apod-info">
            <p className="apod-date">{item.date}</p>
            <h3 className="apod-title">{item.title}</h3>
            <p className="apod-desc">{item.explanation}</p>
            {item.copyright && <p style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>© {item.copyright}</p>}
            <button className={`btn ${saved ? 'btn-outline' : 'btn-primary'}`} onClick={save}
              disabled={saving || saved} style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
              {saving ? 'Saving…' : saved ? '✓ Saved' : '+ Save to collection'}
            </button>
          </div>
        </div>
      )}

      <p className="section-title">Explore More</p>
      <div className="cards-grid">
        {EXPLORE.map((c) => (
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
