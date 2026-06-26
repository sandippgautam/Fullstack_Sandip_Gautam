import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Favourites() {
  const [favs, setFavs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/favourites');
      setFavs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    await axios.delete(`/api/favourites/${id}`);
    setFavs((f) => f.filter((x) => x._id !== id));
  };

  const visible = filter === 'all' ? favs : favs.filter((f) => f.type === filter);

  const typeIcon = { apod: '🌌', mars: '🔴', asteroid: '☄️' };
  const typeLabel = { apod: 'APOD', mars: 'Mars', asteroid: 'Asteroid' };

  return (
    <div className="page">
      <h1 className="page-title">⭐ My Cosmic Collection</h1>
      <p className="page-subtitle">
        Your saved space discoveries — {favs.length} item{favs.length !== 1 ? 's' : ''}
      </p>

      <div className="filter-bar">
        {['all', 'apod', 'mars', 'asteroid'].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '🌍 All' : `${typeIcon[f]} ${typeLabel[f]}`}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-text">LOADING COLLECTION...</p>
        </div>
      )}

      {!loading && visible.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🌌</div>
          <h3>Nothing saved yet</h3>
          <p>Go explore and save your favourite space discoveries!</p>
        </div>
      )}

      <div className="cards-grid">
        {visible.map((fav) => (
          <div className="card" key={fav._id}>
            {fav.imageUrl && (
              <img className="card-img" src={fav.imageUrl} alt={fav.title} loading="lazy" />
            )}
            <div className="card-body">
              <p className="card-meta">
                {typeIcon[fav.type]} {typeLabel[fav.type]}
                {fav.date && ` · ${fav.date}`}
              </p>
              <p className="card-title">{fav.title}</p>
              <p className="card-desc">{fav.description}</p>
              <button className="btn btn-danger" onClick={() => remove(fav._id)}>
                🗑 Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
