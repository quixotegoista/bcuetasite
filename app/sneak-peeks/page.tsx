import fs from "fs";
import path from "path";
import Link from "next/link";
import type { Metadata } from "next";
import { SneakPeekGallery, type SneakPeekData } from "@/components/sneak-peek-gallery";
import { WaterOverlaySection } from "@/components/water-overlay-section";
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
    <main className="relative min-h-screen">

      {/* ══════════════════════════════════════════════
          ZONA ESCURA — header, titulo, voltar
          Fundo azul profundo P3R + efeitos escuros
         ══════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pb-32 pt-20 px-6"
        style={{
          background: "linear-gradient(170deg, #020810 0%, #050d1a 40%, #071424 100%)",
        }}
      >
        <WaterOverlaySection variant="dark" />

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

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mb-8 flex items-center gap-6">
            <svg
              className="h-4 w-4 shrink-0 text-text-muted"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h1 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
              {SNEAK_PEEKS_PAGE.title}
            </h1>
            <div
              className="flex-1 h-px"
              style={{ background: "linear-gradient(to right, rgba(56,200,232,0.22), transparent)" }}
            />
          </div>

          {peeks.length > 0 && (
            <p className="text-sm text-text-secondary">
              {SNEAK_PEEKS_PAGE.subtitle}
            </p>
          )}
        </div>

        {/* Borda diagonal inferior — cria o "choque" entre as zonas */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 z-[1]"
          style={{
            background: "linear-gradient(170deg, #9ab8cc 0%, #a8c4d4 100%)",
            clipPath: "polygon(0 60%, 100% 0%, 100% 100%, 0 100%)",
          }}
        />
        {/* Linha de impacto cyan no ponto de choque */}
        <div
          className="absolute bottom-[52px] left-0 right-0 h-px z-[2]"
          style={{
            background: "linear-gradient(90deg, transparent 5%, rgba(56,200,232,0.50) 30%, rgba(56,200,232,0.70) 50%, rgba(56,200,232,0.50) 70%, transparent 95%)",
            transform: "rotate(-2.2deg)",
            filter: "blur(0.5px)",
            boxShadow: "0 0 12px 2px rgba(56,200,232,0.25), 0 0 30px 4px rgba(56,200,232,0.10)",
          }}
        />
      </section>

      {/* ══════════════════════════════════════════════
          ZONA CLARA — galeria
          Fundo azul claro + efeitos claros
         ══════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden px-6 pb-20 pt-8"
        style={{
          background: "linear-gradient(170deg, #9ab8cc 0%, #a2c0d0 30%, #b0ccd8 70%, #a8c6d4 100%)",
        }}
      >
        <WaterOverlaySection variant="light" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <SneakPeekGallery peeks={peeks} initialSlug={initialSlug ?? null} />
        </div>

        {/* Rodape sutil da zona clara */}
        <div className="relative z-10 mt-16 flex justify-center">
          <div
            className="h-px w-48"
            style={{ background: "linear-gradient(to right, transparent, rgba(26,120,136,0.30), transparent)" }}
          />
        </div>
      </section>

    </main>
  );
}
