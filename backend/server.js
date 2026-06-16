const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cosmicvault')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err));

app.use('/api/nasa', require('./routes/nasa'));
app.use('/api/favourites', require('./routes/favourites'));

app.get('/', (req, res) => {
  res.json({ message: 'CosmicVault API running', author: 'Sandip Gautam' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
