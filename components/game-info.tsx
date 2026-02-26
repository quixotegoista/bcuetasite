"use client";

import { motion } from "framer-motion";
import { GlassShard, type ShardShape } from "./glass-shard";

const features: { title: string; text: string; shape: ShardShape; rot: number }[] = [
  {
    title: "Misterio",
    text: "Cada fragmento da narrativa esconde pistas e conexoes. A verdade se revela gradualmente, para quem souber procurar.",
    shape: "shard1", rot: -2,
  },
  {
    title: "Humor",
    text: "Dialogos afiados e situacoes inesperadas quebram a tensao. Glass Sentence nao se leva a serio o tempo todo, e esse e o charme.",
    shape: "shard4", rot: 2.5,
  },
  {
    title: "Escolhas",
    text: "Suas decisoes moldam a experiencia e direcionam o rumo da historia. Cada caminho revela facetas diferentes da narrativa.",
    shape: "shard6", rot: -1.5,
  },
  {
    title: "Visual Novel",
    text: "Uma experiencia narrativa interativa com foco em historia, personagens e atmosfera. Leia, escolha e descubra.",
    shape: "shard3", rot: 3,
  },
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
          <span className="font-display text-[0.65rem] tracking-[0.42em] uppercase text-text-muted">01</span>
          <h2 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            Sobre o Jogo
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2">
          {features.map((f, i) => (
            <GlassShard key={f.title} shape={f.shape} delay={i * 0.1} rotate={f.rot}>
              <div className="flex flex-col gap-4 px-10 py-11 sm:px-14 sm:py-13">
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
