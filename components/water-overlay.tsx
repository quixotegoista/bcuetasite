"use client";

import { useEffect, useState, useMemo, useCallback } from "react";

/**
 * Persona 3 Reload underwater ambient overlay.
 *
 * ALL bubbles, particles, and geometric confetti START at the BOTTOM of the
 * &lt;main&gt; and RISE to the TOP — covering the full document height.
 *
 * They are positioned with `absolute` inside the page, so scrolling reveals
 * them naturally (3D depth effect). The rise animation uses a CSS variable
 * `--rise-distance` set to the full document height so they actually travel
 * the entire page, not just 100vh.
 *
 * Atmospheric FX (caustics, vignette, gradients) are fixed to the viewport.
 */

// ── deterministic seed ──────────────────────────────────────────────────
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Pre-generated element data ──────────────────────────────────────────
const rngB = seededRandom(42);
const ALL_BUBBLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: 2 + rngB() * 96,
  size: 5 + rngB() * 15,
  delay: rngB() * 25,
  duration: 40 + rngB() * 50,
  opacity: 0.35 + rngB() * 0.45,
}));

const rngP = seededRandom(137);
const ALL_PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: 2 + rngP() * 96,
  size: 2 + rngP() * 6,
  delay: rngP() * 28,
  duration: 45 + rngP() * 55,           // 45-100s for full page rise
  opacity: 0.25 + rngP() * 0.45,
  hue: 175 + rngP() * 50,
  saturation: 55 + rngP() * 45,
}));

const rngC = seededRandom(256);
const ALL_CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: 5 + rngC() * 88,
  // Each confetti spawns at a different height along the page (20%-100% from bottom)
  // This means some are already visible mid-page when you load
  startPct: 20 + rngC() * 80,      // percentage from bottom (20 = near bottom, 100 = near top but not hero)
  size: 12 + rngC() * 28,
  rotation: rngC() * 360,
  duration: 55 + rngC() * 65,
  delay: rngC() * 8,
  opacity: 0.40 + rngC() * 0.40,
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
  "rgba(26,120,136,0.85)",
  "rgba(56,200,232,0.75)",
  "rgba(26,40,96,0.90)",
];

// ── component ───────────────────────────────────────────────────────────
export function WaterOverlay() {
  const [depth, setDepth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [riseDistance, setRiseDistance] = useState("400vh");

  useEffect(() => {
    setMounted(true);

    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const mqHandler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", mqHandler);

    // Measure actual document height and set as rise distance
    const updateHeight = () => {
      const h = document.documentElement.scrollHeight;
      setRiseDistance(`${h + 200}px`);
    };
    updateHeight();

    const ro = new ResizeObserver(updateHeight);
    ro.observe(document.body);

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

  const BUBBLES   = isMobile ? ALL_BUBBLES.slice(0, 12)   : ALL_BUBBLES;
  const PARTICLES = isMobile ? ALL_PARTICLES.slice(0, 10)  : ALL_PARTICLES;
  const CONFETTI  = isMobile ? ALL_CONFETTI.slice(0, 6)    : ALL_CONFETTI;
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

  // ── Rise animation style builder ──
  // Each element gets an inline @keyframes-equivalent via translateY(-riseDistance)
  // We use CSS animation with a custom property for the distance
  const makeBubbleStyle = useCallback(
    (b: (typeof ALL_BUBBLES)[number]): React.CSSProperties => ({
      left: `${b.left}%`,
      bottom: 0,
      width: b.size,
      height: b.size,
      opacity: b.opacity,
      background: `radial-gradient(circle at 32% 28%, rgba(180,240,255,0.45) 0%, rgba(56,200,232,0.30) 30%, rgba(26,120,136,0.14) 60%, rgba(10,60,80,0.08) 100%)`,
      border: "0.5px solid rgba(56,200,232,0.30)",
      boxShadow: `0 0 ${b.size * 2.5}px rgba(56,200,232,0.22), inset -${b.size * 0.15}px ${b.size * 0.15}px ${b.size * 0.3}px rgba(0,20,40,0.25)`,
      ["--rise" as string]: `-${riseDistance}`,
      animationName: "bubble-rise-full",
      animationDuration: `${b.duration}s`,
      animationDelay: `${b.delay}s`,
      animationTimingFunction: "linear",
      animationIterationCount: "infinite",
      willChange: "transform, opacity",
    }),
    [riseDistance]
  );

  const makeParticleStyle = useCallback(
    (p: (typeof ALL_PARTICLES)[number]): React.CSSProperties => ({
      left: `${p.left}%`,
      bottom: 0,
      width: p.size,
      height: p.size,
      opacity: p.opacity,
      background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 82%, 0.60), hsla(${p.hue}, ${p.saturation}%, 52%, 0.25))`,
      boxShadow: `0 0 ${p.size * 4}px hsla(${p.hue}, ${p.saturation}%, 60%, 0.30)`,
      ["--rise" as string]: `-${riseDistance}`,
      animationName: "particle-rise-full",
      animationDuration: `${p.duration}s`,
      animationDelay: `${p.delay}s`,
      animationTimingFunction: "linear",
      animationIterationCount: "infinite",
      willChange: "transform, opacity",
    }),
    [riseDistance]
  );

  const makeConfettiStyle = useCallback(
    (c: (typeof ALL_CONFETTI)[number]): React.CSSProperties => ({
      left: `${c.left}%`,
      bottom: `${c.startPct}%`,
      width: c.size,
      height: c.size,
      opacity: c.opacity,
      clipPath: CONFETTI_CLIPS[c.shape],
      background: CONFETTI_COLORS[c.color],
      ["--start-rotation" as string]: `${c.rotation}deg`,
      ["--rise" as string]: `-${riseDistance}`,
      animationName: "confetti-rise-full",
      animationDuration: `${c.duration}s`,
      animationDelay: `${c.delay}s`,
      animationTimingFunction: "linear",
      animationIterationCount: "infinite",
      willChange: "transform, opacity",
    }),
    [riseDistance]
  );

  // ── Memoized element lists ──
  const bubbleEls = useMemo(() => {
    if (!mounted) return null;
    return BUBBLES.map((b) => (
      <div key={`b-${b.id}`} className="absolute rounded-full" style={makeBubbleStyle(b)} />
    ));
  }, [mounted, BUBBLES, makeBubbleStyle]);

  const particleEls = useMemo(() => {
    if (!mounted) return null;
    return PARTICLES.map((p) => (
      <div key={`p-${p.id}`} className="absolute rounded-full" style={makeParticleStyle(p)} />
    ));
  }, [mounted, PARTICLES, makeParticleStyle]);

  const confettiEls = useMemo(() => {
    if (!mounted) return null;
    return CONFETTI.map((c) => (
      <div key={`c-${c.id}`} className="absolute" style={makeConfettiStyle(c)} />
    ));
  }, [mounted, CONFETTI, makeConfettiStyle]);

  const rippleEls = useMemo(() => {
    if (!mounted) return null;
    return RIPPLES.map((r) => (
      <div
        key={`r-${r.id}`}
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
          transform: "translate(-50%, -50%)",
        }}
      />
    ));
  }, [mounted, RIPPLES]);

  return (
    <>
      {/* ═══ LAYER 1: Page-space elements (absolute, rise from bottom to top of page) ═══ */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{ overflow: "hidden" }}
      >
        {/* Bubbles */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.50, 0.50) }}>
          {bubbleEls}
        </div>

        {/* Particles */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.40, 0.60) }}>
          {particleEls}
        </div>

        {/* Confetti (geometric shapes) */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.60, 0.40) }}>
          {confettiEls}
        </div>

        {/* Ripples */}
        <div className="absolute inset-0" style={{ opacity: ramp(0.08, 0.25) }}>
          {rippleEls}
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
