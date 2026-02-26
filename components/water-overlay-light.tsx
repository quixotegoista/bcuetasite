"use client";

import { useEffect, useState } from "react";

/**
 * Versão clara do WaterOverlay — fundo off-white, bolhas e formas azuis.
 * Usada na página de Sneak Peeks.
 */
export function WaterOverlayLight() {
  const [depth, setDepth] = useState(0);

  const [bubbles] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 7,
      delay: Math.random() * 14,
      duration: 7 + Math.random() * 10,
      opacity: 0.12 + Math.random() * 0.22,
    }))
  );

  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 16,
      duration: 8 + Math.random() * 12,
      opacity: 0.10 + Math.random() * 0.18,
      hue: 200 + Math.random() * 30,
      saturation: 70 + Math.random() * 25,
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
      opacity: 0.06 + Math.random() * 0.12,
      shape: Math.floor(Math.random() * 4),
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

  const causticsOp   = ramp(0.55, 0.35);
  const confettiOp   = ramp(0.72, 0.25);
  const bubbleOp     = ramp(0.65, 0.30);
  const particleOp   = ramp(0.55, 0.30);
  const rippleOp     = ramp(0.40, 0.30);
  const scanLineOp   = ramp(0.04, 0.05);
  const vignetteOp   = ramp(0.12, 0.20);

  const confettiClips = [
    "polygon(50% 0%, 0% 100%, 100% 100%)",
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
  ];

  // Azuis mais escuros para o fundo claro
  const confettiColors = [
    "rgba(14,80,110,0.45)",
    "rgba(20,120,150,0.40)",
    "rgba(16,60,130,0.42)",
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">

      {/* Fundo off-white base */}
      <div className="absolute inset-0" style={{ background: "#d8e8f2" }} />

      {/* Gradiente suave de profundidade */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            170deg,
            rgba(200,224,240,1) 0%,
            rgba(188,216,236,1) 35%,
            rgba(176,208,232,1) 70%,
            rgba(164,200,228,1) 100%
          )`,
        }}
      />

      {/* Caustics — blobs azuis translúcidos */}
      <div className="absolute inset-0 overflow-hidden" style={{ opacity: causticsOp }}>
        {/* Camada 1 — cyan */}
        <div
          className="absolute inset-0 animate-caustic-1"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 220px 155px at 12% 18%, rgba(56,200,232,0.22) 0%, transparent 70%),
              radial-gradient(ellipse 180px 225px at 66% 12%, rgba(38,180,220,0.18) 0%, transparent 70%),
              radial-gradient(ellipse 165px 195px at 36% 60%, rgba(56,200,232,0.20) 0%, transparent 70%),
              radial-gradient(ellipse 235px 140px at 80% 46%, rgba(38,190,230,0.17) 0%, transparent 70%),
              radial-gradient(ellipse 155px 210px at 6% 74%, rgba(56,200,232,0.16) 0%, transparent 70%)
            `,
          }}
        />
        {/* Camada 2 — teal */}
        <div
          className="absolute inset-0 animate-caustic-2"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 195px 160px at 26% 16%, rgba(26,120,136,0.20) 0%, transparent 70%),
              radial-gradient(ellipse 155px 215px at 70% 38%, rgba(26,140,160,0.18) 0%, transparent 70%),
              radial-gradient(ellipse 230px 145px at 12% 54%, rgba(26,120,136,0.16) 0%, transparent 70%),
              radial-gradient(ellipse 165px 185px at 56% 70%, rgba(26,140,160,0.19) 0%, transparent 70%)
            `,
          }}
        />
        {/* Camada 3 — azul médio */}
        <div
          className="absolute inset-0 animate-caustic-3"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 265px 180px at 18% 42%, rgba(26,80,160,0.10) 0%, transparent 70%),
              radial-gradient(ellipse 175px 260px at 74% 22%, rgba(30,90,180,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 220px 160px at 48% 72%, rgba(26,80,160,0.09) 0%, transparent 70%)
            `,
          }}
        />
      </div>

      {/* Ripple rings */}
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
              border: "1px solid rgba(26,120,136,0.28)",
              animation: `p3r-ripple ${r.duration}s ${r.delay}s ease-out infinite`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* Formas geométricas — confetti */}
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
              animation: `confetti-float ${c.duration}s ${c.delay}s ease-in-out infinite`,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Bolhas */}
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
              background:
                "radial-gradient(circle at 30% 30%, rgba(20,100,140,0.65), rgba(14,70,100,0.35))",
              border: "0.5px solid rgba(14,80,120,0.50)",
              animation: `bubble-rise ${b.duration}s ${b.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Partículas luminosas */}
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
              background: `radial-gradient(circle at 30% 30%, hsla(${p.hue}, ${p.saturation}%, 55%, 0.55), hsla(${p.hue}, ${p.saturation}%, 40%, 0.20))`,
              boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, ${p.saturation}%, 50%, 0.30)`,
              animation: `particle-rise ${p.duration}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Scan lines sutis */}
      <div
        className="absolute inset-0"
        style={{
          opacity: scanLineOp,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(26,120,136,0.06) 2px, rgba(26,120,136,0.06) 4px
          )`,
        }}
      />

      {/* Vignette suave nas bordas */}
      <div
        className="absolute inset-0"
        style={{
          opacity: vignetteOp,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(26,80,140,0.08) 70%, rgba(20,60,120,0.14) 100%)",
        }}
      />
    </div>
  );
}
