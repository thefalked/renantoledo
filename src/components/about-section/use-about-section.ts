import { bio } from "../../data/portfolio";
import { useReveal } from "../../hooks/use-reveal";

export function useAboutSection() {
  const sectionRef = useReveal<HTMLElement>();

  return {
    sectionRef,
    bio,
    headingLines: ["Sobre", bio.headline] as const,
    srHeading: "Sobre Renan Toledo",
  };
}
