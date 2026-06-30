import React, { useState, useEffect } from 'react';
import axios from 'axios';

const KP_COLORS = { safe: 'var(--success)', moderate: '#F59E0B', warning: '#F97316', danger: 'var(--danger)' };

function KpBar({ history }) {
  if (!history?.length) return null;
  const max = 9;
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
        Kp Index — Last 24 Hours
      </p>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '80px' }}>
        {history.map((h, i) => {
          const kp = h.kp || 0;
          const pct = (kp / max) * 100;
          const col = kp >= 5 ? KP_COLORS.danger : kp >= 4 ? KP_COLORS.warning : kp >= 2 ? KP_COLORS.moderate : KP_COLORS.safe;
          return (
            <div key={i} title={`Kp ${kp}`} style={{ flex: 1, height: `${pct}%`, minHeight: 3, background: col, borderRadius: '2px 2px 0 0', opacity: 0.85, transition: 'height 0.3s' }} />
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
        <span style={{ fontSize: '0.68rem', color: 'var(--text-3)' }}>24h ago</span>
        <span style={{ fontSize: '0.68rem', color: 'var(--text-3)' }}>Now</span>
      </div>
    </div>
  );
}

export default function SpaceWeather() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const fetch = () => {
      axios.get('/api/weather')
        .then((r) => { setData(r.data); setLoading(false); })
        .catch(() => setLoading(false));
    };
    fetch();
    const id = setInterval(() => { fetch(); setTick(t => t + 1); }, 60000);
    return () => clearInterval(id);
  }, []);

  const col = data ? (KP_COLORS[data.storm_color] || KP_COLORS.safe) : 'var(--text-3)';

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Real-Time</span>
        <h1 className="page-title">Space Weather</h1>
        <p className="page-subtitle">
          Solar activity, geomagnetic conditions and aurora forecast — updated every 60 seconds
          {tick > 0 && <span style={{ color: 'var(--accent)', marginLeft: '0.5rem', fontSize: '0.8rem' }}>● LIVE</span>}
        </p>
      </div>

      {loading && <div className="loader-wrap"><div className="loader" /><p className="loader-label">Connecting to NOAA…</p></div>}

      {data && (
        <>
          {/* Storm status hero */}
          <div style={{ background: 'var(--bg-card)', border: `1px solid ${col}44`, borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', boxShadow: `0 0 30px ${col}18` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '0.5rem' }}>Geomagnetic Condition</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                  <span style={{ fontFamily: 'DM Sans', fontSize: '3rem', fontWeight: 700, color: col, letterSpacing: '-0.04em', lineHeight: 1 }}>{data.storm_level}</span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-3)' }}>Kp {data.kp_index}</span>
                </div>
              </div>
              <div style={{ background: `${col}18`, border: `1px solid ${col}44`, borderRadius: '12px', padding: '1.2rem 1.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-3)', letterSpacing: '0.06em', marginBottom: '0.3rem' }}>Aurora Visibility</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: col }}>{data.aurora_forecast}</p>
              </div>
            </div>
            <KpBar history={data.history} />
          </div>

          <div className="stat-row">
            {[
              { label: 'Solar Wind Speed', val: `${data.solar_wind_speed} km/s`, icon: '💨', desc: 'Typical: 300–700 km/s' },
              { label: 'Particle Density', val: `${data.solar_wind_density} p/cm³`, icon: '⚛️', desc: 'Protons per cubic centimetre' },
              { label: 'Solar Radio Flux', val: `${data.solar_flux} sfu`, icon: '☀️', desc: 'F10.7 index — solar activity' },
              { label: 'Kp Index', val: `${data.kp_index} / 9`, icon: '🧲', desc: 'Geomagnetic disturbance index' },
            ].map((s) => (
              <div className="stat-box" key={s.label}>
                <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{s.icon}</div>
                <div className="stat-val" style={{ fontSize: '1.4rem' }}>{s.val}</div>
                <div className="stat-label">{s.label}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-3)', marginTop: '0.3rem' }}>{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Aurora map guide */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.75rem', marginTop: '1.5rem' }}>
            <p className="section-title" style={{ marginBottom: '1.25rem' }}>Aurora Visibility Guide</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
              {[
                { kp: 'Kp 0–1', label: 'Quiet', range: 'Polar regions (70°+)', col: KP_COLORS.safe },
                { kp: 'Kp 2–3', label: 'Unsettled', range: 'High latitudes (65°+)', col: KP_COLORS.moderate },
                { kp: 'Kp 4', label: 'Active', range: 'High latitudes (60°+)', col: KP_COLORS.warning },
                { kp: 'Kp 5–6', label: 'Storm', range: 'Mid-latitudes (55°+)', col: KP_COLORS.danger },
                { kp: 'Kp 7–9', label: 'Severe Storm', range: 'Low latitudes (40°+)', col: KP_COLORS.danger },
              ].map((r) => (
                <div key={r.kp} style={{ background: 'var(--bg-section)', border: `1px solid ${r.col}44`, borderRadius: '10px', padding: '0.9rem 1rem', borderLeft: `3px solid ${r.col}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: '0.82rem', color: r.col }}>{r.label}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>{r.kp}</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-2)' }}>{r.range}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '1rem' }}>Source: {data.source} · Updated {new Date(data.updated).toLocaleTimeString()}</p>
          </div>
        </>
      )}
    </div>
  );
}
