const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store (replaces MongoDB when database is unavailable)
let favourites = [];
let nextId = 1;

app.get('/api/favourites', (req, res) => {
  res.json([...favourites].reverse());
});

app.post('/api/favourites', (req, res) => {
  const existing = favourites.find(
    (f) => f.nasaId === req.body.nasaId && f.type === req.body.type
  );
  if (existing) return res.status(409).json({ error: 'Already saved' });
  const fav = { _id: String(nextId++), ...req.body, createdAt: new Date() };
  favourites.push(fav);
  res.status(201).json(fav);
});

app.delete('/api/favourites/:id', (req, res) => {
  favourites = favourites.filter((f) => f._id !== req.params.id);
  res.json({ message: 'Removed' });
});

app.use('/api/nasa', require('./routes/nasa'));

app.get('/', (req, res) => {
  res.json({ message: 'CosmicVault API running', author: 'Sandip Gautam' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
