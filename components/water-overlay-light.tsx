"use client";

import { useEffect, useState } from "react";

/**
 * Light version of the WaterOverlay — light blue background, blue bubbles/shapes.
 * Used on Sneak Peeks page. Uses deterministic seeded random to avoid hydration errors.
 */

// Deterministic seeded random
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rngB = seededRandom(8001);
const BUBBLES = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: rngB() * 100,
  size: 2 + rngB() * 7,
  delay: rngB() * 14,
  duration: 7 + rngB() * 10,
  opacity: 0.12 + rngB() * 0.22,
}));

const rngP = seededRandom(8002);
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: rngP() * 100,
  size: 1 + rngP() * 3,
  delay: rngP() * 16,
  duration: 8 + rngP() * 12,
  opacity: 0.10 + rngP() * 0.18,
  hue: 200 + rngP() * 30,
  saturation: 70 + rngP() * 25,
}));

const rngC = seededRandom(8003);
const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: rngC() * 100,
  top: rngC() * 100,
  size: 5 + rngC() * 20,
  rotation: rngC() * 360,
  duration: 10 + rngC() * 22,
  delay: rngC() * 12,
  opacity: 0.06 + rngC() * 0.12,
  shape: Math.floor(rngC() * 4),
  color: Math.floor(rngC() * 3),
}));

const rngR = seededRandom(8004);
const RIPPLES = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  left: 15 + rngR() * 70,
  top: 15 + rngR() * 70,
  delay: i * 3.5,
  duration: 8 + rngR() * 6,
}));

const CONFETTI_CLIPS = [
  "polygon(50% 0%, 0% 100%, 100% 100%)",
  "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
  "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
];

const CONFETTI_COLORS = [
  "rgba(14,80,110,0.45)",
  "rgba(20,120,150,0.40)",
  "rgba(16,60,130,0.42)",
];

export function WaterOverlayLight() {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const docH = document.documentElement.scrollHeight - window.innerHeight;
          setDepth(docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0);
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = depth;
  const ramp = (base: number, range: number) => base + t * range;

  const causticsOp   = ramp(0.55, 0.35);
  const confettiOp   = ramp(0.72, 0.25);
  const bubbleOp     = ramp(0.65, 0.30);
  const particleOp   = ramp(0.55, 0.30);
  const rippleOp     = ramp(0.40, 0.30);
  const scanLineOp   = ramp(0.04, 0.05);
  const vignetteOp   = ramp(0.12, 0.20);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">

      {/* Background base */}
      <div className="absolute inset-0" style={{ background: "#9ab8cc" }} />

      {/* Soft depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            170deg,
            rgba(130,170,196,1) 0%,
            rgba(118,160,188,1) 35%,
            rgba(106,150,180,1) 70%,
            rgba(94,140,172,1) 100%
          )`,
        }}
      />

      {/* Caustics */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: causticsOp }}>
        <div
          className="absolute inset-0 animate-caustic-1"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.22) 0%, transparent 70%),
              radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,180,220,0.18) 0%, transparent 70%),
              radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.20) 0%, transparent 70%),
              radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,190,230,0.17) 0%, transparent 70%),
              radial-gradient(ellipse 155px 210px at 6% 74%, rgba(56,200,232,0.16) 0%, transparent 70%)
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
              radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,80,160,0.10) 0%, transparent 70%),
              radial-gradient(ellipse 175px 260px at 74% 22%, rgba(30,90,180,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 220px 160px at 48% 72%, rgba(26,80,160,0.09) 0%, transparent 70%)
            `,
          }}
        />
      </div>

      {/* Ripple rings */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: rippleOp }}>
        {RIPPLES.map((r) => (
          <div
            key={`ripple-${r.id}`}
            className="absolute rounded-full"
            style={{
              left: `${r.left}%`,
              top: `${r.top}%`,
              width: 0,
              height: 0,
              border: "1px solid rgba(26,120,136,0.28)",
              animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* Confetti */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: confettiOp }}>
        {CONFETTI.map((c) => (
          <div
            key={`confetti-${c.id}`}
            className="absolute water-confetti-float"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
              width: c.size,
              height: c.size,
              opacity: c.opacity,
              clipPath: CONFETTI_CLIPS[c.shape],
              background: CONFETTI_COLORS[c.color],
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Bubbles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleOp }}>
        {BUBBLES.map((b) => (
          <div
            key={`bubble-${b.id}`}
            className="absolute rounded-full water-bubble-rise"
            style={{
              left: `${b.left}%`,
              bottom: "-10px",
              width: b.size,
              height: b.size,
              opacity: b.opacity,
              background:
                "radial-gradient(circle at 30% 30%, rgba(20,100,140,0.65), rgba(14,70,100,0.35))",
              border: "0.5px solid rgba(14,80,120,0.50)",
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleOp }}>
        {PARTICLES.map((p) => (
          <div
            key={`particle-${p.id}`}
            className="absolute rounded-full water-particle-rise"
            style={{
              left: `${p.left}%`,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 55%, 0.55), hsla(${p.hue}, ${p.saturation}%, 40%, 0.20))`,
              boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 50%, 0.30)`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Scan lines */}
      <div
        className="absolute inset-0"
        style={{
          opacity: scanLineOp,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(26,120,136,0.06) 2px, rgba(26,120,136,0.06) 4px
          )`,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          opacity: vignetteOp,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(26,80,140,0.08) 70%, rgba(20,60,120,0.14) 100%)",
        }}
      />
    </div>
  );
}
