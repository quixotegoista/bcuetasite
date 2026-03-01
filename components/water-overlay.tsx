"use client";

import { useEffect, useState, useMemo, useCallback } from "react";

/**
 * Persona 3 Reload underwater ambient overlay — 3D page-space.
 *
 * Bubbles, particles, and geometric confetti are placed throughout the
 * FULL page height (absolute positioning). They drift/rise locally with
 * short CSS animations (~30-50vh travel). They do NOT follow the viewport.
 * As you scroll you encounter them — true depth.
 *
 * On mobile the element counts are halved for perf.
 */

// ── deterministic seed ──────────────────────────────────────────────────
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Generate elements distributed across the full page ──────────────────
const rngB = seededRandom(42);
const ALL_BUBBLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: rngB() * 100,
  top: rngB() * 100,
  size: 5 + rngB() * 16,
  delay: rngB() * 12,
  duration: 10 + rngB() * 14,
  opacity: 0.30 + rngB() * 0.50,
}));

const rngP = seededRandom(137);
const ALL_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: rngP() * 100,
  top: rngP() * 100,
  size: 2 + rngP() * 6,
  delay: rngP() * 14,
  duration: 12 + rngP() * 18,
  opacity: 0.20 + rngP() * 0.45,
  hue: 175 + rngP() * 50,
  saturation: 55 + rngP() * 45,
}));

const rngC = seededRandom(256);
const ALL_CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: rngC() * 100,
  top: rngC() * 100,
  size: 8 + rngC() * 26,
  rotation: rngC() * 360,
  duration: 10 + rngC() * 20,
  delay: rngC() * 14,
  opacity: 0.06 + rngC() * 0.18,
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
  "rgba(26,120,136,0.55)",
  "rgba(56,200,232,0.45)",
  "rgba(26,40,96,0.65)",
];

// ── component ───────────────────────────────────────────────────────────
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const mqHandler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", mqHandler);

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
    };
  }, []);

  const BUBBLES   = isMobile ? ALL_BUBBLES.slice(0, 18)   : ALL_BUBBLES;
  const PARTICLES = isMobile ? ALL_PARTICLES.slice(0, 12)  : ALL_PARTICLES;
  const CONFETTI  = isMobile ? ALL_CONFETTI.slice(0, 10)   : ALL_CONFETTI;
  const RIPPLES   = isMobile ? ALL_RIPPLES.slice(0, 1)     : ALL_RIPPLES;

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
  const colorGradingOp = ramp(0.08, 0.22);

  // ── memoised page-space elements ──────────────────────────────────────
  const bubbleElements = useMemo(() => {
    if (!mounted) return null;
    return BUBBLES.map((b) => (
      <div
        key={`bubble-${b.id}`}
        className="absolute rounded-full"
        style={{
          left: `${b.left}%`,
          top: `${b.top}%`,
          width: b.size,
          height: b.size,
          opacity: b.opacity,
          background: `radial-gradient(circle at 32% 28%, rgba(180,240,255,0.45) 0%, rgba(56,200,232,0.30) 30%, rgba(26,120,136,0.14) 60%, rgba(10,60,80,0.08) 100%)`,
          border: "0.5px solid rgba(56,200,232,0.30)",
          boxShadow: `0 0 ${b.size * 2.5}px rgba(56,200,232,0.22), inset -${b.size * 0.15}px ${b.size * 0.15}px ${b.size * 0.3}px rgba(0,20,40,0.25)`,
          animationName: "bubble-rise-local",
          animationDuration: `${b.duration}s`,
          animationDelay: `${b.delay}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          willChange: "transform, opacity",
        }}
      />
    ));
  }, [mounted, BUBBLES]);

  const particleElements = useMemo(() => {
    if (!mounted) return null;
    return PARTICLES.map((p) => (
      <div
        key={`particle-${p.id}`}
        className="absolute rounded-full"
        style={{
          left: `${p.left}%`,
          top: `${p.top}%`,
          width: p.size,
          height: p.size,
          opacity: p.opacity,
          background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 82%, 0.60), hsla(${p.hue}, ${p.saturation}%, 52%, 0.25))`,
          boxShadow: `0 0 ${p.size * 4}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.30)`,
          animationName: "particle-rise-local",
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          willChange: "transform, opacity",
        }}
      />
    ));
  }, [mounted, PARTICLES]);

  const confettiElements = useMemo(() => {
    if (!mounted) return null;
    return CONFETTI.map((c) => (
      <div
        key={`confetti-${c.id}`}
        className="absolute"
        style={{
          left: `${c.left}%`,
          top: `${c.top}%`,
          width: c.size,
          height: c.size,
          opacity: c.opacity,
          clipPath: CONFETTI_CLIPS[c.shape],
          background: CONFETTI_COLORS[c.color],
          mixBlendMode: "screen",
          // Use CSS custom property for initial rotation so the keyframe
          // animation controls `transform` without conflict
          ["--start-rotation" as string]: `${c.rotation}deg`,
          animationName: "confetti-drift",
          animationDuration: `${c.duration}s`,
          animationDelay: `${c.delay}s`,
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
          willChange: "transform, opacity",
        }}
      />
    ));
  }, [mounted, CONFETTI]);

  const rippleElements = useMemo(() => {
    if (!mounted) return null;
    return RIPPLES.map((r) => (
      <div
        key={`ripple-${r.id}`}
        className="absolute rounded-full"
        style={{
          left: `${r.left}%`,
          top: `${r.top}%`,
          width: 0,
          height: 0,
          border: "1px solid rgba(56,200,232,0.16)",
          animationName: "p3r-ripple",
          animationDuration: `${r.duration}s`,
          animationDelay: `${r.delay}s`,
          animationTimingFunction: "ease-out",
          animationIterationCount: "infinite",
          // translate(-50%,-50%) is fine because keyframes don't touch translate
          transform: "translate(-50%, -50%)",
        }}
      />
    ));
  }, [mounted, RIPPLES]);

  return (
    <>
      {/* ═══ LAYER 1: Page-space elements (absolute, scroll with page) ═══ */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Bubbles */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.50, 0.50) }}>
          {bubbleElements}
        </div>

        {/* Particles */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.40, 0.60) }}>
          {particleElements}
        </div>

        {/* Confetti (geometric shapes) */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.30, 0.55) }}>
          {confettiElements}
        </div>

        {/* Ripples */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.08, 0.25) }}>
          {rippleElements}
        </div>
      </div>

      {/* ═══ LAYER 2: Atmospheric FX (fixed to viewport) ═══ */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
        style={{ contain: "strict" }}
      >
        {/* Base P3R colour grading */}
        <div
          className="absolute inset-0"
          style={{
            opacity: baseTint,
            background: `linear-gradient(170deg, rgba(6,16,48,0.50) 0%, rgba(3,10,40,0.75) 30%, rgba(1,6,28,0.90) 65%, rgba(0,2,16,0.97) 100%)`,
          }}
        />

        {/* Teal / indigo colour grading */}
        <div className="absolute inset-0" style={{ opacity: colorGradingOp }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,120,136,0.12) 0%, rgba(26,120,136,0.06) 40%, transparent 70%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(26,40,96,0.10) 70%, rgba(6,16,40,0.18) 100%)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(136,40,56,0.04) 80%, rgba(136,40,56,0.08) 100%)" }} />
        </div>

        {/* Wave distortion (desktop) */}
        {!isMobile && (
          <div className="absolute inset-0" style={{ opacity: distortionOp }}>
            <div className="absolute inset-0" style={{ animation: "p3r-wave-distortion 5s ease-in-out infinite", background: `repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(56,200,232,0.022) 35px, rgba(56,200,232,0.022) 37px)` }} />
            <div className="absolute inset-0" style={{ animation: "p3r-wave-distortion-2 7s ease-in-out infinite", background: `repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(26,120,136,0.018) 50px, rgba(26,120,136,0.018) 52px)` }} />
          </div>
        )}

        {/* Caustics */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: causticsOp }}>
          <P3RCausticLayer isMobile={isMobile} />
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ opacity: gradientOp }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(56,200,232,0.10) 0%, rgba(26,120,136,0.05) 20%, transparent 45%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(6,16,40,0.18) 75%, rgba(2,4,20,0.35) 100%)" }} />
        </div>

        {/* Vignette */}
        <div className="absolute inset-0" style={{ opacity: vignetteOp, background: "radial-gradient(ellipse 55% 44% at 50% 50%, transparent 6%, rgba(6,16,40,0.52) 46%, rgba(2,6,22,0.86) 76%, rgba(0,2,12,0.97) 100%)" }} />
        {!isMobile && (
          <div className="absolute inset-0" style={{ opacity: edgeGlowOp, boxShadow: "inset 0 0 150px 55px rgba(20,60,140,0.20), inset 0 0 280px 100px rgba(10,30,80,0.14)" }} />
        )}

        {/* Deep abyss */}
        <div className="absolute inset-0" style={{ opacity: abyssOp, background: "linear-gradient(to bottom, transparent 0%, rgba(0,4,18,0.65) 50%, rgba(0,2,12,0.92) 100%)" }} />

        {/* Scan-lines (desktop) */}
        {!isMobile && (
          <div className="absolute inset-0" style={{ opacity: scanLineOp, backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px)` }} />
        )}
      </div>
    </>
  );
}

/** P3R caustic layers */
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
