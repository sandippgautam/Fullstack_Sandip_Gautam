import React, { useState } from 'react';

const PLANETS = [
  { name: 'Mercury', emoji: '⬛', color: '#9CA3AF', distance: 57.9, diameter: 4879, moons: 0, dayLen: '59 Earth days', yearLen: '88 Earth days', tempMin: -180, tempMax: 430, gravity: 3.7, type: 'Terrestrial', atmosphere: 'Negligible', description: 'The smallest planet and closest to the Sun. Mercury has extreme temperature swings — scorching hot during the day and freezing cold at night due to its minimal atmosphere.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/400px-Mercury_in_true_color.jpg' },
  { name: 'Venus', emoji: '🟡', color: '#F59E0B', distance: 108.2, diameter: 12104, moons: 0, dayLen: '243 Earth days', yearLen: '225 Earth days', tempMin: 465, tempMax: 465, gravity: 8.87, type: 'Terrestrial', atmosphere: 'CO₂, N₂', description: 'The hottest planet despite being second from the Sun. Venus has a thick atmosphere of carbon dioxide that traps heat in a runaway greenhouse effect, reaching 465°C on the surface.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/400px-Venus-real_color.jpg' },
  { name: 'Earth', emoji: '🌍', color: '#3B82F6', distance: 149.6, diameter: 12756, moons: 1, dayLen: '24 hours', yearLen: '365.25 days', tempMin: -88, tempMax: 58, gravity: 9.81, type: 'Terrestrial', atmosphere: 'N₂, O₂', description: 'Our home planet — the only known world to harbor life. Earth\'s liquid water, protective magnetic field, and stable atmosphere make it uniquely habitable.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/400px-The_Earth_seen_from_Apollo_17.jpg' },
  { name: 'Mars', emoji: '🔴', color: '#EF4444', distance: 227.9, diameter: 6792, moons: 2, dayLen: '24h 37m', yearLen: '687 Earth days', tempMin: -125, tempMax: 20, gravity: 3.72, type: 'Terrestrial', atmosphere: 'CO₂', description: 'The Red Planet is humanity\'s most likely next destination. Mars has the largest volcano in the solar system (Olympus Mons) and a canyon that dwarfs Earth\'s Grand Canyon.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/400px-OSIRIS_Mars_true_color.jpg' },
  { name: 'Jupiter', emoji: '🟠', color: '#D97706', distance: 778.5, diameter: 142984, moons: 95, dayLen: '9h 56m', yearLen: '11.9 Earth years', tempMin: -145, tempMax: -145, gravity: 24.79, type: 'Gas Giant', atmosphere: 'H₂, He', description: 'The largest planet — so large that all other planets could fit inside it. Jupiter\'s Great Red Spot is a storm that has raged for over 350 years.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg/400px-Jupiter_and_its_shrunken_Great_Red_Spot.jpg' },
  { name: 'Saturn', emoji: '🪐', color: '#EAB308', distance: 1432, diameter: 120536, moons: 146, dayLen: '10h 42m', yearLen: '29.5 Earth years', tempMin: -178, tempMax: -178, gravity: 10.44, type: 'Gas Giant', atmosphere: 'H₂, He', description: 'Famous for its spectacular ring system made of ice and rock. Saturn is the least dense planet — it would float on water. It has 146 confirmed moons including the large moon Titan.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/400px-Saturn_during_Equinox.jpg' },
  { name: 'Uranus', emoji: '🔵', color: '#06B6D4', distance: 2867, diameter: 51118, moons: 28, dayLen: '17h 14m', yearLen: '84 Earth years', tempMin: -224, tempMax: -197, gravity: 8.69, type: 'Ice Giant', atmosphere: 'H₂, He, CH₄', description: 'The coldest planetary atmosphere in the solar system at −224°C. Uranus rotates on its side at a 98° tilt, meaning its poles experience 42 years of sunlight followed by 42 years of darkness.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/400px-Uranus2.jpg' },
  { name: 'Neptune', emoji: '🌀', color: '#1D4ED8', distance: 4515, diameter: 49528, moons: 16, dayLen: '16h 6m', yearLen: '165 Earth years', tempMin: -218, tempMax: -201, gravity: 11.15, type: 'Ice Giant', atmosphere: 'H₂, He, CH₄', description: 'The windiest planet with storms reaching 2,100 km/h — faster than the speed of sound on Earth. Neptune takes 165 Earth years to orbit the Sun and has only completed one orbit since its discovery in 1846.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg/400px-Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg' },
];

const FALLBACK = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/400px-FullMoon2010.jpg';

export default function Planets() {
  const [selected, setSelected] = useState(PLANETS[2]); // Earth default

  return (
    <div className="page">
      <div className="page-header">
        <span className="page-tag">Solar System</span>
        <h1 className="page-title">Planet Explorer</h1>
        <p className="page-subtitle">Explore all 8 planets — real data on size, temperature, gravity, moons and more</p>
      </div>

      {/* Planet selector row */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {PLANETS.map((p) => (
          <button key={p.name} onClick={() => setSelected(p)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 1rem', borderRadius: '8px', border: `1px solid ${selected.name === p.name ? p.color : 'var(--border)'}`, background: selected.name === p.name ? p.color + '18' : 'var(--bg-card)', color: selected.name === p.name ? p.color : 'var(--text-2)', fontFamily: 'DM Sans', fontWeight: selected.name === p.name ? 700 : 500, fontSize: '0.84rem', cursor: 'pointer', transition: 'all 0.2s' }}>
            {p.emoji} {p.name}
          </button>
        ))}
      </div>

      {selected && (
        <>
          {/* Main planet card */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', marginBottom: '1.5rem' }} className="featured-article">
            <div style={{ position: 'relative', minHeight: '320px', background: 'var(--bg-section)' }}>
              <img src={selected.image} alt={selected.name} onError={(e) => { e.target.src = FALLBACK; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: '320px' }} />
              <div style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
                <span style={{ background: selected.color + 'DD', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{selected.type}</span>
              </div>
            </div>
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <p style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: selected.color, marginBottom: '0.4rem' }}>
                  Planet {PLANETS.findIndex(p => p.name === selected.name) + 1} of 8
                </p>
                <h2 style={{ fontFamily: 'DM Sans', fontSize: '2.2rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.03em', lineHeight: 1 }}>{selected.name}</h2>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.7 }}>{selected.description}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginTop: '0.5rem' }}>
                {[
                  { label: 'Distance from Sun', val: `${selected.distance.toLocaleString()} million km` },
                  { label: 'Diameter', val: `${selected.diameter.toLocaleString()} km` },
                  { label: 'Moons', val: `${selected.moons}` },
                  { label: 'Surface Gravity', val: `${selected.gravity} m/s²` },
                ].map((s) => (
                  <div key={s.label} style={{ background: 'var(--bg-section)', borderRadius: '8px', padding: '0.7rem' }}>
                    <p style={{ fontSize: '0.68rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>{s.label}</p>
                    <p style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: '0.88rem', color: 'var(--text)' }}>{s.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details row */}
          <div className="stat-row">
            {[
              { label: 'Day Length', val: selected.dayLen },
              { label: 'Year Length', val: selected.yearLen },
              { label: 'Min Temp', val: `${selected.tempMin}°C` },
              { label: 'Max Temp', val: `${selected.tempMax}°C` },
              { label: 'Atmosphere', val: selected.atmosphere },
            ].map((s) => (
              <div className="stat-box" key={s.label}>
                <div className="stat-val" style={{ fontSize: '1rem', letterSpacing: '-0.01em' }}>{s.val}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Solar system scale bar */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', marginTop: '0.75rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem' }}>Distance from Sun (relative scale)</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {PLANETS.map((p) => {
                const pct = Math.min((Math.log(p.distance) / Math.log(4515)) * 100, 100);
                return (
                  <div key={p.name} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 100px', gap: '0.75rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: p.name === selected.name ? 700 : 400, color: p.name === selected.name ? selected.color : 'var(--text-2)' }}>{p.name}</span>
                    <div style={{ background: 'var(--bg-section)', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: p.name === selected.name ? selected.color : 'var(--border-hover)', borderRadius: '4px', transition: 'width 0.4s' }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-3)', textAlign: 'right' }}>{p.distance.toLocaleString()} M km</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
