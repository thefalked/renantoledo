import { pathItems } from "../../data/portfolio";
import { useReveal } from "../../hooks/use-reveal";
import { pathSectionContent } from "./path-section.content";

export function usePathSection() {
  const sectionRef = useReveal<HTMLElement>();

  return {
    sectionRef,
    items: pathItems,
    content: pathSectionContent,
  };
}
