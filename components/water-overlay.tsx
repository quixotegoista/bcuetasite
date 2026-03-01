"use client";

import { useEffect, useState, useMemo, useCallback } from "react";

/**
 * Persona 3 Reload underwater ambient system with REAL depth.
 *
 * The overlay spans the FULL page height (not just the viewport).
 * Bubbles/particles/confetti exist in the page's coordinate space.
 * They follow their own trajectory upward through the page, completely
 * independent of scroll position — if you scroll up, you'll eventually
 * meet them. True 3D-like depth.
 *
 * On mobile (<768px), element counts are halved for performance.
 * Uses CSS keyframe animations for GPU compositing.
 */

// Deterministic seeded random to avoid hydration mismatches
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Pre-generate all random data deterministically
const rngB = seededRandom(42);
const ALL_BUBBLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: rngB() * 100,
  size: 2 + rngB() * 7,
  delay: rngB() * 14,
  duration: 14 + rngB() * 18,
  opacity: 0.08 + rngB() * 0.16,
}));

const rngP = seededRandom(137);
const ALL_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: rngP() * 100,
  size: 1 + rngP() * 3,
  delay: rngP() * 16,
  duration: 16 + rngP() * 20,
  opacity: 0.06 + rngP() * 0.14,
  hue: 175 + rngP() * 50,
  saturation: 55 + rngP() * 45,
}));

const rngC = seededRandom(256);
const ALL_CONFETTI = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: rngC() * 100,
  top: rngC() * 100,
  size: 5 + rngC() * 20,
  rotation: rngC() * 360,
  duration: 12 + rngC() * 22,
  delay: rngC() * 12,
  opacity: 0.025 + rngC() * 0.07,
  shape: Math.floor(rngC() * 4),
  color: Math.floor(rngC() * 3),
}));

const rngR = seededRandom(512);
const ALL_RIPPLES = Array.from({ length: 3 }, (_, i) => ({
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
  "rgba(26,120,136,0.45)",
  "rgba(56,200,232,0.35)",
  "rgba(26,40,96,0.55)",
];

export function WaterOverlay() {
  const [depth, setDepth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [pageHeight, setPageHeight] = useState(0);

  useEffect(() => {
    // Detect mobile
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const mqHandler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", mqHandler);

    // Measure full page height and inject CSS custom property
    const updatePageHeight = () => {
      const h = document.documentElement.scrollHeight;
      setPageHeight(h);
      document.documentElement.style.setProperty("--page-height", `${h}px`);
    };
    updatePageHeight();

    // Re-measure on resize (content may reflow)
    const ro = new ResizeObserver(() => updatePageHeight());
    ro.observe(document.body);

    // Scroll depth for tinting overlays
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

    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", mqHandler);
      ro.disconnect();
    };
  }, []);

  // Reduce elements on mobile
  const BUBBLES = isMobile ? ALL_BUBBLES.slice(0, 8) : ALL_BUBBLES;
  const PARTICLES = isMobile ? ALL_PARTICLES.slice(0, 6) : ALL_PARTICLES;
  const CONFETTI = isMobile ? ALL_CONFETTI.slice(0, 5) : ALL_CONFETTI;
  const RIPPLES = isMobile ? ALL_RIPPLES.slice(0, 1) : ALL_RIPPLES;

  const t = depth;
  const ramp = useCallback((base: number, range: number) => base + t * range, [t]);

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

  // Memoize animated elements — rebuild only when mobile state changes
  const bubbleElements = useMemo(() => BUBBLES.map((b) => (
    <div
      key={`bubble-${b.id}`}
      className="absolute rounded-full water-bubble-rise"
      style={{
        left: `${b.left}%`,
        bottom: "0px",
        width: b.size,
        height: b.size,
        opacity: b.opacity,
        background: `radial-gradient(circle at 32% 28%, rgba(180,240,255,0.35) 0%, rgba(56,200,232,0.22) 30%, rgba(26,120,136,0.10) 60%, rgba(10,60,80,0.06) 100%)`,
        border: "0.5px solid rgba(56,200,232,0.25)",
        boxShadow: `
          0 0 ${b.size * 2}px rgba(56,200,232,0.15),
          inset -${b.size * 0.15}px ${b.size * 0.15}px ${b.size * 0.3}px rgba(0,20,40,0.2),
          inset ${b.size * 0.1}px -${b.size * 0.1}px ${b.size * 0.2}px rgba(180,240,255,0.08)
        `,
        animationDuration: `${b.duration}s`,
        animationDelay: `${b.delay}s`,
        willChange: "transform, opacity",
      }}
    />
  )), [BUBBLES]);

  const particleElements = useMemo(() => PARTICLES.map((p) => (
    <div
      key={`particle-${p.id}`}
      className="absolute rounded-full water-particle-rise"
      style={{
        left: `${p.left}%`,
        bottom: "0px",
        width: p.size,
        height: p.size,
        opacity: p.opacity,
        background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 82%, 0.50), hsla(${p.hue}, ${p.saturation}%, 52%, 0.18))`,
        boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.22)`,
        animationDuration: `${p.duration}s`,
        animationDelay: `${p.delay}s`,
        willChange: "transform, opacity",
      }}
    />
  )), [PARTICLES]);

  const confettiElements = useMemo(() => CONFETTI.map((c) => (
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
        mixBlendMode: "screen",
        animationDuration: `${c.duration}s`,
        animationDelay: `${c.delay}s`,
        transform: `rotate(${c.rotation}deg)`,
        willChange: "transform, opacity",
      }}
    />
  )), [CONFETTI]);

  const rippleElements = useMemo(() => RIPPLES.map((r) => (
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
  )), [RIPPLES]);

  return (
    <>
      {/* 
        FULL-PAGE overlay: position absolute, spans the ENTIRE document height.
        Bubbles/particles live in page-space, not viewport-space.
        Scrolling moves you through the page — the bubbles stay where they are.
      */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0"
        aria-hidden="true"
        style={{
          height: pageHeight > 0 ? pageHeight : "100%",
          contain: "layout style",
        }}
      >
        {/* Confetti polygons (in page-space) */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: confettiOp }}>
          {confettiElements}
        </div>

        {/* Bubbles rise through full page height */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: bubbleOp }}>
          {bubbleElements}
        </div>

        {/* Particles rise through full page height */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: particleOp }}>
          {particleElements}
        </div>

        {/* Ripples in page-space */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: rippleOp }}>
          {rippleElements}
        </div>
      </div>

      {/* 
        VIEWPORT-FIXED tinting overlays: these DO follow the viewport
        (caustics, vignette, gradients, etc.) for atmospheric depth effect.
      */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{ contain: "strict" }}
      >
        {/* 1. Base P3R color grading */}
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
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, rgba(26,120,136,0.12) 0%, rgba(26,120,136,0.06) 40%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, transparent 40%, rgba(26,40,96,0.10) 70%, rgba(6,16,40,0.18) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(136,40,56,0.04) 80%, rgba(136,40,56,0.08) 100%)",
            }}
          />
        </div>

        {/* 3. Sinusoidal wave distortion (desktop only) */}
        {!isMobile && (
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
        )}

        {/* 4. P3R Caustic layers */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: causticsOp }}>
          <P3RCausticLayer isMobile={isMobile} />
        </div>

        {/* 5. Gradient overlays */}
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

        {/* 6. Vignette */}
        <div
          className="absolute inset-0"
          style={{
            opacity: vignetteOp,
            background: "radial-gradient(ellipse 55% 44% at 50% 50%, transparent 6%, rgba(6,16,40,0.52) 46%, rgba(2,6,22,0.86) 76%, rgba(0,2,12,0.97) 100%)",
          }}
        />
        {!isMobile && (
          <div
            className="absolute inset-0"
            style={{
              opacity: edgeGlowOp,
              boxShadow: "inset 0 0 150px 55px rgba(20,60,140,0.20), inset 0 0 280px 100px rgba(10,30,80,0.14)",
            }}
          />
        )}

        {/* 7. Deep abyss */}
        <div
          className="absolute inset-0"
          style={{
            opacity: abyssOp,
            background: "linear-gradient(to bottom, transparent 0%, rgba(0,4,18,0.65) 50%, rgba(0,2,12,0.92) 100%)",
          }}
        />

        {/* 8. Scan-lines (desktop only) */}
        {!isMobile && (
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
        )}
      </div>
    </>
  );
}

/** P3R caustic layer — reduced to 2 layers on mobile, 3 on desktop */
function P3RCausticLayer({ isMobile }: { isMobile: boolean }) {
  return (
    <div className="relative h-full w-full" style={{ willChange: "transform" }}>
      <div
        className="absolute inset-0 animate-caustic-1"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.20) 0%, transparent 70%),
            radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,210,255,0.17) 0%, transparent 70%),
            radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.19) 0%, transparent 70%)${isMobile ? "" : `,
            radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,220,255,0.16) 0%, transparent 70%)`}
          `,
        }}
      />
      <div
        className="absolute inset-0 animate-caustic-2"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.18) 0%, transparent 70%),
            radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.16) 0%, transparent 70%)${isMobile ? "" : `,
            radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.14) 0%, transparent 70%),
            radial-gradient(ellipse 165px 185px at 56% 70%, rgba(26,140,160,0.17) 0%, transparent 70%)`}
          `,
        }}
      />
      {!isMobile && (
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
      )}
    </div>
  );
}
