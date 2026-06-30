const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cosmicvault';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

app.use('/api/nasa', require('./routes/nasa'));
app.use('/api/favourites', require('./routes/favourites'));
app.use('/api/iss', require('./routes/iss'));
app.use('/api/news', require('./routes/news'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/launches', require('./routes/launches'));

app.get('/', (req, res) => {
  res.json({ message: 'CosmicVault API running', author: 'Sandip Gautam' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
