import { tv } from "tailwind-variants";

import { SplitHeading } from "../split-heading";
import type { usePracticeSection } from "./use-practice-section";

const practiceSection = tv({
  slots: {
    root: "relative scroll-mt-20 border-t border-border/50 px-5 py-24 lg:px-10 lg:py-32",
    inner: "mx-auto max-w-content",
    intro: "mt-6 mb-10 max-w-2xl text-body-lg text-text",
    grid: "grid gap-4 lg:grid-cols-2",
    card: "stage-panel px-6 py-6",
    title: "font-display text-display-md text-text-bright",
    summary: "mt-3 text-body text-text",
  },
});

export type PracticeSectionViewProps = ReturnType<typeof usePracticeSection>;

export function PracticeSectionView({ sectionRef, areas, content }: PracticeSectionViewProps) {
  const styles = practiceSection();

  return (
    <section
      id="atuacao"
      ref={sectionRef}
      className={styles.root()}
      aria-labelledby="atuacao-heading"
    >
      <div className={styles.inner()}>
        <SplitHeading lines={[...content.headingLines]} accentIndex={0} />
        <h2 id="atuacao-heading" className="sr-only">
          {content.srHeading}
        </h2>
        <p data-reveal className={styles.intro()}>
          {content.intro}
        </p>
        <div className={styles.grid()}>
          {areas.map((area) => (
            <article key={area.id} data-reveal className={styles.card()}>
              <h3 className={styles.title()}>{area.title}</h3>
              <p className={styles.summary()}>{area.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
