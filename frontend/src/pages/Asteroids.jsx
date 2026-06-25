import React, { useState } from 'react';
import axios from 'axios';
import { useApi } from '../hooks/useApi';

export default function Asteroids() {
  const { data, loading, error } = useApi('/api/nasa/asteroids', []);
  const [filter, setFilter] = useState('all');
  const [savedIds, setSavedIds] = useState({});

  const asteroids = data?.asteroids || [];
  const hazardous = asteroids.filter((a) => a.is_potentially_hazardous_asteroid);
  const safe = asteroids.filter((a) => !a.is_potentially_hazardous_asteroid);

  const visible =
    filter === 'hazardous' ? hazardous : filter === 'safe' ? safe : asteroids;

  const save = async (a) => {
    const closeApproach = a.close_approach_data?.[0];
    try {
      await axios.post('/api/favourites', {
        type: 'asteroid',
        nasaId: a.id,
        title: a.name,
        description: `Diameter: ${Math.round(a.estimated_diameter.meters.estimated_diameter_max)}m. Miss distance: ${Math.round(closeApproach?.miss_distance?.kilometers)} km`,
        date: closeApproach?.close_approach_date,
        extra: { hazardous: a.is_potentially_hazardous_asteroid },
      });
      setSavedIds((p) => ({ ...p, [a.id]: true }));
    } catch {
      setSavedIds((p) => ({ ...p, [a.id]: true }));
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">☄️ Near-Earth Asteroids</h1>
      <p className="page-subtitle">Tracking objects approaching Earth this week — live NASA data</p>

      {!loading && data && (
        <div className="stat-row">
          <div className="stat-box">
            <div className="stat-val">{asteroids.length}</div>
            <div className="stat-label">TOTAL THIS WEEK</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: 'var(--danger)' }}>{hazardous.length}</div>
            <div className="stat-label">POTENTIALLY HAZARDOUS</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: 'var(--success)' }}>{safe.length}</div>
            <div className="stat-label">SAFE FLYBYS</div>
          </div>
        </div>
      )}

      <div className="filter-bar">
        {['all', 'hazardous', 'safe'].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '🌍 All' : f === 'hazardous' ? '⚠️ Hazardous' : '✅ Safe'}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-text">SCANNING NEAR-EARTH ORBIT...</p>
        </div>
      )}

      {error && <div className="error-box">⚠ {error}</div>}

      <div className="cards-grid">
        {visible.slice(0, 30).map((a) => {
          const ca = a.close_approach_data?.[0];
          const diamM = Math.round(a.estimated_diameter.meters.estimated_diameter_max);
          const missKm = ca ? Number(ca.miss_distance.kilometers).toLocaleString(undefined, { maximumFractionDigits: 0 }) : 'N/A';
          const vel = ca ? Number(ca.relative_velocity.kilometers_per_hour).toLocaleString(undefined, { maximumFractionDigits: 0 }) : 'N/A';
          const hazard = a.is_potentially_hazardous_asteroid;

          return (
            <div className="card" key={a.id}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                  <p className="card-title" style={{ flex: 1 }}>{a.name}</p>
                  <span className={`danger-badge ${hazard ? 'hazardous' : 'safe'}`}>
                    {hazard ? '⚠ Hazardous' : '✅ Safe'}
                  </span>
                </div>
                <p className="card-meta">📅 Closest approach: {ca?.close_approach_date || 'N/A'}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', margin: '0.8rem 0' }}>
                  <div style={{ background: 'var(--bg-secondary)', borderRadius: '10px', padding: '0.6rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--accent)', fontFamily: 'Orbitron' }}>{diamM}m</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DIAMETER</div>
                  </div>
                  <div style={{ background: 'var(--bg-secondary)', borderRadius: '10px', padding: '0.6rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--accent-3)', fontFamily: 'Orbitron' }}>{vel}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>KM/H</div>
                  </div>
                </div>
                <p className="card-desc">📍 Miss distance: {missKm} km from Earth</p>
                <button
                  className={`btn ${savedIds[a.id] ? 'btn-ghost' : 'btn-primary'}`}
                  onClick={() => save(a)}
                  disabled={savedIds[a.id]}
                >
                  {savedIds[a.id] ? '✅ Saved' : '⭐ Save'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
