"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassShard } from "@/components/glass-shard";
import Link from "next/link";

type Platform = null | "mobile" | "pc";

/* ── Android robot icon ── */
function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-5.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 1.23 12.95 1 12 1c-.96 0-1.86.23-2.66.63L7.85.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.97 3.26 6 5.01 6 7h12c0-1.99-.97-3.75-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z" />
    </svg>
  );
}

/* ── Windows icon ── */
function WindowsIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
    </svg>
  );
}

/* ── Phone outline with Android centered ── */
function PhoneWithAndroid() {
  return (
    <div className="relative flex items-center justify-center">
      <svg
        className="h-20 w-14 text-text-secondary"
        fill="none"
        viewBox="0 0 56 80"
        stroke="currentColor"
        strokeWidth={2}
      >
        <rect x="4" y="2" width="48" height="76" rx="8" />
        <line x1="22" y1="70" x2="34" y2="70" strokeLinecap="round" />
      </svg>
      <AndroidIcon className="absolute h-8 w-8 text-text-secondary" />
    </div>
  );
}

/* ── Monitor outline with Windows centered ── */
function PcWithWindows() {
  return (
    <div className="relative flex items-center justify-center">
      <svg
        className="h-20 w-24 text-text-secondary"
        fill="none"
        viewBox="0 0 96 80"
        stroke="currentColor"
        strokeWidth={2}
      >
        <rect x="4" y="2" width="88" height="56" rx="4" />
        <line x1="48" y1="58" x2="48" y2="72" />
        <line x1="30" y1="72" x2="66" y2="72" strokeLinecap="round" />
      </svg>
      <WindowsIcon
        className="absolute h-7 w-7 text-text-secondary"
        style={{ top: "16px", left: "50%", transform: "translateX(-50%)" }}
      />
    </div>
  );
}

/* ── P3R-style horizontal rule ── */
function P3RDivider() {
  return (
    <div className="flex w-full max-w-sm items-center gap-3 opacity-35">
      <div
        className="h-px flex-1"
        style={{ background: "linear-gradient(to right, transparent, rgba(26,120,136,0.35) 40%, rgba(56,200,232,0.40) 60%, transparent)" }}
      />
      <div
        className="h-2.5 w-2.5"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", background: "rgba(56,200,232,0.50)" }}
      />
      <div
        className="h-px flex-1"
        style={{ background: "linear-gradient(to left, transparent, rgba(26,120,136,0.35) 40%, rgba(56,200,232,0.40) 60%, transparent)" }}
      />
    </div>
  );
}

export default function DownloadPage() {
  const [platform, setPlatform] = useState<Platform>(null);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 bg-bg">

      {/* P3R ambient gradient background (static, since WaterOverlay handles scroll on main page) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Base indigo tint */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              170deg,
              rgba(6, 16, 48, 0.22) 0%,
              rgba(3, 10, 40, 0.38) 35%,
              rgba(1, 6, 28, 0.52) 70%,
              rgba(0, 2, 16, 0.62) 100%
            )`,
          }}
        />
        {/* Teal midtone glow (P3R) */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(26,120,136,0.06) 0%, rgba(56,200,232,0.04) 30%, transparent 55%)",
          }}
        />
        {/* Bottom indigo gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 55%, rgba(26,40,96,0.10) 80%, rgba(6,16,40,0.22) 100%)",
          }}
        />
        {/* Soft vignette with P3R edge color */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, transparent 10%, rgba(6,16,40,0.32) 58%, rgba(2,4,16,0.58) 100%)",
          }}
        />
        {/* Scan lines */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg, transparent, transparent 2px,
              rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px
            )`,
          }}
        />
        {/* Caustic shimmer — teal/cyan */}
        <div className="absolute inset-0 opacity-[0.22] overflow-hidden">
          <div
            className="absolute inset-0 animate-caustic-1"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 200px 130px at 15% 25%, rgba(56,200,232,0.14) 0%, transparent 70%),
                radial-gradient(ellipse 160px 180px at 70% 15%, rgba(38,210,255,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 180px 150px at 45% 65%, rgba(26,120,136,0.13) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-2"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 170px 140px at 30% 20%, rgba(26,120,136,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 140px 190px at 75% 45%, rgba(26,140,160,0.10) 0%, transparent 70%)
              `,
            }}
          />
        </div>
      </div>

      {/* Back link */}
      <motion.div
        className="absolute top-8 left-8 z-10"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-secondary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </Link>
      </motion.div>

      {/* Title */}
      <motion.div
        className="relative z-10 mb-16 flex flex-col items-center gap-4 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-display italic text-4xl tracking-tight text-text-primary sm:text-5xl">
          Download
        </h1>
        <p className="max-w-sm text-base leading-relaxed text-text-secondary">
          Selecione sua plataforma para iniciar o download.
        </p>
        <P3RDivider />
      </motion.div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {/* ── Platform selection ── */}
          {platform === null && (
            <motion.div
              key="selection"
              className="flex flex-col items-center gap-8 sm:flex-row sm:gap-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Mobile */}
              <button onClick={() => setPlatform("mobile")} className="group">
                <GlassShard shape="shard1" delay={0.1} showCracks={false} rotate={-1}>
                  <div className="flex flex-col items-center gap-5 px-14 py-12">
                    <PhoneWithAndroid />
                    <span className="font-display text-lg font-semibold text-text-primary">
                      Celular
                    </span>
                    <span className="text-sm text-text-muted">Android</span>
                  </div>
                </GlassShard>
              </button>

              {/* PC */}
              <button onClick={() => setPlatform("pc")} className="group">
                <GlassShard shape="shard4" delay={0.2} showCracks={false} rotate={1.5}>
                  <div className="flex flex-col items-center gap-5 px-14 py-12">
                    <PcWithWindows />
                    <span className="font-display text-lg font-semibold text-text-primary">
                      PC
                    </span>
                    <span className="text-sm text-text-muted">Windows</span>
                  </div>
                </GlassShard>
              </button>
            </motion.div>
          )}

          {/* ── Mobile download ── */}
          {platform === "mobile" && (
            <motion.div
              key="mobile"
              className="flex flex-col items-center gap-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <GlassShard shape="shard1" delay={0.1} showCracks rotate={-1}>
                <div className="flex flex-col items-center gap-8 px-12 py-12 sm:px-16 sm:py-14">
                  <PhoneWithAndroid />

                  <div className="flex flex-col items-center gap-2">
                    <span className="font-display text-xl font-semibold text-text-primary">
                      Glass Sentence
                    </span>
                    <span className="text-sm text-text-muted">
                      {'Beta · Android'}
                    </span>
                  </div>

                  <P3RDivider />

                  <GlassShard shape="shard5" showCracks={false} rotate={0.5} className="w-full max-w-xs">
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
                      Baixar Beta
                    </a>
                  </GlassShard>

                  <p className="text-sm text-text-muted">
                    Requer Android 8.0+
                  </p>
                </div>
              </GlassShard>

              {/* Disclaimer */}
              <motion.div
                className="max-w-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <GlassShard shape="shard6" showCracks={false} rotate={0}>
                  <div className="flex flex-col gap-3 px-8 py-8">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                      <span className="text-sm font-medium text-text-primary">Aviso</span>
                    </div>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      Esta build representa uma fase inicial do desenvolvimento. O jogo evoluiu consideravelmente desde
                      esta versão e não reflete a qualidade do produto final.
                    </p>
                  </div>
                </GlassShard>
              </motion.div>

              <button
                onClick={() => setPlatform(null)}
                className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-secondary"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Voltar para plataformas
              </button>
            </motion.div>
          )}

          {/* ── PC (not available) ── */}
          {platform === "pc" && (
            <motion.div
              key="pc"
              className="flex flex-col items-center gap-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <GlassShard shape="shard4" delay={0.1} showCracks rotate={1.5}>
                <div className="flex flex-col items-center gap-8 px-12 py-12 sm:px-16 sm:py-14">
                  <PcWithWindows />

                  <div className="flex flex-col items-center gap-2">
                    <span className="font-display text-xl font-semibold text-text-primary">
                      PC (Windows)
                    </span>
                  </div>

                  <P3RDivider />

                  <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-text-muted" />
                      <span className="text-sm font-medium tracking-wide text-text-muted uppercase">
                        Indisponível
                      </span>
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
                      No momento, a versão beta está disponível exclusivamente para Android. A versão para Windows será lançada junto ao Capítulo 1.
                    </p>
                  </div>
                </div>
              </GlassShard>

              <button
                onClick={() => setPlatform(null)}
                className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-secondary"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Voltar para plataformas
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
