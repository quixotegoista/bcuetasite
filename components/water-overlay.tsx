"use client";

import { useEffect, useState } from "react";

/**
 * Persona 3 Reload–inspired underwater/Dark Hour ambient system.
 *
 * Combines classic underwater effects (bubbles, water caustics, pressure)
 * with P3R's signature Dark Hour atmosphere:
 *  - Deep indigo / midnight blue tones
 *  - Bright cyan/turquoise caustic highlights — vivid, almost neon
 *  - Moonlight god-rays: silvery-white streaks from upper-right
 *  - Subtle scan-line overlay for cinematic Atlus feel
 *  - Pulsing "Dark Hour" vignette with blue glow at edges
 *  - Real water bubbles rising + luminous supernatural particles
 *
 * Depth (0→1) driven by scroll.
 */
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);

  // Bubbles -- classic underwater feel
  const [bubbles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 6,
      delay: Math.random() * 14,
      duration: 7 + Math.random() * 10,
      opacity: 0.06 + Math.random() * 0.14,
    }))
  );

  // Luminous particles -- P3R supernatural motes
  const [particles] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 16,
      duration: 8 + Math.random() * 12,
      opacity: 0.05 + Math.random() * 0.14,
      hue: 180 + Math.random() * 40,
      saturation: 60 + Math.random() * 40,
    }))
  );

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setDepth(docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Derived values
  const baseTint      = Math.min(1, depth * 0.80);
  const caustics      = Math.max(0, (depth - 0.08) / 0.45);
  const vignette      = Math.max(0, (depth - 0.30) / 0.45);
  const moonRays      = Math.max(0, (depth - 0.15) / 0.45);
  const deepAbyss     = Math.max(0, (depth - 0.50) / 0.50);
  const bubbleAlpha   = 0.20 + depth * 0.75;
  const particleAlpha = 0.15 + depth * 0.70;
  const scanLines     = Math.max(0, (depth - 0.08) / 0.55);

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* 1. Base indigo tint -- P3R Dark Hour palette */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: 0.06 + baseTint * 0.30,
          background: `linear-gradient(
            170deg,
            rgba(6, 10, 38, 0.45) 0%,
            rgba(3, 6, 28, 0.75) 40%,
            rgba(1, 3, 18, 0.92) 75%,
            rgba(0, 1, 10, 0.97) 100%
          )`,
        }}
      />

      {/* 2. Cyan caustic highlights -- intensified, P3R-style */}
      <div
        className="absolute inset-0 overflow-hidden transition-opacity duration-1000"
        style={{ opacity: caustics * 1.1 }}
      >
        <P3RCausticLayer />
      </div>

      {/* 3. Moonlight rays -- silvery-white from upper-right */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: moonRays * 0.22 }}
      >
        <div
          className="absolute -top-20 -right-20 h-[140%] w-[140%]"
          style={{
            background: `
              linear-gradient(215deg, transparent 35%, rgba(140,200,255,0.07) 36%, transparent 38%),
              linear-gradient(220deg, transparent 42%, rgba(100,180,240,0.05) 43%, transparent 44.5%),
              linear-gradient(210deg, transparent 28%, rgba(160,220,255,0.06) 29%, transparent 30.5%),
              linear-gradient(225deg, transparent 50%, rgba(80,160,220,0.04) 51%, transparent 52.5%),
              linear-gradient(218deg, transparent 55%, rgba(120,200,255,0.04) 56%, transparent 57%)
            `,
          }}
        />
        {/* Moonlight glow source */}
        <div
          className="absolute -top-16 -right-16 h-64 w-64 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(140,200,255,0.10) 0%, rgba(80,140,200,0.04) 40%, transparent 70%)`,
            animation: "moon-pulse 8s ease-in-out infinite",
          }}
        />
      </div>

      {/* 4. Dark Hour vignette -- deep blue edge glow */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette,
          background: `radial-gradient(ellipse 55% 45% at 50% 50%, transparent 8%, rgba(4,8,28,0.55) 48%, rgba(2,4,16,0.88) 78%, rgba(0,2,10,0.96) 100%)`,
        }}
      />
      {/* Blue edge glow -- P3R signature */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette * 0.45,
          boxShadow: `inset 0 0 140px 50px rgba(20,60,140,0.18), inset 0 0 260px 90px rgba(10,30,80,0.12)`,
        }}
      />

      {/* 5. Deep abyss */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: deepAbyss * 0.55,
          background: `linear-gradient(to bottom, transparent 0%, rgba(0,4,16,0.65) 50%, rgba(0,2,10,0.92) 100%)`,
        }}
      />

      {/* 6. Scan-lines overlay -- subtle Atlus cinematic texture */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: scanLines * 0.07,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(100,180,255,0.035) 2px,
            rgba(100,180,255,0.035) 4px
          )`,
        }}
      />

      {/* 7. Water bubbles -- classic underwater, density/speed scales with depth */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleAlpha }}>
        {bubbles.map((b) => (
          <div
            key={`bubble-${b.id}`}
            className="absolute rounded-full"
            style={{
              left: `${b.left}%`,
              bottom: "-10px",
              width: b.size,
              height: b.size,
              opacity: b.opacity,
              background: `radial-gradient(circle at 30% 30%, rgba(100,200,240,0.22), rgba(20,100,160,0.06))`,
              border: "0.5px solid rgba(100,200,240,0.16)",
              animation: `bubble-rise ${b.duration * (1 - depth * 0.45)}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* 8. Luminous particles -- P3R supernatural floating motes */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleAlpha }}>
        {particles.map((p) => (
          <div
            key={`particle-${p.id}`}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 70%, 0.35), hsla(${p.hue}, ${p.saturation}%, 50%, 0.10))`,
              boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.18)`,
              animation: `particle-rise ${p.duration * (1 - depth * 0.4)}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

/** P3R-inspired caustics: intensified bright cyan/turquoise blobs */
function P3RCausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 -- bright cyan, fast drift */}
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 200px 140px at 14% 20%, rgba(20,180,220,0.17) 0%, transparent 70%),
            radial-gradient(ellipse 160px 200px at 68% 14%, rgba(40,200,240,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 140px 170px at 38% 62%, rgba(20,160,200,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 210px 120px at 82% 48%, rgba(60,200,240,0.13) 0%, transparent 70%),
            radial-gradient(ellipse 130px 180px at 8% 76%, rgba(30,170,220,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 175px 150px at 52% 36%, rgba(40,190,230,0.15) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 2 -- turquoise, slower */}
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 170px 140px at 28% 18%, rgba(20,200,200,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 130px 190px at 72% 40%, rgba(30,160,210,0.13) 0%, transparent 70%),
            radial-gradient(ellipse 205px 125px at 14% 56%, rgba(40,190,220,0.11) 0%, transparent 70%),
            radial-gradient(ellipse 140px 160px at 58% 72%, rgba(20,180,200,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 160px 120px at 42% 8%, rgba(50,200,230,0.12) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 3 -- slow, large, deep water highlights */}
      <div
        className="absolute inset-0 animate-caustic-3"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 240px 160px at 20% 44%, rgba(30,100,200,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 150px 230px at 76% 24%, rgba(40,160,240,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 195px 140px at 50% 74%, rgba(20,140,220,0.09) 0%, transparent 70%)
          `,
        }}
      />
    </div>
  );
}
