"use client";

import { useEffect, useState, useRef } from "react";

/**
 * Full-page dual-zone overlay for the Sneak Peeks page.
 *
 * The viewport is split diagonally: the top half is the deep P3R blue (#020810)
 * and the bottom half is the soft blue-white (#9ab8cc). A dramatic diagonal
 * "clash" line separates them with a glowing cyan edge.
 *
 * All effects (caustics, bubbles, particles, confetti, ripples) span the FULL
 * page and change their color/appearance depending on which zone they're in,
 * achieved via CSS clip-path masking — one set for the dark zone, one for the light.
 *
 * Inspired by P3R's visual language: Acerola's caustic analysis, Ultipuk's
 * Godot recreation, and Marielle Palatino's UI breakdown.
 */

// Deterministic seeded random to avoid hydration mismatches
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// The diagonal split: inverted — higher on right, lower on left
const DARK_CLIP = "polygon(0 0, 100% 0, 100% 48%, 0 68%)";
const LIGHT_CLIP = "polygon(0 68%, 100% 48%, 100% 100%, 0 100%)";

// Slightly expanded clips for the clash glow zone
const CLASH_TOP = 47;
const CLASH_BOTTOM = 70;

// Pre-generate all random data deterministically
const rng1 = seededRandom(42);
const BUBBLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: rng1() * 100,
  size: 2 + rng1() * 8,
  delay: rng1() * 14,
  duration: 7 + rng1() * 10,
  opacity: 0.08 + rng1() * 0.18,
}));

const rng2 = seededRandom(137);
const PARTICLES = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: rng2() * 100,
  size: 1 + rng2() * 3.5,
  delay: rng2() * 16,
  duration: 8 + rng2() * 12,
  opacity: 0.06 + rng2() * 0.16,
  hue: 175 + rng2() * 50,
  saturation: 55 + rng2() * 45,
}));

const rng3 = seededRandom(256);
const CONFETTI = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: rng3() * 100,
  top: rng3() * 100,
  size: 6 + rng3() * 24,
  rotation: rng3() * 360,
  duration: 10 + rng3() * 22,
  delay: rng3() * 12,
  opacity: 0.03 + rng3() * 0.10,
  shape: Math.floor(rng3() * 4),
  color: Math.floor(rng3() * 3),
}));

const rng4 = seededRandom(512);
const RIPPLES = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: 10 + rng4() * 80,
  top: 10 + rng4() * 80,
  delay: i * 3,
  duration: 8 + rng4() * 6,
}));

const rng5 = seededRandom(777);
const FLARES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: rng5() * 100,
  top: rng5() * 100,
  width: 60 + rng5() * 180,
  angle: -30 + rng5() * 60,
  delay: rng5() * 8,
  duration: 4 + rng5() * 6,
  opacity: 0.04 + rng5() * 0.08,
}));

export function WaterOverlayDual() {
  const [scrollY, setScrollY] = useState(0);
  const rafRef = useRef<number>(0);

  const bubbles = BUBBLES;
  const particles = PARTICLES;
  const confetti = CONFETTI;
  const ripples = RIPPLES;
  const flares = FLARES;

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
  ];

  const darkConfettiColors = [
    "rgba(26,120,136,0.50)",
    "rgba(56,200,232,0.40)",
    "rgba(26,40,96,0.60)",
  ];

  const lightConfettiColors = [
    "rgba(14,60,100,0.40)",
    "rgba(20,90,140,0.35)",
    "rgba(16,50,110,0.38)",
  ];

  // Subtle parallax on the clash line based on scroll
  const clashShift = Math.min(scrollY * 0.02, 4);

  return (
    <div className="water-overlay-container pointer-events-none absolute inset-0 z-0" aria-hidden="true">

      {/* ==========================================
          BACKGROUND ZONES
          ========================================== */}

      {/* Dark zone background */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: DARK_CLIP,
          background: "linear-gradient(170deg, #020810 0%, #050d1a 40%, #071424 100%)",
        }}
      />

      {/* Light zone background */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: LIGHT_CLIP,
          background: "linear-gradient(170deg, #c8d8e4 0%, #d4e2ec 30%, #dce8f0 60%, #e4eef4 100%)",
        }}
      />

      {/* ==========================================
          CLASH ZONE — organic SVG wave transition
          ========================================== */}

      {/* Soft gradient bleed: dark fades down */}
      <div
        className="absolute inset-x-0 z-[3]"
        style={{
          top: "42%",
          height: "18%",
          background: "linear-gradient(to bottom, #020810 0%, rgba(2,8,16,0.85) 20%, rgba(5,13,26,0.50) 45%, rgba(7,20,36,0.20) 70%, transparent 100%)",
          pointerEvents: "none",
          transform: "skewY(-6deg)",
          transformOrigin: "right center",
        }}
      />

      {/* Soft gradient bleed: light fades up */}
      <div
        className="absolute inset-x-0 z-[3]"
        style={{
          top: "52%",
          height: "18%",
          background: "linear-gradient(to top, #d4e2ec 0%, rgba(212,226,236,0.80) 20%, rgba(220,232,240,0.45) 45%, rgba(228,238,244,0.15) 70%, transparent 100%)",
          pointerEvents: "none",
          transform: "skewY(-6deg)",
          transformOrigin: "right center",
        }}
      />

      {/* SVG organic wave shape — the actual irregular boundary */}
      <div className="absolute inset-0 z-[4]" style={{ pointerEvents: "none" }}>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Soft feathered glow filter */}
            <filter id="clash-glow" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
            </filter>
            <filter id="clash-glow-tight" x="-5%" y="-15%" width="110%" height="130%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
            </filter>
            {/* Animated gradient for the glow line */}
            <linearGradient id="clash-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56,200,232,0.0)" />
              <stop offset="15%" stopColor="rgba(56,200,232,0.35)" />
              <stop offset="35%" stopColor="rgba(120,230,255,0.50)" />
              <stop offset="50%" stopColor="rgba(200,250,255,0.60)" />
              <stop offset="65%" stopColor="rgba(120,230,255,0.50)" />
              <stop offset="85%" stopColor="rgba(56,200,232,0.35)" />
              <stop offset="100%" stopColor="rgba(56,200,232,0.0)" />
            </linearGradient>
          </defs>

          {/* Wide soft outer glow */}
          <path
            d="M0,570 C100,558 220,538 360,530 C500,522 600,495 720,490 C840,485 960,462 1080,455 C1200,448 1340,435 1440,430"
            fill="none"
            stroke="rgba(56,200,232,0.12)"
            strokeWidth="40"
            filter="url(#clash-glow)"
          />

          {/* Medium glow halo */}
          <path
            d="M0,570 C100,558 220,538 360,530 C500,522 600,495 720,490 C840,485 960,462 1080,455 C1200,448 1340,435 1440,430"
            fill="none"
            stroke="rgba(56,200,232,0.22)"
            strokeWidth="12"
            filter="url(#clash-glow-tight)"
          />

          {/* Core bright line */}
          <path
            d="M0,570 C100,558 220,538 360,530 C500,522 600,495 720,490 C840,485 960,462 1080,455 C1200,448 1340,435 1440,430"
            fill="none"
            stroke="url(#clash-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Secondary shimmer line (slightly offset) */}
          <path
            d="M0,573 C110,560 230,542 370,534 C510,526 610,498 730,493 C850,488 970,465 1090,458 C1210,451 1350,438 1440,433"
            fill="none"
            stroke="rgba(200,250,255,0.15)"
            strokeWidth="1"
            filter="url(#clash-glow-tight)"
          />
        </svg>
      </div>

      {/* Small bright accent dots along the wave */}
      <div className="absolute inset-0 z-[5]" style={{ pointerEvents: "none" }}>
        {[12, 30, 50, 70, 88].map((pct, i) => (
          <div
            key={`clash-dot-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${pct}%`,
              top: `${63 - pct * 0.16 + Math.sin(pct * 0.1) * 1.5 + clashShift}%`,
              width: 4 + (i % 2) * 2,
              height: 4 + (i % 2) * 2,
              background: "rgba(200,250,255,0.55)",
              boxShadow: "0 0 8px rgba(56,200,232,0.50), 0 0 20px rgba(56,200,232,0.25)",
              animation: `flare-pulse ${3 + i * 0.7}s ${i * 1.2}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* ==========================================
          DARK ZONE EFFECTS (clipped to top)
          ========================================== */}
      <div className="absolute inset-0" style={{ clipPath: DARK_CLIP }}>

        {/* Base P3R color grading */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.22,
            background: "linear-gradient(170deg, rgba(6,16,48,0.50) 0%, rgba(3,10,40,0.75) 30%, rgba(1,6,28,0.90) 65%, rgba(0,2,16,0.97) 100%)",
          }}
        />

        {/* Caustics — dark variant */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.45 }}>
          <div
            className="absolute inset-0 animate-caustic-1"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.22) 0%, transparent 70%),
                radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,210,255,0.19) 0%, transparent 70%),
                radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.21) 0%, transparent 70%),
                radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,220,255,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 155px 210px at 6% 74%, rgba(56,200,232,0.17) 0%, transparent 70%),
                radial-gradient(ellipse 200px 170px at 50% 34%, rgba(38,200,240,0.20) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-2"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.20) 0%, transparent 70%),
                radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.16) 0%, transparent 70%),
                radial-gradient(ellipse 165px 185px at 56% 70%, rgba(26,140,160,0.19) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-3"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,40,96,0.16) 0%, transparent 70%),
                radial-gradient(ellipse 175px 260px at 74% 22%, rgba(26,60,120,0.14) 0%, transparent 70%),
                radial-gradient(ellipse 220px 160px at 48% 72%, rgba(26,40,96,0.15) 0%, transparent 70%)
              `,
            }}
          />
          {/* P3R caustic flicker */}
          <div
            className="absolute inset-0"
            style={{
              animation: "caustic-flicker 2.8s steps(5) infinite",
              backgroundImage: `
                radial-gradient(ellipse 110px 90px at 22% 30%, rgba(56,200,232,0.16) 0%, transparent 60%),
                radial-gradient(ellipse 90px 110px at 60% 55%, rgba(56,200,232,0.14) 0%, transparent 60%),
                radial-gradient(ellipse 100px 80px at 78% 20%, rgba(38,210,255,0.15) 0%, transparent 60%),
                radial-gradient(ellipse 80px 100px at 35% 75%, rgba(56,200,232,0.13) 0%, transparent 60%)
              `,
            }}
          />
        </div>

        {/* Wave distortion */}
        <div className="absolute inset-0" style={{ opacity: 0.10 }}>
          <div
            className="absolute inset-0"
            style={{
              animation: "p3r-wave-distortion 5s ease-in-out infinite",
              background: "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(56,200,232,0.025) 35px, rgba(56,200,232,0.025) 37px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              animation: "p3r-wave-distortion-2 7s ease-in-out infinite",
              background: "repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(26,120,136,0.020) 50px, rgba(26,120,136,0.020) 52px)",
            }}
          />
        </div>

        {/* Gradient depth */}
        <div className="absolute inset-0" style={{ opacity: 0.28 }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(56,200,232,0.10) 0%, rgba(26,120,136,0.05) 20%, transparent 45%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(6,16,40,0.18) 75%, rgba(2,4,20,0.35) 100%)" }} />
        </div>

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.40,
            background: "radial-gradient(ellipse 55% 44% at 50% 50%, transparent 6%, rgba(6,16,40,0.52) 46%, rgba(2,6,22,0.86) 76%, rgba(0,2,12,0.97) 100%)",
          }}
        />

        {/* Scan lines */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.05,
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px)",
          }}
        />

        {/* Flare streaks (P3R style) */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.6 }}>
          {flares.map((f) => (
            <div
              key={`dark-flare-${f.id}`}
              className="absolute"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: f.width,
                height: 1.5,
                background: "linear-gradient(90deg, transparent, rgba(56,200,232,0.35), rgba(200,250,255,0.50), rgba(56,200,232,0.35), transparent)",
                transform: `rotate(${f.angle}deg)`,
                animation: `flare-pulse ${f.duration}s ${f.delay}s ease-in-out infinite`,
                filter: "blur(0.5px)",
              }}
            />
          ))}
        </div>

        {/* Dark confetti */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.40 }}>
          {confetti.map((c) => (
            <div
              key={`dark-confetti-${c.id}`}
              className="absolute"
              style={{
                left: `${c.left}%`,
                top: `${c.top}%`,
                width: c.size,
                height: c.size,
                opacity: c.opacity,
                clipPath: confettiClips[c.shape],
                background: darkConfettiColors[c.color],
                mixBlendMode: "screen",
                animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
                transform: `rotate(${c.rotation}deg)`,
              }}
            />
          ))}
        </div>

        {/* Dark ripples */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.18 }}>
          {ripples.map((r) => (
            <div
              key={`dark-ripple-${r.id}`}
              className="absolute rounded-full"
              style={{
                left: `${r.left}%`,
                top: `${r.top}%`,
                width: 500,
                height: 500,
                border: "1px solid rgba(56,200,232,0.14)",
                animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
                willChange: "transform, opacity",
              }}
            />
          ))}
        </div>

        {/* Dark bubbles */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.50 }}>
          {bubbles.map((b) => (
            <div
              key={`dark-bubble-${b.id}`}
              className="absolute rounded-full"
              style={{
                left: `${b.left}%`,
                bottom: "-10px",
                width: b.size,
                height: b.size,
                opacity: b.opacity,
                background: "radial-gradient(circle at 30% 30%, rgba(56,200,232,0.30), rgba(26,120,136,0.12))",
                border: "0.5px solid rgba(56,200,232,0.24)",
                animation: `bubble-rise ${b.duration}s ${b.delay}s linear infinite`,
              }}
            />
          ))}
        </div>

        {/* Dark particles */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.40 }}>
          {particles.map((p) => (
            <div
              key={`dark-particle-${p.id}`}
              className="absolute rounded-full"
              style={{
                left: `${p.left}%`,
                bottom: "-10px",
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 72%, 0.42), hsla(${p.hue}, ${p.saturation}%, 48%, 0.16))`,
                boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.24)`,
                animation: `particle-rise ${p.duration}s ${p.delay}s linear infinite`,
              }}
            />
          ))}
        </div>

        {/* P3R teal/indigo color grading */}
        <div className="absolute inset-0" style={{ opacity: 0.12 }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,120,136,0.12) 0%, rgba(26,120,136,0.06) 40%, transparent 70%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(26,40,96,0.10) 70%, rgba(6,16,40,0.18) 100%)" }} />
        </div>
      </div>

      {/* ==========================================
          LIGHT ZONE EFFECTS (clipped to bottom)
          ========================================== */}
      <div className="absolute inset-0" style={{ clipPath: LIGHT_CLIP }}>

        {/* Subtle depth gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(170deg, rgba(80,130,170,0.18) 0%, rgba(70,120,160,0.12) 35%, rgba(60,110,150,0.08) 70%, rgba(50,100,140,0.05) 100%)",
          }}
        />

        {/* Caustics — light variant */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.40 }}>
          <div
            className="absolute inset-0 animate-caustic-1"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 220px 155px at 12% 18%, rgba(30,120,180,0.22) 0%, transparent 70%),
                radial-gradient(ellipse 180px 225px at 66% 12%, rgba(20,100,160,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 165px 195px at 36% 60%, rgba(30,120,180,0.20) 0%, transparent 70%),
                radial-gradient(ellipse 235px 140px at 80% 46%, rgba(20,100,160,0.17) 0%, transparent 70%),
                radial-gradient(ellipse 155px 210px at 6% 74%, rgba(30,120,180,0.16) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-2"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 195px 160px at 26% 16%, rgba(20,80,120,0.20) 0%, transparent 70%),
                radial-gradient(ellipse 155px 215px at 70% 38%, rgba(20,90,130,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 230px 145px at 12% 54%, rgba(20,80,120,0.16) 0%, transparent 70%),
                radial-gradient(ellipse 165px 185px at 56% 70%, rgba(20,90,130,0.19) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-3"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 265px 180px at 18% 42%, rgba(20,60,120,0.14) 0%, transparent 70%),
                radial-gradient(ellipse 175px 260px at 74% 22%, rgba(24,70,140,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 220px 160px at 48% 72%, rgba(20,60,120,0.13) 0%, transparent 70%)
              `,
            }}
          />
          {/* P3R caustic flicker — light variant */}
          <div
            className="absolute inset-0"
            style={{
              animation: "caustic-flicker 3.2s steps(5) infinite",
              backgroundImage: `
                radial-gradient(ellipse 110px 90px at 28% 35%, rgba(20,90,150,0.18) 0%, transparent 60%),
                radial-gradient(ellipse 90px 110px at 65% 60%, rgba(15,80,130,0.16) 0%, transparent 60%),
                radial-gradient(ellipse 100px 80px at 82% 25%, rgba(20,90,150,0.14) 0%, transparent 60%),
                radial-gradient(ellipse 80px 100px at 40% 78%, rgba(15,80,130,0.15) 0%, transparent 60%)
              `,
            }}
          />
        </div>

        {/* Wave distortion — light variant (P3R scan effect) */}
        <div className="absolute inset-0" style={{ opacity: 0.08 }}>
          <div
            className="absolute inset-0"
            style={{
              animation: "p3r-wave-distortion 6s ease-in-out infinite",
              background: "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(20,80,140,0.035) 35px, rgba(20,80,140,0.035) 37px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              animation: "p3r-wave-distortion-2 8s ease-in-out infinite",
              background: "repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(20,90,130,0.025) 50px, rgba(20,90,130,0.025) 52px)",
            }}
          />
        </div>

        {/* Light ripples */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.30 }}>
          {ripples.map((r) => (
            <div
              key={`light-ripple-${r.id}`}
              className="absolute rounded-full"
              style={{
                left: `${r.left}%`,
                top: `${r.top}%`,
                width: 500,
                height: 500,
                border: "1px solid rgba(20,80,140,0.22)",
                animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
                willChange: "transform, opacity",
              }}
            />
          ))}
        </div>

        {/* Light flare streaks */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.35 }}>
          {flares.map((f) => (
            <div
              key={`light-flare-${f.id}`}
              className="absolute"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: f.width,
                height: 1,
                background: "linear-gradient(90deg, transparent, rgba(20,80,140,0.20), rgba(255,255,255,0.55), rgba(20,80,140,0.20), transparent)",
                transform: `rotate(${f.angle}deg)`,
                animation: `flare-pulse ${f.duration}s ${f.delay}s ease-in-out infinite`,
                filter: "blur(0.5px)",
              }}
            />
          ))}
        </div>

        {/* Light confetti */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.55 }}>
          {confetti.map((c) => (
            <div
              key={`light-confetti-${c.id}`}
              className="absolute"
              style={{
                left: `${c.left}%`,
                top: `${c.top}%`,
                width: c.size,
                height: c.size,
                opacity: c.opacity,
                clipPath: confettiClips[c.shape],
                background: lightConfettiColors[c.color],
                mixBlendMode: "multiply",
                animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
                transform: `rotate(${c.rotation}deg)`,
              }}
            />
          ))}
        </div>

        {/* Light bubbles */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.45 }}>
          {bubbles.map((b) => (
            <div
              key={`light-bubble-${b.id}`}
              className="absolute rounded-full"
              style={{
                left: `${b.left}%`,
                bottom: "-10px",
                width: b.size,
                height: b.size,
                opacity: b.opacity,
                background: "radial-gradient(circle at 30% 30%, rgba(20,80,130,0.45), rgba(14,60,100,0.25))",
                border: "0.5px solid rgba(14,70,110,0.35)",
                animation: `bubble-rise ${b.duration}s ${b.delay}s linear infinite`,
              }}
            />
          ))}
        </div>

        {/* Light particles */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.40 }}>
          {particles.map((p) => (
            <div
              key={`light-particle-${p.id}`}
              className="absolute rounded-full"
              style={{
                left: `${p.left}%`,
                bottom: "-10px",
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                background: `radial-gradient(circle at 30% 30%, hsla(${p.hue + 10}, ${p.saturation - 10}%, 42%, 0.45), hsla(${p.hue + 10}, ${p.saturation - 10}%, 32%, 0.18))`,
                boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue + 10}, ${p.saturation - 10}%, 38%, 0.22)`,
                animation: `particle-rise ${p.duration}s ${p.delay}s linear infinite`,
              }}
            />
          ))}
        </div>

        {/* Gradient depth — light */}
        <div className="absolute inset-0" style={{ opacity: 0.22 }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(20,80,140,0.08) 0%, rgba(30,100,160,0.04) 30%, transparent 60%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(20,70,130,0.06) 80%, rgba(16,60,110,0.12) 100%)" }} />
        </div>

        {/* P3R light zone color grading */}
        <div className="absolute inset-0" style={{ opacity: 0.10 }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,90,140,0.10) 0%, rgba(20,90,140,0.05) 40%, transparent 70%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(16,60,110,0.08) 70%, rgba(12,50,90,0.14) 100%)" }} />
        </div>

        {/* Scan lines — light */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.05,
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(26,120,136,0.06) 2px, rgba(26,120,136,0.06) 4px)",
          }}
        />

        {/* Subtle vignette */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.15,
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(26,80,140,0.10) 70%, rgba(20,60,120,0.18) 100%)",
          }}
        />
      </div>
    </div>
  );
}
