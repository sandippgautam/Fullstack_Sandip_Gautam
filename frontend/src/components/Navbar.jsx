import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        ✦ CosmicVault
      </NavLink>

      <ul className="navbar-links">
        <li><NavLink to="/" end>🌌 Home</NavLink></li>
        <li><NavLink to="/mars">🔴 Mars</NavLink></li>
        <li><NavLink to="/asteroids">☄️ Asteroids</NavLink></li>
        <li><NavLink to="/favourites">⭐ Saved</NavLink></li>
        <li><NavLink to="/about">👤 About</NavLink></li>
      </ul>

      <button className="theme-toggle" onClick={toggle} title="Toggle day/night">
        {theme === 'night' ? '☀️ Day' : '🌙 Night'}
      </button>
    </nav>
  );
}
