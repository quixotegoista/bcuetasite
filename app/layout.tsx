import type { Metadata, Viewport } from "next";
import { Inter, Crimson_Text } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const crimson = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
});

export const metadata: Metadata = {
  title: "Glass Sentence - Visual Novel",
  description:
    "Glass Sentence — uma visual novel sobre mistério, humor e memórias fragmentadas.",
};

export const viewport: Viewport = {
  themeColor: "#020810",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${crimson.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
