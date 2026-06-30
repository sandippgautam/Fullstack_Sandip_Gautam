import React, { useState } from 'react';
import axios from 'axios';
import { useApi } from '../hooks/useApi';

export default function Asteroids() {
  const { data, loading, error } = useApi('/api/nasa/asteroids', []);
  const [filter, setFilter] = useState('all');
  const [savedIds, setSavedIds] = useState({});

  const all = data?.asteroids || [];
  const hazardous = all.filter((a) => a.is_potentially_hazardous_asteroid);
  const safe = all.filter((a) => !a.is_potentially_hazardous_asteroid);
  const visible = filter === 'hazardous' ? hazardous : filter === 'safe' ? safe : all;

  const save = async (a) => {
    const ca = a.close_approach_data?.[0];
    try {
      await axios.post('/api/favourites', {
        type: 'asteroid',
        nasaId: a.id,
        title: a.name,
        description: `Diameter: ${Math.round(a.estimated_diameter.meters.estimated_diameter_max)}m — miss distance: ${Number(ca?.miss_distance?.kilometers || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`,
        date: ca?.close_approach_date,
        extra: { hazardous: a.is_potentially_hazardous_asteroid },
      });
    } catch {}
    setSavedIds((p) => ({ ...p, [a.id]: true }));
  };

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Near-Earth Objects</span>
        <h1 className="page-title">Asteroid Tracker</h1>
        <p className="page-subtitle">Objects approaching Earth this week — live NASA NeoWs data</p>
      </div>

      {!loading && data && (
        <div className="stat-row">
          <div className="stat-box">
            <div className="stat-val">{all.length}</div>
            <div className="stat-label">Total this week</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: 'var(--danger)' }}>{hazardous.length}</div>
            <div className="stat-label">Potentially hazardous</div>
          </div>
          <div className="stat-box">
            <div className="stat-val" style={{ color: 'var(--success)' }}>{safe.length}</div>
            <div className="stat-label">Safe flybys</div>
          </div>
        </div>
      )}

      <div className="filter-bar">
        {['all', 'hazardous', 'safe'].map((f) => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All objects' : f === 'hazardous' ? '⚠ Hazardous' : '✓ Safe'}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-label">Scanning near-Earth orbit…</p>
        </div>
      )}
      {error && <div className="error-box">Error: {error}</div>}

      <div className="cards-grid">
        {visible.slice(0, 30).map((a) => {
          const ca = a.close_approach_data?.[0];
          const diam = Math.round(a.estimated_diameter.meters.estimated_diameter_max);
          const miss = ca ? Number(ca.miss_distance.kilometers).toLocaleString(undefined, { maximumFractionDigits: 0 }) : '—';
          const vel = ca ? Number(ca.relative_velocity.kilometers_per_hour).toLocaleString(undefined, { maximumFractionDigits: 0 }) : '—';
          const hazard = a.is_potentially_hazardous_asteroid;

          return (
            <div className="card" key={a.id}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <p className="card-title" style={{ flex: 1, marginBottom: 0 }}>{a.name}</p>
                  <span className={`danger-badge ${hazard ? 'hazardous' : 'safe'}`}>
                    {hazard ? '⚠ Hazardous' : '✓ Safe'}
                  </span>
                </div>
                <p className="card-meta">Closest approach: {ca?.close_approach_date || '—'}</p>
                <div className="mini-stats">
                  <div className="mini-stat">
                    <div className="mini-stat-val">{diam}m</div>
                    <div className="mini-stat-label">Diameter</div>
                  </div>
                  <div className="mini-stat">
                    <div className="mini-stat-val">{vel}</div>
                    <div className="mini-stat-label">km/h</div>
                  </div>
                </div>
                <p className="card-desc">Miss distance: {miss} km from Earth</p>
                <button
                  className={`btn ${savedIds[a.id] ? 'btn-outline' : 'btn-primary'}`}
                  onClick={() => save(a)}
                  disabled={savedIds[a.id]}
                >
                  {savedIds[a.id] ? '✓ Saved' : '+ Save'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
