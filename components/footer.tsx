"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FOOTER, SNEAK_PEEKS_PAGE } from "@/content";

export function Footer() {
  return (
    <footer
      className="relative border-t border-border-glass px-6 py-12"
      style={{ borderImage: "linear-gradient(to right, transparent, rgba(26,120,136,0.20), rgba(56,200,232,0.14), transparent) 1" }}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-display italic text-lg tracking-tight text-text-secondary">
            {FOOTER.title}
          </span>
          <p className="text-sm text-text-muted">
            {FOOTER.subtitle}
          </p>
        </motion.div>

        {/* Sneak Peeks hidden link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/sneak-peeks"
            className="group flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-text-primary transition-colors duration-500 hover:text-text-secondary"
          >
            <svg
              className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {SNEAK_PEEKS_PAGE.footerLinkLabel}
          </Link>
        </motion.div>

        <span className="text-xs text-text-muted/40">
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
