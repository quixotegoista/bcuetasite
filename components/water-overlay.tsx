"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Persona 3 Reload–inspired underwater/Dark Hour ambient system.
 *
 * Key aesthetic differences from generic underwater:
 *  - Deep indigo / midnight blue tones instead of grey-teal
 *  - Bright cyan/turquoise caustic highlights — more vivid, almost neon
 *  - Moonlight god-rays: silvery-white streaks from upper-right
 *  - Subtle scan-line / film grain overlay for that Atlus cinematic feel
 *  - Pulsing "Dark Hour" vignette with a faint blue glow at edges
 *  - Bubbles replaced with floating luminous particles (like P3R's supernatural atmosphere)
 *
 * Depth (0→1) still driven by scroll.
 */
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);
  const [particles] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 16,
      duration: 8 + Math.random() * 12,
      opacity: 0.04 + Math.random() * 0.12,
      // Some particles drift sideways (P3R supernatural feel)
      drift: (Math.random() - 0.5) * 30,
      // Color variation: cyan vs turquoise vs white
      hue: 180 + Math.random() * 40, // 180-220 range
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
  const baseTint     = Math.min(1, depth * 0.75);
  const caustics     = Math.max(0, (depth - 0.12) / 0.50);
  const vignette     = Math.max(0, (depth - 0.35) / 0.50);
  const moonRays     = Math.max(0, (depth - 0.20) / 0.50);
  const deepAbyss    = Math.max(0, (depth - 0.50) / 0.50);
  const particleAlpha = 0.2 + depth * 0.7;
  const scanLines    = Math.max(0, (depth - 0.10) / 0.60);

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* 1. Base indigo tint -- P3R Dark Hour palette */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: 0.05 + baseTint * 0.25,
          background: `linear-gradient(
            170deg,
            rgba(8, 12, 42, 0.4) 0%,
            rgba(4, 8, 32, 0.7) 40%,
            rgba(2, 4, 20, 0.9) 75%,
            rgba(0, 2, 12, 0.95) 100%
          )`,
        }}
      />

      {/* 2. Cyan caustic highlights -- bright, vivid, P3R-style */}
      <div
        className="absolute inset-0 overflow-hidden transition-opacity duration-1000"
        style={{ opacity: caustics * 1.0 }}
      >
        <P3RCausticLayer />
      </div>

      {/* 3. Moonlight rays -- silvery-white from upper-right, very P3R */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: moonRays * 0.18 }}
      >
        <div
          className="absolute -top-20 -right-20 h-[140%] w-[140%]"
          style={{
            background: `
              linear-gradient(215deg, transparent 35%, rgba(140,200,255,0.06) 36%, transparent 38%),
              linear-gradient(220deg, transparent 42%, rgba(100,180,240,0.04) 43%, transparent 44.5%),
              linear-gradient(210deg, transparent 28%, rgba(160,220,255,0.05) 29%, transparent 30.5%),
              linear-gradient(225deg, transparent 50%, rgba(80,160,220,0.03) 51%, transparent 52.5%),
              linear-gradient(218deg, transparent 55%, rgba(120,200,255,0.035) 56%, transparent 57%)
            `,
          }}
        />
        {/* Moonlight glow source */}
        <div
          className="absolute -top-16 -right-16 h-64 w-64 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(140,200,255,0.08) 0%, rgba(80,140,200,0.03) 40%, transparent 70%)`,
            animation: "moon-pulse 8s ease-in-out infinite",
          }}
        />
      </div>

      {/* 4. Dark Hour vignette -- deep blue edge glow */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette,
          background: `radial-gradient(ellipse 58% 48% at 50% 50%, transparent 10%, rgba(4,8,28,0.5) 50%, rgba(2,4,16,0.85) 80%, rgba(0,2,10,0.95) 100%)`,
        }}
      />
      {/* Blue edge glow -- P3R signature */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette * 0.4,
          boxShadow: `inset 0 0 120px 40px rgba(20,60,140,0.15), inset 0 0 240px 80px rgba(10,30,80,0.1)`,
        }}
      />

      {/* 5. Deep abyss */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: deepAbyss * 0.5,
          background: `linear-gradient(to bottom, transparent 0%, rgba(0,4,16,0.6) 50%, rgba(0,2,10,0.9) 100%)`,
        }}
      />

      {/* 6. Scan-lines overlay -- subtle Atlus cinematic texture */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: scanLines * 0.06,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(100,180,255,0.03) 2px,
            rgba(100,180,255,0.03) 4px
          )`,
        }}
      />

      {/* 7. Luminous particles -- floating supernatural motes */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleAlpha }}>
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 70%, 0.3), hsla(${p.hue}, ${p.saturation}%, 50%, 0.08))`,
              boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.15)`,
              animation: `particle-rise ${p.duration * (1 - depth * 0.4)}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

/** P3R-inspired caustics: bright cyan/turquoise blobs with higher contrast */
function P3RCausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 -- bright cyan, fast drift */}
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 180px 120px at 14% 20%, rgba(20,180,220,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 140px 180px at 68% 14%, rgba(40,200,240,0.11) 0%, transparent 70%),
            radial-gradient(ellipse 120px 150px at 38% 62%, rgba(20,160,200,0.13) 0%, transparent 70%),
            radial-gradient(ellipse 190px 100px at 82% 48%, rgba(60,200,240,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 110px 160px at 8% 76%, rgba(30,170,220,0.09) 0%, transparent 70%),
            radial-gradient(ellipse 155px 130px at 52% 36%, rgba(40,190,230,0.12) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 2 -- turquoise, slower */}
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 150px 120px at 28% 18%, rgba(20,200,200,0.11) 0%, transparent 70%),
            radial-gradient(ellipse 110px 170px at 72% 40%, rgba(30,160,210,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 185px 105px at 14% 56%, rgba(40,190,220,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 120px 140px at 58% 72%, rgba(20,180,200,0.11) 0%, transparent 70%),
            radial-gradient(ellipse 140px 100px at 42% 8%, rgba(50,200,230,0.09) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 3 -- slow, large, deep indigo highlights */}
      <div
        className="absolute inset-0 animate-caustic-3"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 220px 140px at 20% 44%, rgba(30,100,200,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 130px 210px at 76% 24%, rgba(40,160,240,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 175px 120px at 50% 74%, rgba(20,140,220,0.07) 0%, transparent 70%)
          `,
        }}
      />
    </div>
  );
}
