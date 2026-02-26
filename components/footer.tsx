"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative border-t border-border-glass px-6 py-12" style={{ borderImage: "linear-gradient(to right, transparent, rgba(26,120,136,0.20), rgba(56,200,232,0.14), transparent) 1" }}>
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-display italic text-lg tracking-tight text-text-secondary">
            Glass Sentence
          </span>
          <p className="text-sm text-text-muted">
            Uma visual novel de mistério, humor e memórias fragmentadas.
          </p>
        </motion.div>
        <span className="text-xs text-text-muted/40">
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
