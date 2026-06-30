import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/mars', label: 'Mars' },
  { to: '/asteroids', label: 'Asteroids' },
  { to: '/iss', label: 'ISS Live' },
  { to: '/weather', label: 'Space Weather' },
  { to: '/launches', label: 'Launches' },
  { to: '/planets', label: 'Planets' },
  { to: '/news', label: 'News' },
  { to: '/favourites', label: 'Saved' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        ✦ Cosmic<span>Vault</span>
      </NavLink>

      <ul className="navbar-links">
        {LINKS.map((l) => (
          <li key={l.to}>
            <NavLink to={l.to} end={l.end}>{l.label}</NavLink>
          </li>
        ))}
      </ul>

      <button className="theme-toggle" onClick={toggle}>
        {theme === 'night' ? '☀ Day' : '☽ Night'}
      </button>
    </nav>
  );
}
