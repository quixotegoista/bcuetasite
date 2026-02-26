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

// Lê as imagens e legendas diretamente do filesystem (server-side)
function getSneakPeeks(): SneakPeekData[] {
  const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
  const dir = path.join(process.cwd(), "public", "sneak-peeks");

  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir);
  const images = files.filter((f) =>
    IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase())
  );

  return images.map((img) => {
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
    <main className="relative min-h-screen bg-bg px-6 py-20">

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(170deg,
              rgba(6,16,48,0.22) 0%,
              rgba(3,10,40,0.38) 35%,
              rgba(1,6,28,0.52) 70%,
              rgba(0,2,16,0.62) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 animate-caustic-1 opacity-[0.18]"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 200px 130px at 15% 25%, rgba(56,200,232,0.14) 0%, transparent 70%),
              radial-gradient(ellipse 160px 180px at 70% 15%, rgba(38,210,255,0.12) 0%, transparent 70%),
              radial-gradient(ellipse 180px 150px at 45% 65%, rgba(26,120,136,0.13) 0%, transparent 70%)
            `,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, transparent 10%, rgba(6,16,40,0.32) 58%, rgba(2,4,16,0.58) 100%)",
          }}
        />
        {/* Scan lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg, transparent, transparent 2px,
              rgba(56,200,232,0.04) 2px, rgba(56,200,232,0.04) 4px
            )`,
          }}
        />
      </div>

      {/* Voltar */}
      <div className="relative z-10 mb-16">
        <Link
          href="/"
          className="flex w-fit items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-secondary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          {SNEAK_PEEKS_PAGE.backLabel}
        </Link>
      </div>

      {/* Header */}
      <div className="relative z-10 mx-auto mb-16 max-w-5xl">
        <div className="mb-20 flex items-center gap-6">
          <svg className="h-4 w-4 shrink-0 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h1 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            {SNEAK_PEEKS_PAGE.title}
          </h1>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </div>

        {peeks.length > 0 && (
          <p className="mb-12 text-sm text-text-muted">
            {SNEAK_PEEKS_PAGE.subtitle}
          </p>
        )}

        {/* Galeria */}
        <SneakPeekGallery peeks={peeks} initialSlug={initialSlug ?? null} />
      </div>
    </main>
  );
}
