import fs from "fs";
import path from "path";
import Link from "next/link";
import type { Metadata } from "next";
import { SneakPeekGallery, type SneakPeekData } from "@/components/sneak-peek-gallery";
import { SNEAK_PEEKS_PAGE, META } from "@/content";

export const metadata: Metadata = {
  title: `${SNEAK_PEEKS_PAGE.title} — ${META.title}`,
  description: SNEAK_PEEKS_PAGE.subtitle,
};

function getSneakPeeks(): SneakPeekData[] {
  const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
  const dir = path.join(process.cwd(), "public", "sneak-peeks");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
    .map((img) => {
      const slug = path.basename(img, path.extname(img));
      const captionPath = path.join(dir, `${slug}.txt`);
      const caption = fs.existsSync(captionPath)
        ? fs.readFileSync(captionPath, "utf-8").trim()
        : null;
      return { slug, src: `/sneak-peeks/${img}`, caption };
    });
}

interface PageProps {
  searchParams: Promise<{ peek?: string }>;
}

export default async function SneakPeeksPage({ searchParams }: PageProps) {
  const { peek: initialSlug } = await searchParams;
  const peeks = getSneakPeeks();

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(180deg, #010614 0%, #010b20 40%, #020d28 100%)" }}
    >
      {/* ── Underwater caustic background ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">

        {/* Caustic light layers */}
        <div className="absolute inset-0 overflow-hidden" style={{ opacity: 0.50 }}>
          <div
            className="absolute inset-0 animate-caustic-1"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 280px 180px at 15% 20%, rgba(0,207,238,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 220px 260px at 70% 10%, rgba(0,180,220,0.14) 0%, transparent 70%),
                radial-gradient(ellipse 200px 240px at 40% 65%, rgba(0,207,238,0.16) 0%, transparent 70%),
                radial-gradient(ellipse 300px 160px at 85% 50%, rgba(0,160,200,0.13) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-2"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 240px 180px at 28% 18%, rgba(26,80,140,0.18) 0%, transparent 70%),
                radial-gradient(ellipse 180px 260px at 75% 40%, rgba(26,100,160,0.14) 0%, transparent 70%),
                radial-gradient(ellipse 260px 160px at 10% 60%, rgba(26,80,140,0.15) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0 animate-caustic-3"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 320px 200px at 55% 30%, rgba(0,100,160,0.10) 0%, transparent 70%),
                radial-gradient(ellipse 200px 300px at 88% 70%, rgba(0,120,180,0.08) 0%, transparent 70%)
              `,
            }}
          />
        </div>

        {/* Horizontal scanlines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,207,238,0.014) 3px, rgba(0,207,238,0.014) 4px)",
            opacity: 1,
          }}
        />

        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 40%, transparent 20%, rgba(1,6,20,0.55) 65%, rgba(0,2,12,0.90) 100%)",
          }}
        />

        {/* Top ambient glow */}
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: "30%",
            background: "linear-gradient(to bottom, rgba(0,100,180,0.06) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Page content ── */}
      <div className="relative z-10 flex min-h-screen flex-col px-6 pt-10 pb-20">

        {/* ── Back button ── */}
        <div className="mb-12">
          <Link
            href="/"
            className="group flex w-fit items-center gap-3 transition-all duration-300"
          >
            <div
              className="flex h-7 w-7 items-center justify-center transition-all duration-300"
              style={{
                border: "1px solid rgba(0,207,238,0.25)",
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                background: "rgba(0,207,238,0.04)",
              }}
            >
              <svg className="h-3 w-3 text-p3r-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <span
              className="text-[10px] tracking-[0.24em] uppercase transition-colors duration-300"
              style={{ color: "rgba(0,207,238,0.50)" }}
            >
              {SNEAK_PEEKS_PAGE.backLabel}
            </span>
          </Link>
        </div>

        {/* ── Header ── */}
        <header className="mx-auto w-full max-w-5xl mb-14">

          {/* Section label */}
          <div className="mb-5 flex items-center gap-4">
            <span
              className="text-[9px] tracking-[0.40em] uppercase font-medium"
              style={{ color: "rgba(0,207,238,0.45)" }}
            >
              Glass Sentence
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(0,207,238,0.15)" }} />
            <span
              className="font-mono text-[9px] tracking-[0.28em]"
              style={{ color: "rgba(0,207,238,0.30)" }}
            >
              {String(peeks.length).padStart(2, "0")} FILE{peeks.length !== 1 ? "S" : ""}
            </span>
          </div>

          {/* Main title */}
          <div className="flex items-end gap-6">
            {/* Crescent moon icon */}
            <svg
              className="mb-2 shrink-0"
              width="28" height="28"
              viewBox="0 0 24 24" fill="none"
              style={{ color: "rgba(0,207,238,0.55)" }}
            >
              <path
                d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="rgba(0,207,238,0.06)"
              />
            </svg>

            <div>
              <h1
                className="font-display italic leading-none tracking-tight"
                style={{
                  fontSize: "clamp(2.8rem, 8vw, 5rem)",
                  color: "#c8e8f4",
                  textShadow: "0 0 40px rgba(0,207,238,0.15)",
                }}
              >
                {SNEAK_PEEKS_PAGE.title}
              </h1>

              {/* Cyan underline — animated grow */}
              <div className="mt-3 flex items-center gap-3">
                <div
                  className="h-[2px]"
                  style={{
                    width: "100%",
                    background: "linear-gradient(to right, #00cfee, rgba(0,207,238,0.20), transparent)",
                    animation: "p3r-line-grow 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
                  }}
                />
                {/* Blinking cursor */}
                <div
                  className="h-4 w-[2px] shrink-0"
                  style={{
                    background: "#00cfee",
                    animation: "p3r-cursor-blink 1.1s step-end infinite",
                  }}
                />
              </div>
            </div>
          </div>

          {peeks.length > 0 && (
            <p
              className="mt-5 text-xs tracking-[0.18em] uppercase"
              style={{ color: "rgba(180,220,240,0.40)" }}
            >
              {SNEAK_PEEKS_PAGE.subtitle}
            </p>
          )}
        </header>

        {/* ── Gallery ── */}
        <div className="mx-auto w-full max-w-5xl flex-1">
          <SneakPeekGallery peeks={peeks} initialSlug={initialSlug ?? null} />
        </div>

        {/* ── Footer line ── */}
        <div className="mt-20 mx-auto w-full max-w-5xl flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: "rgba(0,207,238,0.10)" }} />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: "rgba(0,207,238,0.20)" }}>
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="flex-1 h-px" style={{ background: "rgba(0,207,238,0.10)" }} />
        </div>
      </div>
    </main>
  );
}
