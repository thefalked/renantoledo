import { PathSectionView } from "./path-section.view";
import { usePathSection } from "./use-path-section";

export function PathSection() {
  const path = usePathSection();
  return <PathSectionView {...path} />;
}
