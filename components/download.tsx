"use client";

import { motion } from "framer-motion";
import { GlassShard } from "./glass-shard";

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
          <span className="font-display text-[0.65rem] tracking-[0.42em] uppercase text-text-muted">03</span>
          <h2 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            Download
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center gap-10 text-center">
          <motion.p
            className="max-w-sm text-base leading-relaxed text-text-secondary sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Essa é uma versão antiga do jogo. Muitas coisas mudaram, então não espere que essa seja a qualidade final. Quando o primeiro capítulo estiver pronto,
            a versão oficial vai substituir essa.
          </motion.p>

          <GlassShard shape="shard1" delay={0.15} rotate={-1}>
            <div className="flex flex-col items-center gap-8 px-12 py-13 sm:px-16 sm:py-14">
              
              {/* Phone icon */}
              <GlassShard shape="shard7" showCracks={false} rotate={5}>
                <div className="p-5">
                  <svg
                    className="h-8 w-8 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                    />
                  </svg>
                </div>
              </GlassShard>

              <div className="flex flex-col items-center gap-2">
                <span className="font-display text-lg font-semibold text-text-primary">
                  Glass Sentence
                </span>
                <span className="text-sm text-text-muted">
                  versão antiga · Android (APK)
                </span>
              </div>

              <GlassShard
                shape="shard5"
                showCracks={false}
                rotate={0.5}
                className="w-full max-w-xs"
              >
                <a
                  href="https://pub-c962a5546529475aa7c0c9951a991bf0.r2.dev/com.penal.prototipo-1.0-1771978381-release.apk"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-3 px-10 py-5 text-base font-medium tracking-wide text-text-primary transition-colors duration-300"
                >
                  <svg
                    className="h-4 w-4 text-text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  Baixar APK
                </a>
              </GlassShard>

              <p className="text-sm text-text-muted">
                Requer Android 8.0+
              </p>
            </div>
          </GlassShard>
        </div>
      </div>
    </section>
  );
}