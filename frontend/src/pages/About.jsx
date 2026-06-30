import React from 'react';

export default function About() {
  const stack = [
    { icon: '🍃', name: 'MongoDB', desc: 'NoSQL database storing saved favourites using Mongoose ODM for schema validation and indexing.' },
    { icon: '⚡', name: 'Express.js', desc: 'Lightweight Node.js framework powering the REST API — routing, middleware, and NASA API proxy.' },
    { icon: '⚛️', name: 'React', desc: 'Component-based UI with hooks, Context API for global theme state, and React Router for SPA navigation.' },
    { icon: '🟢', name: 'Node.js', desc: 'JavaScript runtime on the server — handles async API calls to NASA and serves the REST endpoints.' },
  ];

  const features = [
    { icon: '🌌', name: 'Astronomy Picture of the Day', desc: 'Real-time NASA APOD API — new image or video every day with full description and credit.' },
    { icon: '🔴', name: 'Mars Rover Gallery', desc: 'Photos from Curiosity, Opportunity, Spirit and Perseverance — filter by rover and sol.' },
    { icon: '☄️', name: 'Asteroid Tracker', desc: 'Live near-Earth object feed — size, velocity, miss distance and hazard classification.' },
    { icon: '⭐', name: 'Favourites', desc: 'Save discoveries to MongoDB and access them anytime from the Saved page.' },
    { icon: '🌗', name: 'Day / Night Theme', desc: 'Toggle between warm day mode and deep night mode — saved to localStorage.' },
    { icon: '📱', name: 'Responsive', desc: 'Works on desktop, tablet and mobile with adaptive grid layouts.' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">About</span>
        <h1 className="page-title">CosmicVault</h1>
        <p className="page-subtitle">A MERN-stack space explorer built by Sandip Gautam</p>
      </div>

      <div className="hero" style={{ textAlign: 'left', padding: '2rem', marginBottom: '2.5rem' }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.6rem' }}>Developer</p>
        <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em', marginBottom: '0.8rem' }}>Sandip Gautam</h2>
        <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '560px' }}>
          Full-stack developer in training at LUT University. This project was built for the Software
          Development Skills: Full-Stack 2025–26 course, demonstrating a complete MERN stack application
          using real NASA public APIs.
        </p>
      </div>

      <p className="section-title">Tech Stack</p>
      <div className="about-grid" style={{ marginBottom: '2.5rem' }}>
        {stack.map((s) => (
          <div className="about-card" key={s.name}>
            <div className="about-card-icon">{s.icon}</div>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <p className="section-title">Features</p>
      <div className="about-grid">
        {features.map((f) => (
          <div className="about-card" key={f.name}>
            <div className="about-card-icon">{f.icon}</div>
            <h3>{f.name}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
