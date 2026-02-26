"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/**
 * Persona 3 Reload–faithful underwater ambient system.
 *
 * Recreates the key layers of P3R's menu background:
 *  1. Base blue tint with color grading (luminance → blue gradient)
 *  2. Sinusoidal distortion effect (simulated via CSS transforms)
 *  3. Multi-layer caustic patterns (intersecting noise patterns, stepping)
 *  4. Gradient overlays: light-cyan top → transparent, transparent → dark-blue bottom
 *  5. Floating confetti polygons (additive blend, random rotation)
 *  6. Water bubbles (classic, with border highlights)
 *  7. Luminous particles (P3R supernatural motes)
 *  8. Moonlight glow source
 *  9. Scan-line overlay for cinematic Atlus feel
 *  10. Deep-pressure vignette with blue edge glow
 *
 * Depth (0→1) driven by scroll — all layers intensify as you go deeper.
 */
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);

  // Water bubbles
  const [bubbles] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 7,
      delay: Math.random() * 14,
      duration: 7 + Math.random() * 10,
      opacity: 0.07 + Math.random() * 0.16,
    }))
  );

  // P3R supernatural luminous particles
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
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

  // P3R confetti polygons (additive blend floating shapes)
  const [confetti] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 6 + Math.random() * 18,
      rotation: Math.random() * 360,
      duration: 12 + Math.random() * 20,
      delay: Math.random() * 10,
      opacity: 0.03 + Math.random() * 0.06,
      // Triangle, diamond, or pentagon
      shape: Math.floor(Math.random() * 3),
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

  // Derived values — tuned to feel more like P3R
  const baseTint      = Math.min(1, depth * 0.85);
  const caustics      = Math.max(0, (depth - 0.06) / 0.40);
  const vignette      = Math.max(0, (depth - 0.25) / 0.45);
  const moonRays      = Math.max(0, (depth - 0.12) / 0.40);
  const deepAbyss     = Math.max(0, (depth - 0.50) / 0.50);
  const bubbleAlpha   = 0.25 + depth * 0.70;
  const particleAlpha = 0.15 + depth * 0.70;
  const scanLines     = Math.max(0, (depth - 0.06) / 0.50);
  const confettiAlpha = 0.10 + depth * 0.50;
  const distortion    = Math.max(0, (depth - 0.05) / 0.50);
  const gradients     = Math.max(0, (depth - 0.10) / 0.50);

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",           // triangle
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",   // diamond
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)", // pentagon
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* 1. Base blue color grading — P3R deep blue tint */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: 0.07 + baseTint * 0.32,
          background: `linear-gradient(
            170deg,
            rgba(4, 12, 48, 0.50) 0%,
            rgba(2, 8, 36, 0.78) 35%,
            rgba(1, 4, 22, 0.93) 70%,
            rgba(0, 2, 14, 0.98) 100%
          )`,
        }}
      />

      {/* 2. Sinusoidal distortion layer — simulated wave effect */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: distortion * 0.12 }}
      >
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion 6s ease-in-out infinite",
            background: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 40px,
                rgba(40,160,220,0.015) 40px,
                rgba(40,160,220,0.015) 42px
              )
            `,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion-2 8s ease-in-out infinite",
            background: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 60px,
                rgba(20,140,200,0.012) 60px,
                rgba(20,140,200,0.012) 62px
              )
            `,
          }}
        />
      </div>

      {/* 3. P3R Caustic layers — intersecting patterns, more vivid */}
      <div
        className="absolute inset-0 overflow-hidden transition-opacity duration-1000"
        style={{ opacity: caustics * 1.2 }}
      >
        <P3RCausticLayer />
      </div>

      {/* 4. Gradient overlays — P3R signature: light-cyan top, dark-blue bottom */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: gradients * 0.40 }}
      >
        {/* Light cyan → transparent (top) */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(60,180,240,0.08) 0%, rgba(40,160,220,0.04) 25%, transparent 50%)",
          }}
        />
        {/* Transparent → dark blue (bottom) */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 50%, rgba(2,10,40,0.15) 75%, rgba(0,4,20,0.30) 100%)",
          }}
        />
      </div>

      {/* 5. Moonlight rays + glow source */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: moonRays * 0.25 }}
      >
        <div
          className="absolute -top-20 -right-20 h-[140%] w-[140%]"
          style={{
            background: `
              linear-gradient(215deg, transparent 34%, rgba(140,210,255,0.08) 35%, transparent 37%),
              linear-gradient(220deg, transparent 41%, rgba(100,190,240,0.06) 42%, transparent 43.5%),
              linear-gradient(210deg, transparent 27%, rgba(160,220,255,0.07) 28%, transparent 29.5%),
              linear-gradient(225deg, transparent 49%, rgba(80,170,230,0.05) 50%, transparent 51.5%),
              linear-gradient(218deg, transparent 54%, rgba(120,200,255,0.045) 55%, transparent 56.5%)
            `,
          }}
        />
        <div
          className="absolute -top-16 -right-16 h-72 w-72 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(140,210,255,0.12) 0%, rgba(80,150,210,0.05) 40%, transparent 70%)",
            animation: "moon-pulse 8s ease-in-out infinite",
          }}
        />
      </div>

      {/* 6. Vignette — deep blue edge glow (P3R signature) */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette,
          background: "radial-gradient(ellipse 54% 44% at 50% 50%, transparent 6%, rgba(4,10,32,0.58) 46%, rgba(2,5,18,0.90) 76%, rgba(0,2,10,0.97) 100%)",
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette * 0.50,
          boxShadow: "inset 0 0 150px 55px rgba(20,70,150,0.20), inset 0 0 280px 100px rgba(10,35,90,0.14)",
        }}
      />

      {/* 7. Deep abyss */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: deepAbyss * 0.55,
          background: "linear-gradient(to bottom, transparent 0%, rgba(0,4,18,0.65) 50%, rgba(0,2,12,0.92) 100%)",
        }}
      />

      {/* 8. Scan-lines — Atlus cinematic texture */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: scanLines * 0.08,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(100,190,255,0.04) 2px,
            rgba(100,190,255,0.04) 4px
          )`,
        }}
      />

      {/* 9. Confetti polygons — P3R additive-blend floating shapes */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: confettiAlpha }}>
        {confetti.map((c) => (
          <div
            key={`confetti-${c.id}`}
            className="absolute"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
              width: c.size,
              height: c.size,
              opacity: c.opacity,
              clipPath: confettiClips[c.shape],
              background: "rgba(100,200,255,0.35)",
              mixBlendMode: "screen",
              animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* 10. Water bubbles — classic underwater, with P3R cyan tint */}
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
              background: "radial-gradient(circle at 30% 30%, rgba(100,210,250,0.26), rgba(20,110,170,0.08))",
              border: "0.5px solid rgba(100,210,250,0.20)",
              animation: `bubble-rise ${b.duration * (1 - depth * 0.45)}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* 11. Luminous particles — P3R supernatural motes */}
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
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 72%, 0.38), hsla(${p.hue}, ${p.saturation}%, 50%, 0.12))`,
              boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 62%, 0.20)`,
              animation: `particle-rise ${p.duration * (1 - depth * 0.4)}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

/**
 * P3R-faithful caustic layer.
 * Uses 4 layers instead of 3 — adds a "bright flicker" layer that simulates
 * the stepped-time caustic look from the original (intersection of noise patterns).
 */
function P3RCausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 — bright cyan blobs, fast drift */}
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 220px 150px at 12% 18%, rgba(20,190,230,0.19) 0%, transparent 70%),
            radial-gradient(ellipse 180px 220px at 66% 12%, rgba(40,210,250,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 160px 190px at 36% 60%, rgba(20,170,210,0.18) 0%, transparent 70%),
            radial-gradient(ellipse 230px 130px at 80% 46%, rgba(60,210,250,0.15) 0%, transparent 70%),
            radial-gradient(ellipse 150px 200px at 6% 74%, rgba(30,180,230,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 195px 165px at 50% 34%, rgba(40,200,240,0.17) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 2 — turquoise, slower */}
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 190px 155px at 26% 16%, rgba(20,210,210,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 150px 210px at 70% 38%, rgba(30,170,220,0.15) 0%, transparent 70%),
            radial-gradient(ellipse 225px 140px at 12% 54%, rgba(40,200,230,0.13) 0%, transparent 70%),
            radial-gradient(ellipse 160px 180px at 56% 70%, rgba(20,190,210,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 180px 135px at 40% 6%, rgba(50,210,240,0.14) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 3 — slow, large, deep water highlights */}
      <div
        className="absolute inset-0 animate-caustic-3"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 260px 175px at 18% 42%, rgba(30,110,210,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 170px 250px at 74% 22%, rgba(40,170,250,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 215px 155px at 48% 72%, rgba(20,150,230,0.11) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 4 — P3R "bright flicker" intersection pattern */}
      <div
        className="absolute inset-0"
        style={{
          animation: "caustic-flicker 3s steps(4) infinite",
          backgroundImage: `
            radial-gradient(ellipse 100px 80px at 22% 30%, rgba(80,220,255,0.10) 0%, transparent 60%),
            radial-gradient(ellipse 80px 100px at 60% 55%, rgba(80,220,255,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 90px 70px at 78% 20%, rgba(80,220,255,0.09) 0%, transparent 60%),
            radial-gradient(ellipse 70px 90px at 35% 75%, rgba(80,220,255,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 110px 80px at 50% 10%, rgba(80,220,255,0.08) 0%, transparent 60%)
          `,
        }}
      />
    </div>
  );
}
