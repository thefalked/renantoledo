import { useEffect, useRef } from "react";

import { site } from "../../data/portfolio";
import { heroSectionContent } from "./hero-section.content";

export function useHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const image = sectionRef.current?.querySelector("img");
    if (!image) {
      return;
    }
    void image.decode?.().catch(() => undefined);
  }, []);

  return {
    sectionRef,
    roles: site.roles,
    name: site.name,
    brand: site.brand,
    tagline: heroSectionContent.tagline,
    content: heroSectionContent,
  };
}
