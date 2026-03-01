"use client";

import { motion } from "framer-motion";
import { GlassShard, type ShardShape } from "./glass-shard";
import { GAME_INFO } from "@/content";

const SHAPES: { shape: ShardShape; rot: number }[] = [
  { shape: "shard1", rot: -2 },
  { shape: "shard4", rot: 2.5 },
  { shape: "shard6", rot: -1.5 },
  { shape: "shard3", rot: 3 },
];

export function GameInfo() {
  return (
    <section className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-5xl">

        {/* Section header */}
        <motion.div
          className="mb-20 flex items-center gap-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-display text-[0.65rem] tracking-[0.42em] uppercase text-text-secondary/60">
            {GAME_INFO.sectionNumber}
          </span>
          <h2 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            {GAME_INFO.sectionTitle}
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2">
          {GAME_INFO.features.map((f, i) => (
            <GlassShard key={f.title} shape={SHAPES[i % SHAPES.length].shape} delay={i * 0.1} rotate={SHAPES[i % SHAPES.length].rot}>
              <div className="flex flex-col items-center gap-4 px-10 py-11 text-center sm:px-14 sm:py-13">
                <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                  {f.title}
                </h3>
                <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                  {f.text}
                </p>
              </div>
            </GlassShard>
          ))}
        </div>
      </div>
    </section>
  );
}
