"use client";

import { useEffect, useState } from "react";

/**
 * Persona 3 Reload–faithful underwater ambient system.
 *
 * Key P3R layers:
 *  1. Blue color grading (deep indigo base)
 *  2. Sinusoidal distortion (wave shimmer via CSS transforms)
 *  3. Multi-layer caustics (intersecting cyan blobs with stepped flicker)
 *  4. Gradient overlays: light-cyan top → dark-blue bottom
 *  5. Floating confetti polygons (additive blend screen)
 *  6. Water bubbles + luminous particles
 *  7. Scan-line + vignette
 *
 * All layers visible at a consistent baseline from the start,
 * intensifying gradually with scroll — no sudden pop-ins.
 * No moon/glow source per user request.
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

  // --- Derived values ---
  // P3R style: everything has a visible baseline from the start,
  // then smoothly intensifies. No sudden thresholds.
  const t = depth; // 0→1

  // Smooth ramp helper: starts at `base`, reaches `base + range` at depth=1
  const ramp = (base: number, range: number) => base + t * range;

  const baseTintOpacity   = ramp(0.10, 0.30);   // always a slight blue tint
  const causticsOpacity   = ramp(0.25, 0.85);    // caustics visible from start
  const distortionOpacity = ramp(0.04, 0.10);    // subtle wave always present
  const gradientOpacity   = ramp(0.12, 0.35);    // P3R top-cyan/bottom-dark always on
  const vignetteOpacity   = ramp(0.08, 0.70);    // light vignette from start
  const edgeGlowOpacity   = ramp(0.06, 0.40);    // edge glow always subtle
  const abyssOpacity      = ramp(0.0, 0.50);     // only deepens at bottom
  const scanLineOpacity   = ramp(0.03, 0.06);    // scan lines always faintly present
  const confettiOpacity   = ramp(0.15, 0.45);    // confetti always floating
  const bubbleOpacity     = ramp(0.25, 0.65);    // bubbles always rising
  const particleOpacity   = ramp(0.18, 0.60);    // particles always glowing

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* 1. Base blue color grading */}
      <div
        className="absolute inset-0"
        style={{
          opacity: baseTintOpacity,
          background: `linear-gradient(
            170deg,
            rgba(4, 12, 48, 0.50) 0%,
            rgba(2, 8, 36, 0.78) 35%,
            rgba(1, 4, 22, 0.93) 70%,
            rgba(0, 2, 14, 0.98) 100%
          )`,
        }}
      />

      {/* 2. Sinusoidal wave distortion */}
      <div
        className="absolute inset-0"
        style={{ opacity: distortionOpacity }}
      >
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion 6s ease-in-out infinite",
            background: `repeating-linear-gradient(
              0deg, transparent, transparent 40px,
              rgba(40,160,220,0.018) 40px, rgba(40,160,220,0.018) 42px
            )`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            animation: "p3r-wave-distortion-2 8s ease-in-out infinite",
            background: `repeating-linear-gradient(
              90deg, transparent, transparent 60px,
              rgba(20,140,200,0.014) 60px, rgba(20,140,200,0.014) 62px
            )`,
          }}
        />
      </div>

      {/* 3. P3R Caustic layers */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ opacity: causticsOpacity }}
      >
        <P3RCausticLayer />
      </div>

      {/* 4. Gradient overlays — P3R: light-cyan top, dark-blue bottom */}
      <div
        className="absolute inset-0"
        style={{ opacity: gradientOpacity }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(60,180,240,0.08) 0%, rgba(40,160,220,0.04) 25%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 50%, rgba(2,10,40,0.15) 75%, rgba(0,4,20,0.30) 100%)",
          }}
        />
      </div>

      {/* 5. Vignette — deep blue edge */}
      <div
        className="absolute inset-0"
        style={{
          opacity: vignetteOpacity,
          background: "radial-gradient(ellipse 56% 46% at 50% 50%, transparent 8%, rgba(4,10,32,0.50) 48%, rgba(2,5,18,0.85) 78%, rgba(0,2,10,0.96) 100%)",
        }}
      />
      {/* Blue edge glow */}
      <div
        className="absolute inset-0"
        style={{
          opacity: edgeGlowOpacity,
          boxShadow: "inset 0 0 140px 50px rgba(20,70,150,0.18), inset 0 0 260px 90px rgba(10,35,90,0.12)",
        }}
      />

      {/* 6. Deep abyss (only at bottom of page) */}
      <div
        className="absolute inset-0"
        style={{
          opacity: abyssOpacity,
          background: "linear-gradient(to bottom, transparent 0%, rgba(0,4,18,0.60) 50%, rgba(0,2,12,0.90) 100%)",
        }}
      />

      {/* 7. Scan-lines */}
      <div
        className="absolute inset-0"
        style={{
          opacity: scanLineOpacity,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(100,190,255,0.04) 2px, rgba(100,190,255,0.04) 4px
          )`,
        }}
      />

      {/* 8. Confetti polygons */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: confettiOpacity }}>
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

      {/* 9. Water bubbles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleOpacity }}>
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

      {/* 10. Luminous particles */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleOpacity }}>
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

/** P3R caustic layer with 4 intersecting drift layers */
function P3RCausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 — bright cyan, fast drift */}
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
