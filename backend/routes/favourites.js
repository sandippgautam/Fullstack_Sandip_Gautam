const express = require('express');
const router = express.Router();
const Favourite = require('../models/Favourite');

router.get('/', async (req, res) => {
  try {
    const favs = await Favourite.find().sort({ createdAt: -1 });
    res.json(favs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const fav = new Favourite(req.body);
    await fav.save();
    res.status(201).json(fav);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Already saved' });
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Favourite.findByIdAndDelete(req.params.id);
    res.json({ message: 'Removed from favourites' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
