import { tv } from "tailwind-variants";

import { contactWhatsAppHref } from "../../data/portfolio";
import type { useHeroSection } from "./use-hero-section";

const heroSection = tv({
  slots: {
    root: "relative z-20 isolate flex min-h-svh flex-col justify-end overflow-hidden bg-surface contain-paint",
    media: "absolute inset-0 bg-surface translate-z-0",
    image: [
      "absolute inset-0 h-full w-full object-cover object-[center_4%]",
      "lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[54%] lg:object-[center_10%]",
    ],
    shade: [
      "pointer-events-none absolute inset-0 bg-no-repeat",
      "bg-[linear-gradient(to_bottom,rgb(13_22_18/0.85),transparent),linear-gradient(to_right,#0d1612,rgb(13_22_18/0.55),transparent),linear-gradient(to_top,#0d1612,rgb(13_22_18/0.45),transparent),radial-gradient(ellipse_70%_55%_at_78%_18%,rgb(198_165_106/0.16),transparent_60%)]",
      "bg-[length:100%_9rem,100%_100%,100%_100%,100%_100%]",
      "bg-[position:top_left,0_0,0_0,0_0]",
      "lg:bg-[linear-gradient(to_bottom,rgb(13_22_18/0.85),transparent),linear-gradient(to_right,#0d1612,rgb(13_22_18/0.2),transparent),linear-gradient(to_top,#0d1612,rgb(13_22_18/0.45),transparent),radial-gradient(ellipse_70%_55%_at_78%_18%,rgb(198_165_106/0.16),transparent_60%)]",
    ],
    photoFade: [
      "pointer-events-none absolute inset-y-0 left-[40%] hidden w-80",
      "bg-linear-to-r from-surface via-surface/80 to-transparent lg:block",
    ],
    content: [
      "relative z-10 mx-auto flex w-full max-w-content flex-col",
      "px-5 pb-16 pt-28 lg:px-10 lg:pb-24",
    ],
    copy: "flex max-w-3xl flex-col",
    roles: "mb-5 flex flex-wrap items-center gap-x-4 gap-y-2",
    role: ["font-display text-body-lg tracking-[0.18em] text-accent"],
    title: [
      "font-name font-bold leading-[0.9] text-text-bright",
      "text-[clamp(3.2rem,12vw,7.5rem)]",
    ],
    brand: "mt-3 font-display text-display-md text-accent-secondary",
    tagline: "mt-6 max-w-xl text-body-lg text-text",
    actions: "mt-9 flex flex-wrap gap-4",
    ctaPrimary: [
      "inline-flex items-center justify-center rounded-stage-sm px-8 py-3.5",
      "bg-accent font-body text-body-sm font-semibold tracking-wide",
      "text-surface shadow-stage-card",
      "hover:bg-accent-muted",
    ],
    ctaSecondary: [
      "inline-flex items-center justify-center rounded-stage-sm border border-border/70 px-8 py-3.5",
      "bg-surface/70 font-body text-body-sm font-medium tracking-wide text-text-bright",
      "hover:border-accent hover:text-accent",
    ],
    hint: ["mt-14 flex items-center gap-3 font-body text-body-sm tracking-widest text-text-muted"],
    hintLine: "h-px w-14 bg-linear-to-r from-accent to-accent-secondary",
  },
});

export type HeroSectionViewProps = ReturnType<typeof useHeroSection>;

export function HeroSectionView({
  sectionRef,
  roles,
  name,
  brand,
  tagline,
  content,
}: HeroSectionViewProps) {
  const styles = heroSection();

  return (
    <section ref={sectionRef} className={styles.root()} aria-label={content.ariaLabel}>
      <div className={styles.media()} aria-hidden="true">
        <img
          src={content.imageSrc}
          alt=""
          className={styles.image()}
          width={content.imageWidth}
          height={content.imageHeight}
          fetchPriority="high"
        />
        <div className={styles.shade()} />
        <div className={styles.photoFade()} />
      </div>
      <div className={styles.content()}>
        <div className={styles.copy()}>
          <div className={styles.roles()}>
            {roles.map((role) => (
              <span key={role} className={styles.role()}>
                {role}
              </span>
            ))}
          </div>
          <h1 className={styles.title()}>{name}</h1>
          <p className={styles.brand()}>{brand}</p>
          <p className={styles.tagline()}>{tagline}</p>
          <div className={styles.actions()}>
            <a
              href={contactWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary()}
            >
              {content.ctaPrimaryLabel}
            </a>
            <a href={content.ctaSecondaryHref} className={styles.ctaSecondary()}>
              {content.ctaSecondaryLabel}
            </a>
          </div>
          <div className={styles.hint()} aria-hidden="true">
            <span className={styles.hintLine()} />
            {content.scrollHint}
          </div>
        </div>
      </div>
    </section>
  );
}
