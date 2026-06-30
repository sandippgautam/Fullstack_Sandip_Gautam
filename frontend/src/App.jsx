import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import StarBackground from './components/StarBackground';
import Home from './pages/Home';
import Mars from './pages/Mars';
import Asteroids from './pages/Asteroids';
import Favourites from './pages/Favourites';
import ISS from './pages/ISS';
import News from './pages/News';
import SpaceWeather from './pages/SpaceWeather';
import Launches from './pages/Launches';
import Planets from './pages/Planets';
import About from './pages/About';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <StarBackground />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mars" element={<Mars />} />
            <Route path="/asteroids" element={<Asteroids />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/iss" element={<ISS />} />
            <Route path="/news" element={<News />} />
            <Route path="/weather" element={<SpaceWeather />} />
            <Route path="/launches" element={<Launches />} />
            <Route path="/planets" element={<Planets />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  );
}
