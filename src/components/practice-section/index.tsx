import { PracticeSectionView } from "./practice-section.view";
import { usePracticeSection } from "./use-practice-section";

export function PracticeSection() {
  const practice = usePracticeSection();
  return <PracticeSectionView {...practice} />;
}
