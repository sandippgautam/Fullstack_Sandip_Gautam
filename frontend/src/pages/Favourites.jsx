import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TYPE_LABEL = { apod: 'APOD', mars: 'Mars', asteroid: 'Asteroid' };

export default function Favourites() {
  const [favs, setFavs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    axios.get('/api/favourites')
      .then((r) => setFavs(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    await axios.delete(`/api/favourites/${id}`);
    setFavs((f) => f.filter((x) => x._id !== id));
  };

  const visible = filter === 'all' ? favs : favs.filter((f) => f.type === filter);

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">My Collection</span>
        <h1 className="page-title">Saved Discoveries</h1>
        <p className="page-subtitle">{favs.length} item{favs.length !== 1 ? 's' : ''} saved to your collection</p>
      </div>

      <div className="filter-bar">
        {['all', 'apod', 'mars', 'asteroid'].map((f) => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : TYPE_LABEL[f]}
          </button>
        ))}
      </div>

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <p className="loader-label">Loading collection…</p>
        </div>
      )}

      {!loading && visible.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">⭐</div>
          <h3>Nothing saved yet</h3>
          <p>Explore the app and save your favourite space discoveries.</p>
        </div>
      )}

      <div className="cards-grid">
        {visible.map((fav) => (
          <div className="card" key={fav._id}>
            {fav.imageUrl && (
              <img className="card-img" src={fav.imageUrl} alt={fav.title} loading="lazy" />
            )}
            <div className="card-body">
              <span className="card-tag">{TYPE_LABEL[fav.type]}{fav.date ? ` · ${fav.date}` : ''}</span>
              <p className="card-title">{fav.title}</p>
              <p className="card-desc">{fav.description}</p>
              <button className="btn btn-danger" onClick={() => remove(fav._id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
