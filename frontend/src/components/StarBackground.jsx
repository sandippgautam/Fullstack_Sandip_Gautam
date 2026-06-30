import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function StarBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const isNight = theme === 'night';
    const count = isNight ? 140 : 30;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * (isNight ? 1.5 : 3) + 0.5,
      speed: Math.random() * 0.15 + 0.03,
      opacity: Math.random(),
      delta: (Math.random() * 0.01 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.opacity += p.delta;
        if (p.opacity >= 1 || p.opacity <= 0) p.delta *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isNight
          ? `rgba(245,240,232,${Math.abs(p.opacity) * 0.7})`
          : `rgba(212,98,42,${Math.abs(p.opacity) * 0.15})`;
        ctx.fill();

        p.y += p.speed;
        if (p.y > canvas.height) {
          p.y = 0;
          p.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return <canvas ref={canvasRef} id="star-canvas" />;
}
