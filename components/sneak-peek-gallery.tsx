"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GlassShard } from "./glass-shard";
import { SNEAK_PEEKS_PAGE } from "@/content";

export interface SneakPeekData {
  slug: string;
  src: string;
  caption: string | null;
}

interface Props {
  peeks: SneakPeekData[];
  initialSlug?: string | null;
}

function ShareIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export function SneakPeekGallery({ peeks, initialSlug }: Props) {
  const [active, setActive] = useState<SneakPeekData | null>(null);
  const [copied, setCopied] = useState(false);

  // Auto-abre se vier via link de compartilhamento
  useEffect(() => {
    if (initialSlug) {
      const found = peeks.find((p) => p.slug === initialSlug);
      if (found) setActive(found);
    }
  }, [initialSlug, peeks]);

  // Fecha com ESC
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Bloqueia scroll quando lightbox está aberto
  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  // Atualiza URL sem recarregar
  const openPeek = (peek: SneakPeekData) => {
    setActive(peek);
    window.history.replaceState(null, "", `/sneak-peeks?peek=${encodeURIComponent(peek.slug)}`);
  };

  const closePeek = () => {
    setActive(null);
    window.history.replaceState(null, "", "/sneak-peeks");
  };

  const handleShare = async () => {
    if (!active) return;
    const url = `${window.location.origin}/sneak-peeks?peek=${encodeURIComponent(active.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: prompt
      window.prompt("Copie o link:", url);
    }
  };

  if (peeks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32" style={{ color: "rgba(26,80,120,0.55)" }}>
        <EyeIcon />
        <p className="mt-4 text-sm tracking-wide">{SNEAK_PEEKS_PAGE.emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {/* Grid de imagens */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {peeks.map((peek, i) => (
          <motion.button
            key={peek.slug}
            className="group relative cursor-pointer overflow-hidden text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => openPeek(peek)}
            aria-label={`Abrir preview: ${peek.slug}`}
          >
            <GlassShard shape={["shard1","shard3","shard4","shard6","shard7","shard2"][i % 6] as never} showCracks={false} rotate={[-1, 1.5, -2, 2, -1.5, 1][i % 6]}>
              <div className="relative aspect-video w-full overflow-hidden">
                {/* Imagem */}
                <Image
                  src={peek.src}
                  alt={peek.caption ?? `Sneak peek ${peek.slug}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/40">
                  <span className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <EyeIcon />
                    Ver
                  </span>
                </div>

                {/* Indicador de legenda */}
                {peek.caption && (
                  <div className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-p3r-cyan opacity-60" />
                )}
              </div>
            </GlassShard>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 cursor-pointer bg-black/90 backdrop-blur-sm"
              onClick={closePeek}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Conteúdo */}
            <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-6 px-4">

              {/* Imagem em tela cheia */}
              <motion.div
                className="relative w-full"
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative max-h-[75vh] w-full overflow-hidden"
                  style={{
                    clipPath: "polygon(1% 3%, 8% 0%, 92% 1%, 99% 4%, 100% 96%, 93% 100%, 7% 99%, 0% 95%)"
                  }}
                >
                  <Image
                    src={active.src}
                    alt={active.caption ?? `Sneak peek ${active.slug}`}
                    width={1600}
                    height={900}
                    className="h-auto max-h-[75vh] w-full object-contain"
                    priority
                  />

                  {/* Brilho sutil nas bordas */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(56,200,232,0.08), inset 0 0 60px rgba(26,120,136,0.06)"
                    }}
                  />
                </div>
              </motion.div>

              {/* Legenda em caco de vidro — só aparece se tiver legenda */}
              <AnimatePresence>
                {active.caption && (
                  <motion.div
                    className="w-full max-w-xl"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                  >
                    <GlassShard shape="shard5" showCracks delay={0} rotate={0.5}>
                      <p className="px-8 py-5 text-center text-sm leading-relaxed text-text-secondary sm:text-base">
                        {active.caption}
                      </p>
                    </GlassShard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Botão fechar (canto superior direito) */}
            <motion.button
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border-glass bg-bg-glass text-text-muted backdrop-blur-sm transition-colors hover:border-border-glass-hover hover:text-text-primary"
              onClick={closePeek}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.15 }}
              aria-label="Fechar"
            >
              <CloseIcon />
            </motion.button>

            {/* Botão compartilhar (canto superior esquerdo) */}
            <motion.button
              className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-border-glass bg-bg-glass px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-text-muted backdrop-blur-sm transition-all duration-300 hover:border-border-glass-hover hover:text-text-primary"
              onClick={handleShare}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.15 }}
              aria-label={SNEAK_PEEKS_PAGE.shareTooltip}
            >
              <ShareIcon />
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-p3r-cyan"
                  >
                    {SNEAK_PEEKS_PAGE.shareCopied}
                  </motion.span>
                ) : (
                  <motion.span
                    key="share"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    {SNEAK_PEEKS_PAGE.shareTooltip}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
