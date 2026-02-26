import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

function getSneakPeekSlugs(): string[] {
  const dir = path.join(process.cwd(), "public", "sneak-peeks");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
    .map((f) => path.basename(f, path.extname(f)));
}

async function sendDiscordWebhook(slug: string, siteUrl: string) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn("[notify-sneakpeeks] DISCORD_WEBHOOK_URL não configurada.");
    return;
  }

  const shareLink = `${siteUrl}/sneak-peeks?peek=${encodeURIComponent(slug)}`;

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [
        {
          title: "👁 Novo Sneak Peek — Glass Sentence",
          description: `Uma nova prévia foi publicada!\n\n**[Ver agora →](<${shareLink}>)**`,
          color: 0x1a7888,
          fields: [{ name: "Link de compartilhamento", value: shareLink }],
          footer: { text: "Glass Sentence · Visual Novel" },
        },
      ],
    }),
  });
}

// POST — notifica TODAS as imagens presentes na pasta
export async function POST() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://glasssentence.com";
  const slugs = getSneakPeekSlugs();

  if (slugs.length === 0) {
    return NextResponse.json({ ok: true, message: "Nenhuma imagem encontrada.", notified: 0 });
  }

  const errors: string[] = [];
  for (const slug of slugs) {
    try {
      await sendDiscordWebhook(slug, siteUrl);
    } catch (err) {
      errors.push(`${slug}: ${String(err)}`);
    }
  }

  return NextResponse.json({
    ok: true,
    message: `${slugs.length} sneak peek(s) notificado(s).`,
    notified: slugs.length,
    slugs,
    errors: errors.length > 0 ? errors : undefined,
  });
}

// GET — só mostra quais imagens existem
export async function GET() {
  const slugs = getSneakPeekSlugs();
  return NextResponse.json({ total: slugs.length, slugs });
}
