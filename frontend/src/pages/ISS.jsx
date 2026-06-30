import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

function WorldMap({ lat, lon }) {
  const canvasRef = useRef(null);
  const pathRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Keep a trail of recent positions
    pathRef.current.push({ lat, lon });
    if (pathRef.current.length > 80) pathRef.current.shift();

    const toXY = (la, lo) => ({
      x: ((lo + 180) / 360) * W,
      y: ((90 - la) / 180) * H,
    });

    ctx.clearRect(0, 0, W, H);

    // Background
    const isDark = document.documentElement.getAttribute('data-theme') === 'night';
    ctx.fillStyle = isDark ? '#111009' : '#E8F4FF';
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = isDark ? 'rgba(245,240,232,0.06)' : 'rgba(26,23,20,0.07)';
    ctx.lineWidth = 0.5;
    for (let lo = -180; lo <= 180; lo += 30) {
      const x = ((lo + 180) / 360) * W;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let la = -90; la <= 90; la += 30) {
      const y = ((90 - la) / 180) * H;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Equator & prime meridian
    ctx.strokeStyle = isDark ? 'rgba(245,240,232,0.15)' : 'rgba(26,23,20,0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke();

    // Orbit trail
    const trail = pathRef.current;
    for (let i = 1; i < trail.length; i++) {
      const a = toXY(trail[i - 1].lat, trail[i - 1].lon);
      const b = toXY(trail[i].lat, trail[i].lon);
      if (Math.abs(trail[i].lon - trail[i - 1].lon) > 90) continue; // skip wraparound
      const alpha = i / trail.length;
      ctx.strokeStyle = isDark
        ? `rgba(232,118,74,${alpha * 0.7})`
        : `rgba(212,98,42,${alpha * 0.6})`;
      ctx.lineWidth = alpha * 2.5;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }

    // ISS position dot
    const pos = toXY(lat, lon);
    const accent = isDark ? '#E8764A' : '#D4622A';

    // Pulse ring
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
    ctx.strokeStyle = accent + '55';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 10, 0, Math.PI * 2);
    ctx.strokeStyle = accent + 'AA';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Main dot
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Label
    ctx.fillStyle = accent;
    ctx.font = 'bold 11px DM Sans, sans-serif';
    ctx.fillText('ISS', pos.x + 10, pos.y - 8);

    // Lat/Lon labels
    ctx.fillStyle = isDark ? 'rgba(245,240,232,0.4)' : 'rgba(26,23,20,0.4)';
    ctx.font = '10px DM Sans, sans-serif';
    for (let lo = -150; lo <= 150; lo += 60) {
      ctx.fillText(`${lo}°`, ((lo + 180) / 360) * W + 2, H - 4);
    }
    for (let la = -60; la <= 60; la += 30) {
      if (la === 0) continue;
      ctx.fillText(`${la}°`, 3, ((90 - la) / 180) * H + 4);
    }
  }, [lat, lon]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={400}
      style={{ width: '100%', height: 'auto', borderRadius: '12px', display: 'block' }}
    />
  );
}

export default function ISS() {
  const [position, setPosition] = useState(null);
  const [crew, setCrew] = useState(null);
  const [tick, setTick] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/iss/crew').then((r) => setCrew(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const fetch = () => {
      axios.get('/api/iss/position')
        .then((r) => { setPosition(r.data); setLoading(false); })
        .catch(() => setLoading(false));
    };
    fetch();
    const id = setInterval(() => { fetch(); setTick((t) => t + 1); }, 5000);
    return () => clearInterval(id);
  }, []);

  const fmt = (n, d = 4) => Number(n).toFixed(d);

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Live Tracking</span>
        <h1 className="page-title">ISS Tracker</h1>
        <p className="page-subtitle">
          International Space Station — position updates every 5 seconds
          {tick > 0 && <span style={{ color: 'var(--accent)', marginLeft: '0.5rem', fontSize: '0.8rem' }}>● LIVE</span>}
        </p>
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-label">Connecting to ISS…</p>
        </div>
      )}

      {position && (
        <>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 6px var(--success)', animation: 'none' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-2)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Live Position Map</span>
            </div>
            <div style={{ padding: '1rem' }}>
              <WorldMap lat={position.latitude} lon={position.longitude} />
            </div>
          </div>

          <div className="stat-row" style={{ marginBottom: '1.5rem' }}>
            {[
              { label: 'Latitude', val: `${fmt(position.latitude, 4)}°` },
              { label: 'Longitude', val: `${fmt(position.longitude, 4)}°` },
              { label: 'Altitude', val: `${fmt(position.altitude, 1)} km` },
              { label: 'Velocity', val: `${Number(position.velocity).toLocaleString(undefined, { maximumFractionDigits: 0 })} km/h` },
              { label: 'Visibility', val: position.visibility === 'daylight' ? '☀ Daylight' : '🌑 Eclipse' },
            ].map((s) => (
              <div className="stat-box" key={s.label}>
                <div className="stat-val" style={{ fontSize: '1.2rem' }}>{s.val}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {crew && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <p className="section-title" style={{ margin: 0 }}>People in Space Right Now</p>
            <span style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontWeight: 700, fontSize: '0.82rem', padding: '0.25rem 0.7rem', borderRadius: '6px' }}>
              {crew.number} astronauts
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
            {crew.people.map((p) => (
              <div key={p.name} style={{ background: 'var(--bg-section)', border: '1px solid var(--border)', borderRadius: '10px', padding: '0.9rem 1rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <span style={{ fontSize: '1.4rem' }}>👨‍🚀</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)' }}>{p.name}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginTop: '0.1rem' }}>{p.craft}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
