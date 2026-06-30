import React, { useState } from 'react';
import axios from 'axios';
import { useApi } from '../hooks/useApi';

const ROVERS = ['curiosity', 'opportunity', 'spirit', 'perseverance'];
const SOLS = [1, 100, 300, 500, 750, 1000, 1500, 2000, 2500, 3000];

export default function Mars() {
  const [rover, setRover] = useState('curiosity');
  const [sol, setSol] = useState(1000);
  const [url, setUrl] = useState('/api/nasa/mars?rover=curiosity&sol=1000');
  const [savedIds, setSavedIds] = useState({});

  const { data, loading, error } = useApi(url, [url]);

  const search = () => setUrl(`/api/nasa/mars?rover=${rover}&sol=${sol}`);

  const save = async (photo) => {
    try {
      await axios.post('/api/favourites', {
        type: 'mars',
        nasaId: String(photo.id),
        title: `${photo.rover.name} — Sol ${photo.sol}`,
        imageUrl: photo.img_src,
        description: `Camera: ${photo.camera.full_name}. Earth date: ${photo.earth_date}`,
        date: photo.earth_date,
        extra: { camera: photo.camera.name, rover: photo.rover.name },
      });
    } catch {}
    setSavedIds((p) => ({ ...p, [photo.id]: true }));
  };

  const photos = data?.photos || [];

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Mars Exploration</span>
        <h1 className="page-title">Rover Gallery</h1>
        <p className="page-subtitle">Real photos taken by NASA rovers on the surface of Mars</p>
      </div>

      <div className="filter-bar">
        <select className="select-styled" value={rover} onChange={(e) => setRover(e.target.value)}>
          {ROVERS.map((r) => (
            <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
          ))}
        </select>
        <select className="select-styled" value={sol} onChange={(e) => setSol(e.target.value)}>
          {SOLS.map((s) => <option key={s} value={s}>Sol {s}</option>)}
        </select>
        <button className="btn btn-primary" onClick={search}>Search</button>
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-label">Transmitting from Mars…</p>
        </div>
      )}

      {error && <div className="error-box">Error: {error}</div>}

      {!loading && photos.length === 0 && !error && (
        <div className="empty-state">
          <div className="empty-icon">🔴</div>
          <h3>No photos found</h3>
          <p>Try a different rover or sol number.</p>
        </div>
      )}

      <div className="cards-grid">
        {photos.slice(0, 24).map((photo) => (
          <div className="card" key={photo.id}>
            <img className="card-img" src={photo.img_src} alt={photo.camera.full_name} loading="lazy"
              onError={(e) => { e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg/400px-Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg'; }} />
            <div className="card-body">
              <span className="card-tag">{photo.rover.name} · Sol {photo.sol}</span>
              <p className="card-title">{photo.camera.full_name}</p>
              <p className="card-meta">Earth date: {photo.earth_date}</p>
              <button
                className={`btn ${savedIds[photo.id] ? 'btn-outline' : 'btn-primary'}`}
                onClick={() => save(photo)}
                disabled={savedIds[photo.id]}
              >
                {savedIds[photo.id] ? '✓ Saved' : '+ Save'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
