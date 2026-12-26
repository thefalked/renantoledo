import { ProductionSectionView } from "./production-section.view";
import { useProductionSection } from "./use-production-section";

export function ProductionSection() {
  const production = useProductionSection();
  return <ProductionSectionView {...production} />;
}
