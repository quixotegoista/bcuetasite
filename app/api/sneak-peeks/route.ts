import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface SneakPeekData {
  slug: string;
  src: string;
  caption: string | null;
}

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

export async function GET() {
  const dir = path.join(process.cwd(), "public", "sneak-peeks");

  if (!fs.existsSync(dir)) {
    return NextResponse.json([]);
  }

  const files = fs.readdirSync(dir);
  const images = files.filter((f) =>
    IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase())
  );

  const peeks: SneakPeekData[] = images.map((img) => {
    const slug = path.basename(img, path.extname(img));
    const captionPath = path.join(dir, `${slug}.txt`);
    const caption = fs.existsSync(captionPath)
      ? fs.readFileSync(captionPath, "utf-8").trim()
      : null;

    return {
      slug,
      src: `/sneak-peeks/${img}`,
      caption,
    };
  });

  return NextResponse.json(peeks);
}
