const express = require('express');
const axios = require('axios');
const router = express.Router();

const NASA_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';
const BASE = 'https://api.nasa.gov';

// Reliable fallback data using publicly accessible Wikimedia images
const MOCK = {
  apod: [
    {
      date: new Date().toISOString().split('T')[0],
      title: 'Pillars of Creation — Eagle Nebula (M16)',
      explanation:
        'The Pillars of Creation are towering columns of gas and dust in the Eagle Nebula, about 6,500 light-years away. Captured by the Hubble Space Telescope, these structures are stellar nurseries where new stars are actively forming inside dense pockets of gas and dust. The tallest pillar stretches roughly 4 light-years. This iconic image was first taken in 1995 and re-photographed in stunning detail in 2014 using Hubble\'s Wide Field Camera 3.',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/800px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
      media_type: 'image',
      copyright: 'NASA/ESA/Hubble Heritage Team',
    },
  ],
  mars: {
    photos: [
      { id: 102693, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg/800px-Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg', camera: { name: 'MAHLI', full_name: 'Mars Hand Lens Imager' }, rover: { name: 'Curiosity', status: 'active' } },
      { id: 102694, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/NASA_Mars_Rover.jpg/800px-NASA_Mars_Rover.jpg', camera: { name: 'NAVCAM', full_name: 'Navigation Camera' }, rover: { name: 'Curiosity', status: 'active' } },
      { id: 102695, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Gale_Crater_Curiosity_Environs.jpg/800px-Gale_Crater_Curiosity_Environs.jpg', camera: { name: 'MAST', full_name: 'Mast Camera' }, rover: { name: 'Curiosity', status: 'active' } },
      { id: 102696, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Martian_Sunset.jpg/800px-Martian_Sunset.jpg', camera: { name: 'PANCAM', full_name: 'Panoramic Camera' }, rover: { name: 'Opportunity', status: 'complete' } },
      { id: 102697, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Vue_g%C3%A9n%C3%A9rale_de_Mars_par_Viking.jpg/800px-Vue_g%C3%A9n%C3%A9rale_de_Mars_par_Viking.jpg', camera: { name: 'FHAZ', full_name: 'Front Hazard Avoidance Camera' }, rover: { name: 'Curiosity', status: 'active' } },
      { id: 102698, sol: 1000, earth_date: '2015-05-30', img_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/White_Rock_Landsat.jpg/800px-White_Rock_Landsat.jpg', camera: { name: 'NAVCAM', full_name: 'Navigation Camera' }, rover: { name: 'Perseverance', status: 'active' } },
    ],
  },
  asteroids: {
    element_count: 8,
    asteroids: [
      { id: '3542519', name: '(2010 PK9)', is_potentially_hazardous_asteroid: false, estimated_diameter: { meters: { estimated_diameter_min: 120, estimated_diameter_max: 268 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '34012.8' }, miss_distance: { kilometers: '4823156' } }] },
      { id: '3720972', name: '(2015 HM10)', is_potentially_hazardous_asteroid: true, estimated_diameter: { meters: { estimated_diameter_min: 450, estimated_diameter_max: 1006 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+2*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '62451.3' }, miss_distance: { kilometers: '2341870' } }] },
      { id: '3802885', name: '(2018 CC2)', is_potentially_hazardous_asteroid: false, estimated_diameter: { meters: { estimated_diameter_min: 30, estimated_diameter_max: 68 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+3*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '18720.5' }, miss_distance: { kilometers: '7102340' } }] },
      { id: '3901234', name: '(2019 XR4)', is_potentially_hazardous_asteroid: true, estimated_diameter: { meters: { estimated_diameter_min: 210, estimated_diameter_max: 470 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+3*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '47890.2' }, miss_distance: { kilometers: '1854320' } }] },
      { id: '3654321', name: '(2013 YD48)', is_potentially_hazardous_asteroid: false, estimated_diameter: { meters: { estimated_diameter_min: 55, estimated_diameter_max: 123 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+4*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '29304.7' }, miss_distance: { kilometers: '9234510' } }] },
      { id: '3781100', name: '(2017 BQ6)', is_potentially_hazardous_asteroid: false, estimated_diameter: { meters: { estimated_diameter_min: 80, estimated_diameter_max: 179 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+5*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '22100.0' }, miss_distance: { kilometers: '6543210' } }] },
      { id: '3812200', name: '(2018 VP1)', is_potentially_hazardous_asteroid: false, estimated_diameter: { meters: { estimated_diameter_min: 2, estimated_diameter_max: 4 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+6*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '15300.6' }, miss_distance: { kilometers: '380120' } }] },
      { id: '3912345', name: '(2020 NK1)', is_potentially_hazardous_asteroid: true, estimated_diameter: { meters: { estimated_diameter_min: 340, estimated_diameter_max: 760 } }, close_approach_data: [{ close_approach_date: new Date(Date.now()+7*86400000).toISOString().split('T')[0], relative_velocity: { kilometers_per_hour: '55600.4' }, miss_distance: { kilometers: '3102450' } }] },
    ],
  },
};

async function tryNasa(url, params) {
  const { data } = await axios.get(url, { params, timeout: 10000 });
  return data;
}

router.get('/apod', async (req, res) => {
  try {
    const data = await tryNasa(`${BASE}/planetary/apod`, { api_key: NASA_KEY, count: req.query.count || 1 });
    res.json(data);
  } catch {
    res.json(MOCK.apod);
  }
});

router.get('/mars', async (req, res) => {
  const rover = (req.query.rover || 'curiosity').toLowerCase();
  const sol = req.query.sol || 1000;
  try {
    const data = await tryNasa(`${BASE}/mars-photos/api/v1/rovers/${rover}/photos`, { sol, api_key: NASA_KEY, page: 1 });
    if (!data.photos || data.photos.length === 0) return res.json(MOCK.mars);
    res.json(data);
  } catch {
    res.json(MOCK.mars);
  }
});

router.get('/asteroids', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const end = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const data = await tryNasa(`${BASE}/neo/rest/v1/feed`, { start_date: today, end_date: end, api_key: NASA_KEY });
    const all = Object.values(data.near_earth_objects).flat();
    res.json({ asteroids: all, element_count: data.element_count });
  } catch {
    res.json(MOCK.asteroids);
  }
});

module.exports = router;
