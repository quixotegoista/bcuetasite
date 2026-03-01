"use client";

import { motion } from "framer-motion";
import { GlassShard } from "./glass-shard";
import Link from "next/link";

export function Download() {
  return (
    <section id="download" className="relative overflow-hidden px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-2xl">

        {/* Section header */}
        <motion.div
          className="mb-20 flex items-center gap-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-display text-[0.65rem] tracking-[0.42em] uppercase text-text-secondary/60">03</span>
          <h2 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            Download
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center gap-10 text-center">
          <motion.p
            className="max-w-md text-base leading-relaxed text-text-secondary sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Disponível para download. Selecione sua plataforma e comece a jogar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            <Link href="/download">
              <GlassShard shape="shard5" delay={0.2} showCracks={false} rotate={0.5}>
                <span className="flex items-center gap-3 px-14 py-5">
                  <svg
                    className="h-5 w-5 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  <span className="text-base font-medium tracking-wide text-text-primary">
                    Baixar o jogo
                  </span>
                </span>
              </GlassShard>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
