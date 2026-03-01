import { Hero } from "@/components/hero";
import { GameInfo } from "@/components/game-info";
import { Roadmap } from "@/components/roadmap";
import { Download } from "@/components/download";
import { Footer } from "@/components/footer";
import { SectionDivider } from "@/components/section-divider";
import { WaterOverlay } from "@/components/water-overlay";

export default function Page() {
  return (
    <main className="relative z-10 min-h-screen">
      <WaterOverlay />
      <Hero />
      <SectionDivider />
      <GameInfo />
      <SectionDivider />
      <Roadmap />
      <SectionDivider />
      <Download />
      <Footer />
    </main>
  );
}
