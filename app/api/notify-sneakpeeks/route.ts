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

function getNotified(): string[] {
  const file = path.join(process.cwd(), "data", "notified-sneakpeeks.json");
  if (!fs.existsSync(file)) return [];
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return [];
  }
}

function saveNotified(slugs: string[]) {
  const file = path.join(process.cwd(), "data", "notified-sneakpeeks.json");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(slugs, null, 2));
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
          color: 0x1a7888, // teal do tema
          fields: [
            {
              name: "Link de compartilhamento",
              value: shareLink,
            },
          ],
          footer: {
            text: "Glass Sentence · Visual Novel",
          },
        },
      ],
    }),
  });
}

export async function POST() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const allSlugs = getSneakPeekSlugs();
  const notified = getNotified();
  const newSlugs = allSlugs.filter((s) => !notified.includes(s));

  if (newSlugs.length === 0) {
    return NextResponse.json({
      ok: true,
      message: "Nenhum sneak peek novo para notificar.",
      notified: 0,
    });
  }

  const errors: string[] = [];
  for (const slug of newSlugs) {
    try {
      await sendDiscordWebhook(slug, siteUrl);
    } catch (err) {
      errors.push(`${slug}: ${String(err)}`);
    }
  }

  // Salva os notificados mesmo que alguns tenham falhado
  saveNotified([...notified, ...newSlugs]);

  return NextResponse.json({
    ok: true,
    message: `${newSlugs.length} sneak peek(s) notificado(s).`,
    notified: newSlugs.length,
    slugs: newSlugs,
    errors: errors.length > 0 ? errors : undefined,
  });
}

// GET apenas mostra o status
export async function GET() {
  const allSlugs = getSneakPeekSlugs();
  const notified = getNotified();
  const pending = allSlugs.filter((s) => !notified.includes(s));

  return NextResponse.json({
    total: allSlugs.length,
    notified: notified.length,
    pending: pending.length,
    pendingSlugs: pending,
  });
}
