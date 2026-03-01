"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Deterministic seeded random to prevent hydration mismatches
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Pre-generate shard data once at module level (same on server & client)
const rng = seededRandom(999);
const SHARDS = Array.from({ length: 12 }, (_, i) => ({
  spawnY: 280 + rng() * 15,
  startX: 10 + rng() * 320,
  endY: 20 + rng() * 40,
  duration: 5 + rng() * 4,
  delay: rng() * 8,
  isWhite: i % 3 === 0,
}));

/**
 * Scale of Justice - Persona 3 Reload Style
 * - Fix do Eixo: transformOrigin absoluto e "Pino" visual para prender a barra ao poste.
 * - Efeitos Suaves: Partículas morrem dentro da tela com um fadeout gradual e longo.
 * - Alto Contraste (Deep Blue/Black/Cyan/White).
 */
export function BrokenScale() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const p3Blue = "#00D2FF"; // Bright Cyan characteristic of P3R
  const p3Dark = "#001A2E"; // Deep velvet blue

  return (
    <motion.div
      className="relative flex items-center justify-center p-12"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      suppressHydrationWarning
    >
      {/* Background Decorative Shard (The P3R "Glass" effect) */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute h-64 w-64 opacity-20 pointer-events-none"
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M50,100 L350,50 L300,350 L80,300 Z" fill={p3Blue} />
      </motion.svg>

      <svg
        viewBox="0 0 340 300"
        className="relative h-60 w-auto drop-shadow-[0_0_20px_rgba(0,210,255,0.4)] overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Balança Estilo Persona 3 Reload"
      >
        <defs>
          <linearGradient id="p3Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor={p3Blue} />
          </linearGradient>
        </defs>

        {/* ── BASE ── */}
        <path d="M110 280 L230 280 L250 295 L90 295 Z" fill="white" />
        <path d="M120 285 L220 285" stroke={p3Dark} strokeWidth="3" strokeOpacity="0.3" />

        {/* ── CENTRAL POST ── */}
        <path d="M160 280 L180 280 L175 40 L165 40 Z" fill="white" stroke={p3Blue} strokeWidth="2" />
        <path d="M170 60 L175 60 L178 280 L173 280 Z" fill={p3Dark} fillOpacity="0.6" />
        
        {/* Detalhes do poste */}
        <ellipse cx="170" cy="80" rx="8" ry="4" stroke={p3Blue} strokeWidth="1.3" strokeOpacity="0.4" fill="none" />
        <ellipse cx="170" cy="160" rx="8" ry="4" stroke={p3Blue} strokeWidth="1.3" strokeOpacity="0.3" fill="none" />
        <path d="M165 130 L172 135 L168 145 L174 150" fill="none" stroke={p3Dark} strokeWidth="1.5" opacity="0.6" />
        <path d="M172 200 L168 208 L175 215" fill="none" stroke={p3Dark} strokeWidth="1.5" opacity="0.6" />

        {/* ── ESTRUTURA MÓVEL (BARRA E PRATOS) ── */}
        <motion.g
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          // O transformOrigin absoluto crava a rotação exatamente no milímetro do eixo
          style={{ transformOrigin: "170px 67.5px" }} 
        >
          {/* THE BEAM */}
          <path d="M40 90 L170 60 L300 110 L300 125 L170 75 L40 105 Z" fill="url(#p3Gradient)" />
          <path d="M220 85 L225 93 L220 98" fill="none" stroke={p3Dark} strokeWidth="1.5" opacity="0.6" />

          {/* PRATO ESQUERDO (Intacto) */}
          <g transform="translate(40, 100)">
            <path d="M0 0 L-20 60 M0 0 L20 60" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <path d="M-25 60 L25 60 L15 85 L-15 85 Z" fill="white" />
            <path d="M-20 65 L20 65" stroke={p3Dark} strokeWidth="2" />
            <path d="M-5 65 L0 75 L-3 80" fill="none" stroke={p3Dark} strokeWidth="1.5" opacity="0.5" />
          </g>

          {/* PRATO DIREITO (Trincado) */}
          <g transform="translate(300, 120)">
            <path d="M0 0 L-20 60" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <path d="M0 0 L20 60" stroke="white" strokeWidth="4" strokeDasharray="25 4" strokeLinecap="round" />
            
            {/* Tigela com formato original faltando pequenas lascas */}
            <path d="M-25 60 L15 60 L10 66 L25 65 L15 85 L-5 85 L-10 75 L-15 85 Z" fill="white" />
            <path d="M-20 65 L10 65" stroke={p3Dark} strokeWidth="2" />

            {/* Rachaduras */}
            <path d="M-10 60 L-5 70 L-15 75" fill="none" stroke={p3Dark} strokeWidth="1.5" opacity="0.6" />
            <path d="M10 85 L15 75 L22 78" fill="none" stroke={p3Dark} strokeWidth="1" opacity="0.5" />
          </g>
        </motion.g>

        {/* ── EIXO VISUAL (PINO) ── */}
        {/* Adicionado em cima da barra: esse círculo ancora o olho humano e tira a ilusão de "escorregar" */}
        <circle cx="170" cy="67.5" r="4.5" fill={p3Dark} stroke={p3Blue} strokeWidth="1.5" />
        <circle cx="170" cy="67.5" r="1.5" fill="white" />

        {/* ── CACOS FLUTUANTES (client-only to avoid hydration mismatch) ── */}
        {mounted && SHARDS.map((shard, i) => (
          <motion.path
            key={i}
            d="M5,0 L10,5 L5,10 L0,5 Z"
            fill={shard.isWhite ? "white" : p3Blue}
            initial={{ x: shard.startX, y: shard.spawnY, opacity: 0, rotate: 0 }}
            animate={{
              y: [shard.spawnY, shard.endY],
              opacity: [0, 0.8, 0.8, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: shard.duration,
              repeat: Infinity,
              delay: shard.delay,
              ease: "linear",
              times: [0, 0.1, 0.5, 1],
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
