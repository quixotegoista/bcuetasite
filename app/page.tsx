import { Hero } from "@/components/hero";
import { GameInfo } from "@/components/game-info";
import { Roadmap } from "@/components/roadmap";
import { Download } from "@/components/download";
import { Footer } from "@/components/footer";
import { SectionDivider } from "@/components/section-divider";
import { WaterOverlay } from "@/components/water-overlay";

export default function Page() {
  return (
    <main className="relative min-h-screen">
      {/* Overlay lives in page-space (absolute) + viewport tinting (fixed), z-0 */}
      <WaterOverlay />
      {/* Content sits above the overlay */}
      <div className="relative z-10">
        <Hero />
        <SectionDivider />
        <GameInfo />
        <SectionDivider />
        <Roadmap />
        <SectionDivider />
        <Download />
        <Footer />
      </div>
    </main>
  );
}
