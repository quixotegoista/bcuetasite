"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Always-underwater ambient system.
 * No transition — you're already submerged.
 * Depth (0→1) driven by scroll: effects intensify as you go deeper.
 *
 * Layers:
 *  1. Base underwater tint (always present, deepens with depth)
 *  2. CSS caustics (3-layer animated blobs, fade in past depth 0.2)
 *  3. Canvas bubbles (sparse at top, dense + fast at bottom)
 *  4. Deep-pressure vignette (activates past depth 0.45)
 *  5. Subtle god-ray streaks (activates past depth 0.3)
 */
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);
  const [bubbles] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1.5 + Math.random() * 5,
      delay: Math.random() * 14,
      duration: 7 + Math.random() * 10,
      opacity: 0.05 + Math.random() * 0.10,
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

  // Derived opacities — all computed from depth
  const baseTint    = Math.min(1, depth * 0.7);            // 0 → 0.7
  const caustics    = Math.max(0, (depth - 0.18) / 0.55);  // starts at 18%
  const vignette    = Math.max(0, (depth - 0.40) / 0.55);  // starts at 40%
  const rays        = Math.max(0, (depth - 0.28) / 0.55);  // starts at 28%
  const deepAbyss   = Math.max(0, (depth - 0.55) / 0.45);  // starts at 55%
  const bubbleAlpha = 0.15 + depth * 0.75;                 // always some, more at depth

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">

      {/* ── 1. Base tint — always faint, deepens ── */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: 0.06 + baseTint * 0.22,
          background: `linear-gradient(
            to bottom,
            rgba(4, 18, 38, 0.5) 0%,
            rgba(2, 10, 24, 0.8) 60%,
            rgba(1, 5, 14, 0.95) 100%
          )`,
        }}
      />

      {/* ── 2. CSS Caustics — depth >= 18% ── */}
      <div
        className="absolute inset-0 overflow-hidden transition-opacity duration-1000"
        style={{ opacity: caustics * 0.9 }}
      >
        <CausticLayer />
      </div>

      {/* ── 3. God rays — depth >= 28% ── */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: rays * 0.12 }}
      >
        <div
          className="absolute -top-20 -left-20 h-[130%] w-[130%]"
          style={{
            background: `
              linear-gradient(158deg, transparent 41%, rgba(80,160,210,0.04) 42%, transparent 43.5%),
              linear-gradient(163deg, transparent 54%, rgba(60,140,190,0.03) 55%, transparent 56.5%),
              linear-gradient(152deg, transparent 29%, rgba(80,160,210,0.035) 30%, transparent 31.5%),
              linear-gradient(170deg, transparent 62%, rgba(40,120,170,0.025) 63%, transparent 64%)
            `,
          }}
        />
      </div>

      {/* ── 4. Vignette — depth >= 40% ── */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: vignette,
          background: `radial-gradient(ellipse 62% 52% at 50% 50%, transparent 10%, rgba(2,10,22,0.55) 58%, rgba(0,3,10,0.92) 100%)`,
        }}
      />

      {/* ── 5. Deep abyss overlay — depth >= 55% ── */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: deepAbyss * 0.45,
          background: `linear-gradient(to bottom, transparent 0%, rgba(0,4,12,0.7) 60%, rgba(0,2,8,0.9) 100%)`,
        }}
      />

      {/* ── 6. Bubbles — always rising, density/speed scale with depth ── */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleAlpha }}>
        {bubbles.map((b) => (
          <div
            key={b.id}
            className="absolute rounded-full"
            style={{
              left:   `${b.left}%`,
              bottom: "-10px",
              width:  b.size,
              height: b.size,
              opacity: b.opacity,
              background: `radial-gradient(circle at 30% 30%, rgba(100,180,220,0.18), rgba(20,90,140,0.05))`,
              border: "0.5px solid rgba(100,180,220,0.14)",
              // Speed scales with depth: faster deeper
              animation: `bubble-rise ${b.duration * (1 - depth * 0.45)}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

/** Three-layer CSS caustic pattern — organic blobs, no stripes */
function CausticLayer() {
  return (
    <div className="relative h-full w-full">
      {/* Layer 1 — large bright, fast */}
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 160px 110px at 16% 24%, rgba(26,111,168,0.11) 0%, transparent 70%),
            radial-gradient(ellipse 130px 170px at 64% 16%, rgba(100,180,220,0.09) 0%, transparent 70%),
            radial-gradient(ellipse 110px 140px at 40% 66%, rgba(26,111,168,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 170px 90px at 84% 52%, rgba(100,180,220,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 100px 150px at 10% 80%, rgba(26,111,168,0.07) 0%, transparent 70%),
            radial-gradient(ellipse 145px 120px at 54% 40%, rgba(60,160,210,0.09) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 2 — medium, slower */}
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 140px 110px at 30% 20%, rgba(100,180,220,0.09) 0%, transparent 70%),
            radial-gradient(ellipse 100px 160px at 74% 44%, rgba(26,111,168,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 175px 95px at 16% 60%, rgba(60,160,210,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 110px 130px at 60% 76%, rgba(26,111,168,0.09) 0%, transparent 70%),
            radial-gradient(ellipse 130px 90px at 44% 10%, rgba(100,180,220,0.07) 0%, transparent 70%)
          `,
        }}
      />
      {/* Layer 3 — slow, large drifters */}
      <div
        className="absolute inset-0 animate-caustic-3"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 200px 130px at 22% 48%, rgba(26,111,168,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 120px 200px at 78% 28%, rgba(100,180,220,0.05) 0%, transparent 70%),
            radial-gradient(ellipse 165px 110px at 52% 78%, rgba(60,160,210,0.06) 0%, transparent 70%)
          `,
        }}
      />
    </div>
  );
}
