import { tv } from "tailwind-variants";

import { SplitHeading } from "../split-heading";
import type { usePathSection } from "./use-path-section";

const pathSection = tv({
  slots: {
    root: "relative scroll-mt-20 section-wash border-t border-border/50 px-5 py-24 lg:px-10 lg:py-32",
    inner: "mx-auto max-w-content",
    intro: "mt-6 mb-10 max-w-2xl text-body-lg text-text",
    list: "flex flex-col gap-4",
    item: "stage-panel grid gap-3 px-6 py-6 lg:grid-cols-[8rem_1fr] lg:items-start",
    year: "font-display text-body-lg tracking-[0.12em] text-accent",
    title: "font-display text-display-md text-text-bright",
    detail: "mt-2 text-body text-text",
    photo: "mt-5 overflow-hidden rounded-stage-sm",
    photoImg: "aspect-3/2 h-full w-full object-cover object-center",
  },
});

export type PathSectionViewProps = ReturnType<typeof usePathSection>;

export function PathSectionView({ sectionRef, items, content }: PathSectionViewProps) {
  const styles = pathSection();

  return (
    <section
      id="trajetoria"
      ref={sectionRef}
      className={styles.root()}
      aria-labelledby="trajetoria-heading"
    >
      <div className={styles.inner()}>
        <SplitHeading lines={[...content.headingLines]} accentIndex={0} />
        <h2 id="trajetoria-heading" className="sr-only">
          {content.srHeading}
        </h2>
        <p data-reveal className={styles.intro()}>
          {content.intro}
        </p>
        <ol className={styles.list()}>
          {items.map((item) => (
            <li key={item.id} data-reveal className={styles.item()}>
              <p className={styles.year()}>{item.year}</p>
              <div>
                <h3 className={styles.title()}>{item.title}</h3>
                <p className={styles.detail()}>{item.detail}</p>
                {item.image ? (
                  <div className={styles.photo()}>
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      className={styles.photoImg()}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
