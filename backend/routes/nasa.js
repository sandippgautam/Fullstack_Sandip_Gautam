const express = require('express');
const axios = require('axios');
const router = express.Router();

const NASA_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';
const BASE = 'https://api.nasa.gov';

// Mock data used as fallback when NASA API is unreachable
const MOCK = {
  apod: [
    {
      date: '2026-06-30',
      title: 'Pillars of Creation — Eagle Nebula',
      explanation:
        'The "Pillars of Creation" are towering columns of gas and dust located in the Eagle Nebula (M16), about 6,500 light-years from Earth. Captured by the James Webb Space Telescope, these majestic structures are stellar nurseries where new stars are being born within dense pockets of gas. The infrared imaging reveals thousands of never-before-seen stars behind the pillars. The tallest pillar stretches roughly 4 light-years, about the same distance as our nearest stellar neighbor Alpha Centauri.',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/800px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
      hdurl: 'https://upload.wikimedia.org/wikipedia/commons/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
      media_type: 'image',
      copyright: 'NASA/ESA/Hubble',
    },
  ],
  mars: {
    photos: [
      {
        id: 1001,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/fcam/FLB_486615455EDR_F0481570FHAZ00323M_.JPG',
        camera: { name: 'FHAZ', full_name: 'Front Hazard Avoidance Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
      {
        id: 1002,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/rcam/RLB_486615455EDR_F0481570RHAZ00323M_.JPG',
        camera: { name: 'RHAZ', full_name: 'Rear Hazard Avoidance Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
      {
        id: 1003,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/ncam/NLB_486615455EDR_F0481570NCAM00415M_.JPG',
        camera: { name: 'NAVCAM', full_name: 'Navigation Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
      {
        id: 1004,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/ncam/NRB_486615455EDR_F0481570NCAM00415M_.JPG',
        camera: { name: 'NAVCAM', full_name: 'Navigation Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
      {
        id: 1005,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/fcam/FRB_486615455EDR_F0481570FHAZ00323M_.JPG',
        camera: { name: 'FHAZ', full_name: 'Front Hazard Avoidance Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
      {
        id: 1006,
        sol: 1000,
        earth_date: '2015-05-30',
        img_src: 'https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/01000/opgs/edr/ncam/NLB_486629822EDR_F0481570NCAM00415M_.JPG',
        camera: { name: 'NAVCAM', full_name: 'Navigation Camera' },
        rover: { name: 'Curiosity', landing_date: '2012-08-06', status: 'active' },
      },
    ],
  },
  asteroids: {
    element_count: 8,
    asteroids: [
      {
        id: '3542519',
        name: '(2010 PK9)',
        is_potentially_hazardous_asteroid: false,
        estimated_diameter: { meters: { estimated_diameter_min: 120, estimated_diameter_max: 268 } },
        close_approach_data: [{ close_approach_date: '2026-07-01', relative_velocity: { kilometers_per_hour: '34012.8' }, miss_distance: { kilometers: '4823156' } }],
      },
      {
        id: '3720972',
        name: '(2015 HM10)',
        is_potentially_hazardous_asteroid: true,
        estimated_diameter: { meters: { estimated_diameter_min: 450, estimated_diameter_max: 1006 } },
        close_approach_data: [{ close_approach_date: '2026-07-02', relative_velocity: { kilometers_per_hour: '62451.3' }, miss_distance: { kilometers: '2341870' } }],
      },
      {
        id: '3802885',
        name: '(2018 CC2)',
        is_potentially_hazardous_asteroid: false,
        estimated_diameter: { meters: { estimated_diameter_min: 30, estimated_diameter_max: 68 } },
        close_approach_data: [{ close_approach_date: '2026-07-03', relative_velocity: { kilometers_per_hour: '18720.5' }, miss_distance: { kilometers: '7102340' } }],
      },
      {
        id: '3901234',
        name: '(2019 XR4)',
        is_potentially_hazardous_asteroid: true,
        estimated_diameter: { meters: { estimated_diameter_min: 210, estimated_diameter_max: 470 } },
        close_approach_data: [{ close_approach_date: '2026-07-04', relative_velocity: { kilometers_per_hour: '47890.2' }, miss_distance: { kilometers: '1854320' } }],
      },
      {
        id: '3654321',
        name: '(2013 YD48)',
        is_potentially_hazardous_asteroid: false,
        estimated_diameter: { meters: { estimated_diameter_min: 55, estimated_diameter_max: 123 } },
        close_approach_data: [{ close_approach_date: '2026-07-04', relative_velocity: { kilometers_per_hour: '29304.7' }, miss_distance: { kilometers: '9234510' } }],
      },
      {
        id: '3781100',
        name: '(2017 BQ6)',
        is_potentially_hazardous_asteroid: false,
        estimated_diameter: { meters: { estimated_diameter_min: 80, estimated_diameter_max: 179 } },
        close_approach_data: [{ close_approach_date: '2026-07-05', relative_velocity: { kilometers_per_hour: '22100.0' }, miss_distance: { kilometers: '6543210' } }],
      },
      {
        id: '3812200',
        name: '(2018 VP1)',
        is_potentially_hazardous_asteroid: false,
        estimated_diameter: { meters: { estimated_diameter_min: 2, estimated_diameter_max: 4 } },
        close_approach_data: [{ close_approach_date: '2026-07-06', relative_velocity: { kilometers_per_hour: '15300.6' }, miss_distance: { kilometers: '380120' } }],
      },
      {
        id: '3912345',
        name: '(2020 NK1)',
        is_potentially_hazardous_asteroid: true,
        estimated_diameter: { meters: { estimated_diameter_min: 340, estimated_diameter_max: 760 } },
        close_approach_data: [{ close_approach_date: '2026-07-07', relative_velocity: { kilometers_per_hour: '55600.4' }, miss_distance: { kilometers: '3102450' } }],
      },
    ],
  },
};

async function fetchNasa(url, params) {
  const { data } = await axios.get(url, { params, timeout: 8000 });
  return data;
}

router.get('/apod', async (req, res) => {
  try {
    const data = await fetchNasa(`${BASE}/planetary/apod`, {
      api_key: NASA_KEY,
      count: req.query.count || 1,
    });
    res.json(data);
  } catch {
    res.json(MOCK.apod);
  }
});

router.get('/mars', async (req, res) => {
  try {
    const rover = req.query.rover || 'curiosity';
    const sol = req.query.sol || 1000;
    const data = await fetchNasa(
      `${BASE}/mars-photos/api/v1/rovers/${rover}/photos`,
      { sol, api_key: NASA_KEY, page: 1 }
    );
    res.json(data);
  } catch {
    res.json(MOCK.mars);
  }
});

router.get('/asteroids', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const end = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const data = await fetchNasa(`${BASE}/neo/rest/v1/feed`, {
      start_date: today,
      end_date: end,
      api_key: NASA_KEY,
    });
    const allAsteroids = Object.values(data.near_earth_objects).flat();
    res.json({ asteroids: allAsteroids, element_count: data.element_count });
  } catch {
    res.json(MOCK.asteroids);
  }
});

router.get('/epic', async (req, res) => {
  try {
    const data = await fetchNasa(`${BASE}/EPIC/api/natural/images`, {
      api_key: NASA_KEY,
    });
    res.json(data.slice(0, 10));
  } catch {
    res.json([]);
  }
});

module.exports = router;
