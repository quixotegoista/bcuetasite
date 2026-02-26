"use client";

import { useEffect, useState } from "react";

/**
 * Persona 3 Reload–faithful underwater ambient system.
 *
 * P3R key visual language:
 *  1. Deep blue → teal → cyan color gradient (never grey)
 *  2. Vivid animated caustic blobs (intersecting, high saturation)
 *  3. Sinusoidal wave shimmer (horizontal & vertical)
 *  4. Floating geometric confetti (triangles, diamonds, pentagons) with additive blend
 *  5. Concentric ripple rings expanding outward
 *  6. Bubbles rising + luminous particles
 *  7. Scan-line overlay + deep vignette
 *  8. Color grading: teal midtones, indigo shadows, cyan highlights
 *
 * All layers always visible with a baseline opacity from the start,
 * intensifying smoothly with scroll depth. No pop-ins.
 */
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);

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

  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 16,
      duration: 8 + Math.random() * 12,
      opacity: 0.05 + Math.random() * 0.14,
      hue: 175 + Math.random() * 50,
      saturation: 55 + Math.random() * 45,
    }))
  );

  const [confetti] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 5 + Math.random() * 20,
      rotation: Math.random() * 360,
      duration: 10 + Math.random() * 22,
      delay: Math.random() * 12,
      opacity: 0.025 + Math.random() * 0.07,
      shape: Math.floor(Math.random() * 4),
      // P3R uses teal, cyan, indigo tints on confetti
      color: Math.floor(Math.random() * 3),
    }))
  );

  const [ripples] = useState(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: 15 + Math.random() * 70,
      top: 15 + Math.random() * 70,
      delay: i * 3.5,
      duration: 8 + Math.random() * 6,
      maxSize: 200 + Math.random() * 300,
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

  const t = depth;
  const ramp = (base: number, range: number) => base + t * range;

  const baseTint       = ramp(0.12, 0.30);
  const causticsOp     = ramp(0.28, 0.82);
  const distortionOp   = ramp(0.05, 0.12);
  const gradientOp     = ramp(0.14, 0.38);
  const vignetteOp     = ramp(0.10, 0.72);
  const edgeGlowOp     = ramp(0.08, 0.42);
  const abyssOp        = ramp(0.0, 0.55);
  const scanLineOp     = ramp(0.03, 0.06);
  const confettiOp     = ramp(0.18, 0.50);
  const bubbleOp       = ramp(0.28, 0.65);
  const particleOp     = ramp(0.20, 0.62);
  const rippleOp       = ramp(0.06, 0.25);
  const colorGradingOp = ramp(0.08, 0.22);

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",                             // triangle
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",                     // diamond
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",           // pentagon
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",   // hexagon
  ];

  const confettiColors = [
    "rgba(26,120,136,0.45)",   // teal
    "rgba(56,200,232,0.35)",   // cyan
    "rgba(26,40,96,0.55)",     // indigo
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* 1. Base P3R color grading — deep blue-indigo */}
      <div
        className="absolute inset-0"
        style={{
          opacity: baseTint,
          background: `linear-gradient(
            170deg,
            rgba(6, 16, 48, 0.50) 0%,
            rgba(3, 10, 40, 0.75) 30%,
            rgba(1, 6, 28, 0.90) 65%,
            rgba(0, 2, 16, 0.97) 100%
          )`,
        }}
      />

      {/* 2. P3R teal/indigo color grading overlay */}
      <div className="absolute inset-0" style={{ opacity: colorGradingOp }}>
        {/* Teal midtones */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(26,120,136,0.12) 0%, rgba(26,120,136,0.06) 40%, transparent 70%)",
          }}
        />
        {/* Indigo shadows */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, transparent 40%, rgba(26,40,96,0.10) 70%, rgba(6,16,40,0.18) 100%)",
          }}
        />
        {/* Subtle crimson accent at edges (P3R Dark Hour hint) */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(136,40,56,0.04) 80%, rgba(136,40,56,0.08) 100%)",
          }}
        />
      </div>

      {/* 3. Sinusoidal wave distortion */}
      <div className="absolute inset-0" style={{ opacity: distortionOp }}>
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion 5s ease-in-out infinite",
            background: `repeating-linear-gradient(
              0deg, transparent, transparent 35px,
              rgba(56,200,232,0.022) 35px, rgba(56,200,232,0.022) 37px
            )`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion-2 7s ease-in-out infinite",
            background: `repeating-linear-gradient(
              90deg, transparent, transparent 50px,
              rgba(26,120,136,0.018) 50px, rgba(26,120,136,0.018) 52px
            )`,
          }}
        />
      </div>

      {/* 4. P3R Caustic layers — vivid cyan/teal */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: causticsOp }}>
        <P3RCausticLayer />
      </div>

      {/* 5. Gradient overlays — cyan top, deep bottom */}
      <div className="absolute inset-0" style={{ opacity: gradientOp }}>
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

      {/* 6. Concentric ripple rings — P3R signature */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: rippleOp }}>
        {ripples.map((r) => (
          <div
            key={`ripple-${r.id}`}
            className="absolute rounded-full"
            style={{
              left: `${r.left}%`,
              top: `${r.top}%`,
              width: 0,
              height: 0,
              border: "1px solid rgba(56,200,232,0.12)",
              animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* 7. Vignette */}
      <div
        className="absolute inset-0"
        style={{
          opacity: vignetteOp,
          background: "radial-gradient(ellipse 55% 44% at 50% 50%, transparent 6%, rgba(6,16,40,0.52) 46%, rgba(2,6,22,0.86) 76%, rgba(0,2,12,0.97) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: edgeGlowOp,
          boxShadow: "inset 0 0 150px 55px rgba(20,60,140,0.20), inset 0 0 280px 100px rgba(10,30,80,0.14)",
        }}
      />

      {/* 8. Deep abyss */}
      <div
        className="absolute inset-0"
        style={{
          opacity: abyssOp,
          background: "linear-gradient(to bottom, transparent 0%, rgba(0,4,18,0.65) 50%, rgba(0,2,12,0.92) 100%)",
        }}
      />

      {/* 9. Scan-lines */}
      <div
        className="absolute inset-0"
        style={{
          opacity: scanLineOp,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px
          )`,
        }}
      />

      {/* 10. Confetti polygons — P3R geometric shapes */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: confettiOp }}>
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
              mixBlendMode: "screen",
              animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* 11. Water bubbles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleOp }}>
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
              background: "radial-gradient(circle at 30% 30%, rgba(56,200,232,0.28), rgba(26,120,136,0.10))",
              border: "0.5px solid rgba(56,200,232,0.22)",
              animation: `bubble-rise ${b.duration * (1 - depth * 0.45)}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* 12. Luminous particles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleOp }}>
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
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 72%, 0.40), hsla(${p.hue}, ${p.saturation}%, 48%, 0.14))`,
              boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.22)`,
              animation: `particle-rise ${p.duration * (1 - depth * 0.4)}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

/** P3R caustic layer — 4 intersecting drift layers with teal/cyan/indigo tints */
function P3RCausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 — bright cyan, fast */}
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.20) 0%, transparent 70%),
            radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,210,255,0.17) 0%, transparent 70%),
            radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.19) 0%, transparent 70%),
            radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,220,255,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 155px 210px at 6% 74%, rgba(56,200,232,0.15) 0%, transparent 70%),
            radial-gradient(ellipse 200px 170px at 50% 34%, rgba(38,200,240,0.18) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 2 — teal, slower */}
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.18) 0%, transparent 70%),
            radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 165px 185px at 56% 70%, rgba(26,140,160,0.17) 0%, transparent 70%),
            radial-gradient(ellipse 185px 140px at 40% 6%, rgba(26,120,136,0.15) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 3 — indigo, slow + large */}
      <div
        className="absolute inset-0 animate-caustic-3"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,40,96,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 175px 260px at 74% 22%, rgba(26,60,120,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 220px 160px at 48% 72%, rgba(26,40,96,0.13) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 4 — P3R bright flicker intersection */}
      <div
        className="absolute inset-0"
        style={{
          animation: "caustic-flicker 2.8s steps(5) infinite",
          backgroundImage: `
            radial-gradient(ellipse 110px 90px at 22% 30%, rgba(56,200,232,0.14) 0%, transparent 60%),
            radial-gradient(ellipse 90px 110px at 60% 55%, rgba(56,200,232,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 100px 80px at 78% 20%, rgba(38,210,255,0.13) 0%, transparent 60%),
            radial-gradient(ellipse 80px 100px at 35% 75%, rgba(56,200,232,0.11) 0%, transparent 60%),
            radial-gradient(ellipse 120px 90px at 50% 10%, rgba(38,220,255,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 95px 75px at 85% 68%, rgba(26,120,136,0.10) 0%, transparent 60%)
          `,
        }}
      />
    </div>
  );
}
