import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "../components/about-section";
import { ContactSection } from "../components/contact-section";
import { HeroSection } from "../components/hero-section";
import { PathSection } from "../components/path-section";
import { PracticeSection } from "../components/practice-section";
import { ProductionSection } from "../components/production-section";
import { ProofStrip } from "../components/proof-strip";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <AboutSection />
      <PracticeSection />
      <PathSection />
      <ProductionSection />
      <ContactSection />
    </>
  );
}
