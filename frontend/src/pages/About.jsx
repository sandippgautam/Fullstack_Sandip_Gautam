import React from 'react';

export default function About() {
  const stack = [
    { icon: '🍃', name: 'MongoDB', desc: 'NoSQL database storing user favourites with Mongoose ODM for schema validation and querying.' },
    { icon: '⚡', name: 'Express.js', desc: 'Lightweight Node.js framework powering the REST API — routing, middleware, and NASA API proxy.' },
    { icon: '⚛️', name: 'React', desc: 'Component-based UI with hooks, context API for global theme state, and React Router for SPA navigation.' },
    { icon: '🟢', name: 'Node.js', desc: 'JavaScript runtime on the server — handles async API calls to NASA and serves the REST endpoints.' },
  ];

  const features = [
    { icon: '🌌', name: 'Astronomy Picture of the Day', desc: 'Real-time NASA APOD API — new image or video every day with full description.' },
    { icon: '🔴', name: 'Mars Rover Gallery', desc: 'Photos from Curiosity, Opportunity and Spirit rovers — filter by rover and Martian sol.' },
    { icon: '☄️', name: 'Asteroid Tracker', desc: 'Live near-Earth object feed — size, velocity, miss distance and hazard classification.' },
    { icon: '⭐', name: 'Save Favourites', desc: 'Persist your favourite discoveries to MongoDB — accessible anytime from the Saved page.' },
    { icon: '🌗', name: 'Day / Night Theme', desc: 'Toggle between deep-space night mode and bright solar day mode — preference saved locally.' },
    { icon: '📱', name: 'Responsive Design', desc: 'Works beautifully on desktop, tablet and mobile with adaptive grid layouts.' },
  ];

  return (
    <div className="page">
      <h1 className="page-title">👤 About CosmicVault</h1>
      <p className="page-subtitle">A MERN-stack space explorer — built by Sandip Gautam</p>

      <div className="hero" style={{ marginBottom: '3rem', padding: '2.5rem' }}>
        <h2 style={{ fontFamily: 'Orbitron', fontSize: '1.4rem', color: 'var(--accent)', marginBottom: '1rem' }}>
          Sandip Gautam
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
          Full-stack developer in training at LUT University. This project was built as part of the
          Software Development Skills: Full-Stack 2025–26 course, demonstrating a complete MERN stack
          application using real public APIs to create something genuinely useful and visually captivating.
        </p>
      </div>

      <h2 className="page-title" style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>🛠 Tech Stack</h2>
      <div className="about-grid" style={{ marginBottom: '3rem' }}>
        {stack.map((s) => (
          <div className="about-card" key={s.name}>
            <div className="about-icon">{s.icon}</div>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="page-title" style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>✨ Features</h2>
      <div className="about-grid">
        {features.map((f) => (
          <div className="about-card" key={f.name}>
            <div className="about-icon">{f.icon}</div>
            <h3>{f.name}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
