const express = require('express');
const axios = require('axios');
const router = express.Router();

const NASA_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';
const BASE = 'https://api.nasa.gov';

router.get('/apod', async (req, res) => {
  try {
    const { data } = await axios.get(`${BASE}/planetary/apod`, {
      params: { api_key: NASA_KEY, count: req.query.count || 1 },
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/mars', async (req, res) => {
  try {
    const rover = req.query.rover || 'curiosity';
    const sol = req.query.sol || 1000;
    const { data } = await axios.get(
      `${BASE}/mars-photos/api/v1/rovers/${rover}/photos`,
      { params: { sol, api_key: NASA_KEY, page: 1 } }
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/asteroids', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const end = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const { data } = await axios.get(`${BASE}/neo/rest/v1/feed`, {
      params: { start_date: today, end_date: end, api_key: NASA_KEY },
    });
    const allAsteroids = Object.values(data.near_earth_objects).flat();
    res.json({ asteroids: allAsteroids, element_count: data.element_count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/epic', async (req, res) => {
  try {
    const { data } = await axios.get(`${BASE}/EPIC/api/natural/images`, {
      params: { api_key: NASA_KEY },
    });
    res.json(data.slice(0, 10));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
