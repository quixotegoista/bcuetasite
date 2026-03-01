"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlassShard } from "./glass-shard";
import { BrokenScale } from "./broken-scale";
import { HERO } from "@/content";

const BG_SHARDS = [
  { top: "4%",  left: "2%",   w: 190, h: 150, shape: "shard1" as const, rot: -20 },
  { top: "8%",  right: "3%",  w: 150, h: 180, shape: "shard3" as const, rot:  26 },
  { bottom: "22%", left: "4%",  w: 130, h: 110, shape: "shard5" as const, rot:  42 },
  { bottom: "6%",  right: "2%", w: 160, h: 120, shape: "shard8" as const, rot: -36 },
  { top: "40%", left: "0.5%", w:  90, h: 120, shape: "shard7" as const, rot:  62 },
  { top: "33%", right: "0.5%",w: 110, h:  90, shape: "shard2" as const, rot: -52 },
  { top: "66%", left: "13%",  w:  75, h:  75, shape: "shard4" as const, rot:  16 },
  { top: "16%", left: "26%",  w:  60, h:  65, shape: "shard6" as const, rot: -68 },
];

export function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">

      {/* Decorative background shards */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {BG_SHARDS.map((s, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top:    s.top,
              left:   (s as Record<string, unknown>).left   as string | undefined,
              right:  (s as Record<string, unknown>).right  as string | undefined,
              bottom: (s as Record<string, unknown>).bottom as string | undefined,
              width:  s.w,
              height: s.h,
            }}
            initial={{ opacity: 0, rotate: s.rot }}
            animate={{ opacity: [0.05, 0.10, 0.05], rotate: s.rot, y: [0, -5, 2, 0] }}
            transition={{ duration: 14 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          >
            <GlassShard shape={s.shape} showCracks rotate={s.rot} delay={0}>
              <div style={{ width: s.w, height: s.h }} />
            </GlassShard>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-7 text-center">
        <BrokenScale />

        {/* Tag pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <GlassShard shape="shard2" showCracks={false} delay={0.5} rotate={0}>
            <div className="px-8 py-3">
              <span className="text-xs tracking-[0.28em] uppercase text-text-secondary">
                {HERO.tag}
              </span>
            </div>
          </GlassShard>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display italic text-6xl leading-none tracking-tight text-text-primary sm:text-7xl md:text-8xl lg:text-9xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block">{HERO.title.line1}</span>
          <span className="block text-text-secondary">{HERO.title.line2}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="max-w-xs text-base leading-relaxed text-text-secondary sm:text-lg"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
        >
          {HERO.subtitle}
        </motion.p>

        {/* CTA */}
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.05 }}
        >
          <a href="#download">
            <GlassShard shape="shard5" delay={1.05} showCracks={false} rotate={1}>
              <span className="flex items-center gap-3 px-14 py-5">
                <span className="relative z-10 text-base font-medium tracking-wide text-text-primary">
                  {HERO.cta}
                </span>
                <svg className="relative z-10 h-4 w-4 text-text-secondary"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </GlassShard>
          </a>
        </motion.div>
      </div>

      {/* Scroll hint — fixed to visual viewport so zoom doesn't push it */}
      <motion.div
        className="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ delay: scrolled ? 0 : 1.8, duration: 0.8 }}
        style={{ pointerEvents: "none" }}
      >
        <span className="text-[10px] tracking-[0.22em] uppercase text-text-muted">scroll</span>
        <motion.div
          className="h-7 w-px bg-gradient-to-b from-text-muted to-transparent"
          animate={{ scaleY: [1, 0.35, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
