import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FALLBACK_IMG = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Starship_render.jpg/400px-Starship_render.jpg';

function Countdown({ net }) {
  const [left, setLeft] = useState('');

  useEffect(() => {
    const calc = () => {
      const diff = new Date(net) - Date.now();
      if (diff <= 0) { setLeft('Launched'); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setLeft(d > 0 ? `T- ${d}d ${h}h ${m}m` : `T- ${h}h ${m}m ${s}s`);
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [net]);

  const isClose = (new Date(net) - Date.now()) < 86400000;
  return (
    <span style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: '0.95rem', color: isClose ? 'var(--danger)' : 'var(--accent)', letterSpacing: '-0.01em' }}>
      {left}
    </span>
  );
}

export default function Launches() {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios.get('/api/launches')
      .then((r) => { setLaunches(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const statusColor = (s) => s === 'Go for Launch' ? 'var(--success)' : s === 'TBD' ? 'var(--text-3)' : 'var(--accent)';

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Upcoming</span>
        <h1 className="page-title">Rocket Launches</h1>
        <p className="page-subtitle">Next launches from SpaceX, NASA, ESA and more — with live countdowns</p>
      </div>

      {loading && <div className="loader-wrap"><div className="loader" /><p className="loader-label">Loading launch schedule…</p></div>}

      {/* Detail panel */}
      {selected && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', marginBottom: '2rem', overflow: 'hidden', boxShadow: 'var(--shadow-md)', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="featured-article">
          <img src={selected.image || FALLBACK_IMG} alt={selected.name} onError={(e) => { e.target.src = FALLBACK_IMG; }}
            style={{ width: '100%', height: '100%', minHeight: '260px', objectFit: 'cover', display: 'block' }} />
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span className="page-tag" style={{ margin: 0 }}>{selected.launch_service_provider?.name}</span>
              <span style={{ fontSize: '0.72rem', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 700, background: statusColor(selected.status?.name) + '20', color: statusColor(selected.status?.name), border: `1px solid ${statusColor(selected.status?.name)}44` }}>
                {selected.status?.name}
              </span>
            </div>
            <h2 style={{ fontFamily: 'DM Sans', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em', lineHeight: 1.3 }}>{selected.name}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>📍 {selected.pad?.name}, {selected.pad?.location?.name}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>🚀 {selected.rocket?.configuration?.name}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>🌍 {selected.mission?.orbit?.name}</p>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{selected.mission?.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto' }}>
              <Countdown net={selected.net} />
              <button className="btn btn-outline" onClick={() => setSelected(null)} style={{ marginLeft: 'auto' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {launches.map((l) => (
          <div key={l.id} className="card" style={{ cursor: 'pointer' }} onClick={() => setSelected(l)}>
            <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: '1rem', alignItems: 'center', padding: '1rem 1.25rem' }}>
              <img src={l.image || FALLBACK_IMG} alt={l.name} onError={(e) => { e.target.src = FALLBACK_IMG; }}
                style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
              <div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                  <span className="card-tag" style={{ margin: 0 }}>{l.launch_service_provider?.name}</span>
                  <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem', borderRadius: '3px', fontWeight: 700, background: statusColor(l.status?.name) + '18', color: statusColor(l.status?.name) }}>
                    {l.status?.name}
                  </span>
                </div>
                <p style={{ fontFamily: 'DM Sans', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.3 }}>{l.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>
                  {l.pad?.location?.name} · {l.mission?.orbit?.name} · {l.mission?.type}
                </p>
              </div>
              <div style={{ textAlign: 'right', minWidth: '110px' }}>
                <Countdown net={l.net} />
                <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>
                  {new Date(l.net).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
