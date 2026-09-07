import React, { useEffect, useRef, useState } from 'react';
import { useSystem } from '../../context/SystemContext';

/**
 * PolarBackdrop Component
 * Cinematic environmental atmospheric layer for the ARCTOS P-EMS.
 * Features:
 * - Autoplaying, muted, looping HTML5 video or high-res polar poster fallback
 * - Real-time canvas snowfall particle simulation with blizzard acceleration
 * - Polar light/dark gradient scrim for high-contrast data legibility
 * - Respects prefers-reduced-motion, tab visibility (document.hidden), and user motion toggle
 */
export const PolarBackdrop = ({ mode = 'full', className = '', height = 'auto' }) => {
  const { theme, motionEnabled, blizzardActive } = useSystem();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const shouldAnimate = motionEnabled && !prefersReducedMotion;

  // Handle visibilitychange to pause video and canvas when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        if (videoRef.current) videoRef.current.pause();
      } else {
        if (videoRef.current && shouldAnimate) {
          videoRef.current.play().catch(() => {});
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [shouldAnimate]);

  // Manage video play/pause based on shouldAnimate
  useEffect(() => {
    if (!videoRef.current) return;
    if (shouldAnimate) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [shouldAnimate]);

  // Canvas Snow Particle Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle pool
    const particleCount = blizzardActive ? 160 : 65;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * (blizzardActive ? 2.5 : 1.8) + 0.6,
      density: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
      vx: (Math.random() - 0.5) * (blizzardActive ? 6.0 : 0.8) + (blizzardActive ? 3.5 : 0.4),
      vy: Math.random() * (blizzardActive ? 5.5 : 1.4) + 0.8,
    }));

    let lastTime = performance.now();

    const render = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      ctx.fillStyle = isDark ? '#E6F0F6' : '#94A3B8';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.globalAlpha = p.alpha * (blizzardActive ? 0.9 : 0.65);
        ctx.fill();

        if (shouldAnimate) {
          p.x += p.vx * dt * 45;
          p.y += p.vy * dt * 45;

          // Wrap edges
          if (p.x > width + 10) p.x = -10;
          if (p.x < -10) p.x = width + 10;
          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }
        }
      }

      ctx.globalAlpha = 1.0;
      if (shouldAnimate) {
        animId = requestAnimationFrame(render);
      }
    };

    if (shouldAnimate) {
      animId = requestAnimationFrame(render);
    } else {
      // Draw static snow dust once
      render(performance.now());
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [shouldAnimate, blizzardActive, theme]);

  const isDark = theme === 'dark';

  // Dynamic Scrim styling based on mode, theme, and blizzard status
  const getScrimStyle = () => {
    if (isDark) {
      if (blizzardActive) {
        return 'linear-gradient(180deg, rgba(6, 11, 17, 0.85) 0%, rgba(9, 16, 23, 0.97) 100%)';
      }
      return 'linear-gradient(180deg, rgba(9, 16, 23, 0.60) 0%, rgba(9, 16, 23, 0.92) 100%)';
    } else {
      if (blizzardActive) {
        return 'linear-gradient(180deg, rgba(230, 238, 245, 0.88) 0%, rgba(245, 248, 250, 0.98) 100%)';
      }
      return 'linear-gradient(180deg, rgba(245, 248, 250, 0.76) 0%, rgba(245, 248, 250, 0.95) 100%)';
    }
  };

  if (mode === 'strip') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-polar-200 dark:border-polar-800 ${className}`}
        style={{ height: height || '220px' }}
      >
        {/* Background Poster fallback */}
        <img
          src="/media/poster.svg"
          alt="Antarctic Landscape"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.55] saturate-[0.9] contrast-[1.05]"
          loading="lazy"
        />

        {/* Video layer */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/media/poster.svg"
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 filter brightness-[0.55] saturate-[0.9] contrast-[1.05] ${
            videoLoaded ? 'opacity-85' : 'opacity-0'
          }`}
        >
          {/* Placeholder clips referenced in public/media */}
          <source src="/media/polar_peaks.mp4" type="video/mp4" />
          <source src="/media/drifting_snow.mp4" type="video/mp4" />
        </video>

        {/* Snowfall Particle Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        />

        {/* Legibility Scrim */}
        <div
          className="absolute inset-0 z-[2] transition-colors duration-500"
          style={{ background: getScrimStyle() }}
        />
      </div>
    );
  }

  // Full-bleed mode
  return (
    <div
      className={`fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* High-res Polar Poster Image fallback */}
      <img
        src="/media/poster.svg"
        alt="Antarctic Peaks"
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.52] saturate-[0.88] contrast-[1.05]"
      />

      {/* Video layer */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="/media/poster.svg"
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 filter brightness-[0.52] saturate-[0.88] contrast-[1.05] ${
          videoLoaded ? 'opacity-85' : 'opacity-0'
        }`}
      >
        <source src="/media/polar_peaks.mp4" type="video/mp4" />
        <source src="/media/drifting_snow.mp4" type="video/mp4" />
      </video>

      {/* Canvas Snowfall Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-[1]"
      />

      {/* Primary Gradient Scrim */}
      <div
        className="absolute inset-0 z-[2] transition-colors duration-500"
        style={{ background: getScrimStyle() }}
      />
    </div>
  );
};
