import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "../components/about-section";
import { ContactSection } from "../components/contact-section";
import { HeroSection } from "../components/hero-section";
import { MarqueeStrip } from "../components/marquee-strip";
import { PathSection } from "../components/path-section";
import { PracticeSection } from "../components/practice-section";
import { ProductionSection } from "../components/production-section";
import { ProofStrip } from "../components/proof-strip";
import { practiceAreas, site } from "../data/portfolio";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const marqueeItems = [site.brand, ...practiceAreas.map((area) => area.title), "Nova Andradina"];

function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip items={marqueeItems} />
      <ProofStrip />
      <AboutSection />
      <PracticeSection />
      <PathSection />
      <ProductionSection />
      <MarqueeStrip items={marqueeItems} />
      <ContactSection />
    </>
  );
}
