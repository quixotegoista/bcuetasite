"use client";

import { useState } from "react";

/**
 * Contained water overlay that works within a positioned section (not fixed to viewport).
 * Accepts variant="dark" (P3R deep blue) or variant="light" (soft blue-white).
 */

interface Props {
  variant: "dark" | "light";
}

export function WaterOverlaySection({ variant }: Props) {
  const isDark = variant === "dark";

  const [bubbles] = useState(() =>
    Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 6,
      delay: Math.random() * 14,
      duration: 7 + Math.random() * 10,
      opacity: isDark ? 0.07 + Math.random() * 0.16 : 0.12 + Math.random() * 0.22,
    }))
  );

  const [particles] = useState(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 16,
      duration: 8 + Math.random() * 12,
      opacity: isDark ? 0.05 + Math.random() * 0.14 : 0.10 + Math.random() * 0.18,
      hue: isDark ? 175 + Math.random() * 50 : 200 + Math.random() * 30,
      saturation: isDark ? 55 + Math.random() * 45 : 70 + Math.random() * 25,
    }))
  );

  const [confetti] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 5 + Math.random() * 20,
      rotation: Math.random() * 360,
      duration: 10 + Math.random() * 22,
      delay: Math.random() * 12,
      opacity: isDark ? 0.025 + Math.random() * 0.07 : 0.06 + Math.random() * 0.12,
      shape: Math.floor(Math.random() * 4),
      color: Math.floor(Math.random() * 3),
    }))
  );

  const [ripples] = useState(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      left: 15 + Math.random() * 70,
      top: 15 + Math.random() * 70,
      delay: i * 3.5,
      duration: 8 + Math.random() * 6,
    }))
  );

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
  ];

  const confettiColorsDark = [
    "rgba(26,120,136,0.45)",
    "rgba(56,200,232,0.35)",
    "rgba(26,40,96,0.55)",
  ];

  const confettiColorsLight = [
    "rgba(14,80,110,0.45)",
    "rgba(20,120,150,0.40)",
    "rgba(16,60,130,0.42)",
  ];

  const confettiColors = isDark ? confettiColorsDark : confettiColorsLight;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">

      {/* Caustics */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: isDark ? 0.45 : 0.55 }}>
        {/* Layer 1 */}
        <div
          className="absolute inset-0 animate-caustic-1"
          style={{
            backgroundImage: isDark
              ? `radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.20) 0%, transparent 70%),
                 radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,210,255,0.17) 0%, transparent 70%),
                 radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.19) 0%, transparent 70%),
                 radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,220,255,0.16) 0%, transparent 70%)`
              : `radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.22) 0%, transparent 70%),
                 radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,180,220,0.18) 0%, transparent 70%),
                 radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.20) 0%, transparent 70%),
                 radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,190,230,0.17) 0%, transparent 70%)`,
          }}
        />
        {/* Layer 2 */}
        <div
          className="absolute inset-0 animate-caustic-2"
          style={{
            backgroundImage: isDark
              ? `radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.18) 0%, transparent 70%),
                 radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.16) 0%, transparent 70%),
                 radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.14) 0%, transparent 70%)`
              : `radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.20) 0%, transparent 70%),
                 radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.18) 0%, transparent 70%),
                 radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.16) 0%, transparent 70%)`,
          }}
        />
        {/* Layer 3 */}
        <div
          className="absolute inset-0 animate-caustic-3"
          style={{
            backgroundImage: isDark
              ? `radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,40,96,0.14) 0%, transparent 70%),
                 radial-gradient(ellipse 175px 260px at 74% 22%, rgba(26,60,120,0.12) 0%, transparent 70%)`
              : `radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,80,160,0.10) 0%, transparent 70%),
                 radial-gradient(ellipse 175px 260px at 74% 22%, rgba(30,90,180,0.08) 0%, transparent 70%)`,
          }}
        />
        {/* Flicker layer (dark only) */}
        {isDark && (
          <div
            className="absolute inset-0"
            style={{
              animation: "caustic-flicker 2.8s steps(5) infinite",
              backgroundImage: `
                radial-gradient(ellipse 110px 90px at 22% 30%, rgba(56,200,232,0.14) 0%, transparent 60%),
                radial-gradient(ellipse 90px 110px at 60% 55%, rgba(56,200,232,0.12) 0%, transparent 60%),
                radial-gradient(ellipse 100px 80px at 78% 20%, rgba(38,210,255,0.13) 0%, transparent 60%)
              `,
            }}
          />
        )}
      </div>

      {/* Wave distortion (dark only) */}
      {isDark && (
        <div className="absolute inset-0" style={{ opacity: 0.08 }}>
          <div
            className="absolute inset-0"
            style={{
              animation: "p3r-wave-distortion 5s ease-in-out infinite",
              background: `repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(56,200,232,0.022) 35px, rgba(56,200,232,0.022) 37px)`,
            }}
          />
        </div>
      )}

      {/* Ripple rings */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: isDark ? 0.12 : 0.40 }}>
        {ripples.map((r) => (
          <div
            key={`ripple-${r.id}`}
            className="absolute rounded-full"
            style={{
              left: `${r.left}%`,
              top: `${r.top}%`,
              width: 0,
              height: 0,
              border: isDark
                ? "1px solid rgba(56,200,232,0.12)"
                : "1px solid rgba(26,120,136,0.28)",
              animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.35 : 0.12,
          background: isDark
            ? "radial-gradient(ellipse 55% 44% at 50% 50%, transparent 6%, rgba(6,16,40,0.52) 46%, rgba(2,6,22,0.86) 76%, rgba(0,2,12,0.97) 100%)"
            : "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(26,80,140,0.08) 70%, rgba(20,60,120,0.14) 100%)",
        }}
      />

      {/* Gradient depth overlay */}
      <div className="absolute inset-0" style={{ opacity: isDark ? 0.22 : 0 }}>
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(56,200,232,0.10) 0%, rgba(26,120,136,0.05) 20%, transparent 45%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 50%, rgba(6,16,40,0.18) 75%, rgba(2,4,20,0.35) 100%)",
          }}
        />
      </div>

      {/* Scan lines */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.04 : 0.04,
          backgroundImage: isDark
            ? `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px)`
            : `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(26,120,136,0.06) 2px, rgba(26,120,136,0.06) 4px)`,
        }}
      />

      {/* Confetti polygons */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: isDark ? 0.32 : 0.72 }}>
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
              background: confettiColors[c.color],
              mixBlendMode: isDark ? "screen" : "multiply",
              animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Bubbles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: isDark ? 0.45 : 0.65 }}>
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
              background: isDark
                ? "radial-gradient(circle at 30% 30%, rgba(56,200,232,0.28), rgba(26,120,136,0.10))"
                : "radial-gradient(circle at 30% 30%, rgba(20,100,140,0.65), rgba(14,70,100,0.35))",
              border: isDark
                ? "0.5px solid rgba(56,200,232,0.22)"
                : "0.5px solid rgba(14,80,120,0.50)",
              animation: `bubble-rise ${b.duration}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: isDark ? 0.35 : 0.55 }}>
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
              background: isDark
                ? `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 72%, 0.40), hsla(${p.hue}, ${p.saturation}%, 48%, 0.14))`
                : `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 55%, 0.55), hsla(${p.hue}, ${p.saturation}%, 40%, 0.20))`,
              boxShadow: isDark
                ? `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.22)`
                : `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 50%, 0.30)`,
              animation: `particle-rise ${p.duration}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Base tint (dark only) */}
      {isDark && (
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.18,
            background: `linear-gradient(170deg, rgba(6,16,48,0.50) 0%, rgba(3,10,40,0.75) 30%, rgba(1,6,28,0.90) 65%, rgba(0,2,16,0.97) 100%)`,
          }}
        />
      )}
    </div>
  );
}
