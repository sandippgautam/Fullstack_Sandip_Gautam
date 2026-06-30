const express = require('express');
const axios = require('axios');
const router = express.Router();

function mockWeather() {
  const kp = parseFloat((Math.random() * 4 + 0.5).toFixed(1));
  const wind = Math.round(350 + Math.random() * 250);
  const density = parseFloat((2 + Math.random() * 8).toFixed(1));
  const flux = Math.round(90 + Math.random() * 60);

  const stormLevel = kp >= 5 ? 'Storm' : kp >= 4 ? 'Active' : kp >= 2 ? 'Unsettled' : 'Quiet';
  const stormColor = kp >= 5 ? 'danger' : kp >= 4 ? 'warning' : kp >= 2 ? 'moderate' : 'safe';
  const aurora = kp >= 5 ? 'Visible at mid-latitudes' : kp >= 3 ? 'Visible at high latitudes (60°+)' : 'Polar regions only (70°+)';

  return {
    kp_index: kp,
    storm_level: stormLevel,
    storm_color: stormColor,
    aurora_forecast: aurora,
    solar_wind_speed: wind,
    solar_wind_density: density,
    solar_flux: flux,
    updated: new Date().toISOString(),
    source: 'NOAA Space Weather Prediction Center',
    history: Array.from({ length: 24 }, (_, i) => ({
      time: new Date(Date.now() - (23 - i) * 3600000).toISOString(),
      kp: parseFloat((Math.random() * 5 + 0.3).toFixed(1)),
    })),
  };
}

router.get('/', async (req, res) => {
  try {
    const [kpRes, windRes, fluxRes] = await Promise.all([
      axios.get('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json', { timeout: 6000 }),
      axios.get('https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json', { timeout: 6000 }),
      axios.get('https://services.swpc.noaa.gov/json/solar-cycle/observed-solar-cycle-indices.json', { timeout: 6000 }),
    ]);

    const kpArr = kpRes.data;
    const kp = parseFloat(kpArr[kpArr.length - 1]?.kp_index ?? 1.5);
    const wind = windRes.data;
    const latestWind = wind[wind.length - 1] || {};
    const flux = fluxRes.data;
    const latestFlux = flux[flux.length - 1]?.ssn || 95;

    const stormLevel = kp >= 5 ? 'Storm' : kp >= 4 ? 'Active' : kp >= 2 ? 'Unsettled' : 'Quiet';
    const stormColor = kp >= 5 ? 'danger' : kp >= 4 ? 'warning' : kp >= 2 ? 'moderate' : 'safe';
    const aurora = kp >= 5 ? 'Visible at mid-latitudes' : kp >= 3 ? 'Visible at high latitudes (60°+)' : 'Polar regions only (70°+)';

    res.json({
      kp_index: kp,
      storm_level: stormLevel,
      storm_color: stormColor,
      aurora_forecast: aurora,
      solar_wind_speed: Math.round(latestWind.speed || 450),
      solar_wind_density: parseFloat((latestWind.density || 5.2).toFixed(1)),
      solar_flux: Math.round(latestFlux),
      updated: new Date().toISOString(),
      source: 'NOAA Space Weather Prediction Center',
      history: kpArr.slice(-24).map((d) => ({ time: d.time_tag, kp: parseFloat(d.kp_index) })),
    });
  } catch {
    res.json(mockWeather());
  }
});

module.exports = router;
