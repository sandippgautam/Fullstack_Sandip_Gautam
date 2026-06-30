const express = require('express');
const axios = require('axios');
const router = express.Router();

function futureDays(d) {
  return new Date(Date.now() + d * 86400000).toISOString();
}

const MOCK_LAUNCHES = [
  { id: '1', name: 'Falcon 9 | Starlink Group 10-4', status: { name: 'Go for Launch' }, net: futureDays(2), launch_service_provider: { name: 'SpaceX' }, rocket: { configuration: { name: 'Falcon 9' } }, mission: { name: 'Starlink Group 10-4', description: 'A batch of 23 Starlink satellites for SpaceX\'s broadband internet constellation. This is the 4th launch to the 10th orbital shell.', type: 'Communications', orbit: { name: 'Low Earth Orbit' } }, pad: { name: 'Space Launch Complex 40', location: { name: 'Cape Canaveral, USA' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Starlink_Mission_%2847926144123%29.jpg/800px-Starlink_Mission_%2847926144123%29.jpg' },
  { id: '2', name: 'SLS Block 1B | Artemis IV', status: { name: 'TBD' }, net: futureDays(18), launch_service_provider: { name: 'NASA' }, rocket: { configuration: { name: 'Space Launch System Block 1B' } }, mission: { name: 'Artemis IV', description: 'The fourth Artemis mission, delivering crew to the lunar Gateway space station and landing near the lunar south pole.', type: 'Crewed', orbit: { name: 'Trans-Lunar Injection' } }, pad: { name: 'Launch Complex 39B', location: { name: 'Kennedy Space Center, USA' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Artemis_1_Launch_%28NHQ202211160009%29.jpg/800px-Artemis_1_Launch_%28NHQ202211160009%29.jpg' },
  { id: '3', name: 'New Glenn | Blue Ring Demo', status: { name: 'Go for Launch' }, net: futureDays(5), launch_service_provider: { name: 'Blue Origin' }, rocket: { configuration: { name: 'New Glenn' } }, mission: { name: 'Blue Ring In-Space Demonstration', description: 'Demonstration of Blue Origin\'s in-space propulsion and services platform aboard the New Glenn rocket.', type: 'Technology', orbit: { name: 'Geostationary Transfer Orbit' } }, pad: { name: 'LC-36', location: { name: 'Cape Canaveral, USA' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/New_Glenn_first_flight_%28cropped%29.jpg/800px-New_Glenn_first_flight_%28cropped%29.jpg' },
  { id: '4', name: 'Starship | Integrated Flight Test 9', status: { name: 'Go for Launch' }, net: futureDays(11), launch_service_provider: { name: 'SpaceX' }, rocket: { configuration: { name: 'Starship' } }, mission: { name: 'Starship IFT-9', description: 'Ninth integrated flight test of SpaceX\'s Starship mega-rocket, testing full reusability of both the Super Heavy booster and Starship upper stage.', type: 'Test Flight', orbit: { name: 'Suborbital' } }, pad: { name: 'Starbase', location: { name: 'Boca Chica, USA' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Starship_IFT-4_booster_catch_%28cropped%29.jpg/800px-Starship_IFT-4_booster_catch_%28cropped%29.jpg' },
  { id: '5', name: 'Soyuz-2.1a | Progress MS-30', status: { name: 'Go for Launch' }, net: futureDays(7), launch_service_provider: { name: 'Roscosmos' }, rocket: { configuration: { name: 'Soyuz-2.1a' } }, mission: { name: 'Progress MS-30', description: 'An uncrewed ISS resupply mission delivering food, fuel and supplies to the International Space Station crew.', type: 'Resupply', orbit: { name: 'Low Earth Orbit' } }, pad: { name: 'Site 31/6', location: { name: 'Baikonur Cosmodrome, Kazakhstan' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Soyuz_TMA-20M_spacecraft_approaches_the_ISS_%28ISS047-E-143914%29.jpg/800px-Soyuz_TMA-20M_spacecraft_approaches_the_ISS_%28ISS047-E-143914%29.jpg' },
  { id: '6', name: 'VEGA-C | Sentinel-1C', status: { name: 'TBD' }, net: futureDays(25), launch_service_provider: { name: 'Arianespace' }, rocket: { configuration: { name: 'VEGA-C' } }, mission: { name: 'Sentinel-1C', description: 'ESA Copernicus Earth observation satellite for radar imaging of Earth\'s surface, monitoring climate change and supporting disaster response.', type: 'Earth Science', orbit: { name: 'Sun-Synchronous Orbit' } }, pad: { name: 'ELV', location: { name: 'Kourou, French Guiana' } }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Vega_VV16_liftoff.jpg/800px-Vega_VV16_liftoff.jpg' },
];

router.get('/', async (req, res) => {
  try {
    const { data } = await axios.get(
      'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10&format=json',
      { timeout: 8000 }
    );
    res.json(data.results || MOCK_LAUNCHES);
  } catch {
    res.json(MOCK_LAUNCHES);
  }
});

module.exports = router;
