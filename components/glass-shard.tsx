"use client";

import { motion } from "framer-motion";
import { type ReactNode, type CSSProperties, useId } from "react";

export const SHARD_CLIPS: Record<string, string> = {
  shard1: "polygon(8% 2%, 45% 0%, 92% 5%, 98% 38%, 85% 72%, 95% 95%, 55% 98%, 12% 92%, 2% 55%, 5% 18%)",
  shard2: "polygon(3% 28%, 22% 8%, 55% 2%, 82% 12%, 97% 35%, 95% 68%, 78% 88%, 42% 98%, 12% 90%, 0% 58%)",
  shard3: "polygon(38% 0%, 65% 3%, 78% 18%, 95% 45%, 88% 75%, 98% 95%, 62% 100%, 25% 92%, 5% 65%, 2% 30%, 15% 8%)",
  shard4: "polygon(18% 0%, 72% 2%, 98% 22%, 90% 58%, 100% 88%, 68% 98%, 28% 95%, 0% 72%, 5% 32%)",
  shard5: "polygon(5% 15%, 48% 0%, 95% 8%, 100% 52%, 88% 92%, 52% 100%, 8% 85%, 0% 48%)",
  shard6: "polygon(25% 0%, 68% 2%, 98% 15%, 95% 55%, 100% 85%, 72% 98%, 30% 100%, 2% 78%, 0% 38%, 8% 8%)",
  shard7: "polygon(12% 5%, 58% 0%, 95% 12%, 100% 55%, 85% 95%, 42% 100%, 2% 82%, 0% 35%)",
  shard8: "polygon(15% 0%, 55% 2%, 88% 8%, 100% 42%, 92% 78%, 98% 98%, 58% 95%, 18% 100%, 0% 62%, 5% 22%)",
};

export type ShardShape = keyof typeof SHARD_CLIPS;

const CRACK_LINES: Record<string, Array<{ x1: string; y1: string; x2: string; y2: string }>> = {
  shard1: [
    { x1: "15%", y1: "10%", x2: "52%", y2: "55%" },
    { x1: "52%", y1: "55%", x2: "85%", y2: "88%" },
    { x1: "52%", y1: "55%", x2: "18%", y2: "82%" },
  ],
  shard2: [
    { x1: "12%", y1: "45%", x2: "78%", y2: "42%" },
    { x1: "45%", y1: "15%", x2: "48%", y2: "85%" },
  ],
  shard3: [
    { x1: "48%", y1: "5%",  x2: "55%", y2: "52%" },
    { x1: "55%", y1: "52%", x2: "45%", y2: "92%" },
    { x1: "55%", y1: "52%", x2: "88%", y2: "65%" },
  ],
  shard4: [
    { x1: "42%", y1: "8%",  x2: "48%", y2: "62%" },
    { x1: "48%", y1: "62%", x2: "82%", y2: "85%" },
  ],
  shard5: [
    { x1: "45%", y1: "8%",  x2: "50%", y2: "55%" },
    { x1: "50%", y1: "55%", x2: "15%", y2: "82%" },
  ],
  shard6: [
    { x1: "30%", y1: "8%",  x2: "55%", y2: "52%" },
    { x1: "55%", y1: "52%", x2: "42%", y2: "92%" },
  ],
  shard7: [
    { x1: "35%", y1: "12%", x2: "52%", y2: "58%" },
    { x1: "52%", y1: "58%", x2: "78%", y2: "82%" },
  ],
  shard8: [
    { x1: "22%", y1: "12%", x2: "55%", y2: "48%" },
    { x1: "55%", y1: "48%", x2: "42%", y2: "88%" },
  ],
};

interface GlassShardProps {
  children: ReactNode;
  className?: string;
  shape: ShardShape;
  delay?: number;
  style?: CSSProperties;
  showCracks?: boolean;
  rotate?: number;
}

export function GlassShard({
  children,
  className = "",
  shape,
  delay = 0,
  style,
  showCracks = true,
  rotate = 0,
}: GlassShardProps) {
  const id = useId();
  const clip = SHARD_CLIPS[shape];
  const cracks = CRACK_LINES[shape] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, transition: { duration: 0.35, ease: "easeOut" } }}
      className={`relative group ${className}`}
      style={style}
    >
      <div className="relative h-full w-full" style={{ clipPath: clip }}>
        {/* Base glass fill */}
        <div className="absolute inset-0 bg-bg-glass" />

        {/* Blur + hover intensify */}
        <div className="absolute inset-0 backdrop-blur-[2px] transition-all duration-500 group-hover:backdrop-blur-md group-hover:bg-bg-glass-hover" />

        {/* Top-left light catch — P3R teal-cyan underwater light */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] group-hover:opacity-[0.14] transition-opacity duration-500"
          style={{
            background: "linear-gradient(128deg, rgba(56,200,232,0.30) 0%, rgba(26,120,136,0.12) 25%, transparent 50%)",
          }}
        />

        {/* Inner edge glow — P3R cyan border */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] group-hover:opacity-[0.14] transition-opacity duration-500"
          style={{ clipPath: clip, boxShadow: "inset 0 0 0 1px rgba(56,200,232,0.30)" }}
        />

        {/* Hairline cracks */}
        {showCracks && cracks.length > 0 && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]" aria-hidden key={id}>
            {cracks.map((line, i) => (
              <line key={i} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
                stroke="white" strokeWidth="0.5" />
            ))}
          </svg>
        )}

        <div className="relative z-10">{children}</div>
      </div>
    </motion.div>
  );
}
