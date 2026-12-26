import { practiceAreas } from "../../data/portfolio";
import { useReveal } from "../../hooks/use-reveal";
import { practiceSectionContent } from "./practice-section.content";

export function usePracticeSection() {
  const sectionRef = useReveal<HTMLElement>();

  return {
    sectionRef,
    areas: practiceAreas,
    content: practiceSectionContent,
  };
}
