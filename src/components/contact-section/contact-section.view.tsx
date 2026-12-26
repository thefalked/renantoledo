import { tv } from "tailwind-variants";

import { SplitHeading } from "../split-heading";
import type { useContactSection } from "./use-contact-section";

const contactSection = tv({
  slots: {
    root: [
      "relative scroll-mt-20 border-t border-border/50 px-5 py-24",
      "bg-linear-to-b from-accent/5 via-transparent to-surface/80 lg:px-10 lg:py-32",
    ],
    inner: "mx-auto flex max-w-content flex-col items-start gap-8",
    intro: "max-w-xl text-body-lg text-text",
    details: "flex flex-col gap-2 text-body text-text",
    notes: "flex flex-col gap-2 text-body-sm text-text-muted",
    actions: "flex w-full flex-col gap-4 sm:flex-row sm:flex-wrap",
    primary: [
      "inline-flex items-center justify-center rounded-stage-sm px-8 py-4",
      "font-body text-body font-semibold tracking-wide",
      "bg-accent text-surface shadow-stage-card transition-all",
      "hover:bg-accent-muted hover:shadow-[0_0_32px_rgb(198_165_106/0.35)]",
    ],
    secondary: [
      "inline-flex items-center justify-center rounded-stage-sm",
      "px-8 py-4 font-body text-body-sm font-medium tracking-wide",
      "text-text-bright ring-1 ring-border/50 transition-colors",
      "hover:ring-accent hover:text-accent",
    ],
  },
});

export type ContactSectionViewProps = ReturnType<typeof useContactSection>;

export function ContactSectionView({
  sectionRef,
  contact,
  whatsappHref,
  content,
}: ContactSectionViewProps) {
  const styles = contactSection();

  return (
    <section
      id="contato"
      ref={sectionRef}
      className={styles.root()}
      aria-labelledby="contato-heading"
    >
      <div className={styles.inner()}>
        <SplitHeading lines={[...content.headingLines]} accentIndex={0} className="mb-2" />
        <h2 id="contato-heading" className="sr-only">
          {content.srHeading}
        </h2>
        <p data-reveal className={styles.intro()}>
          {content.intro}
        </p>
        <div data-reveal className={styles.details()}>
          <p>{contact.address}</p>
          <p>{contact.cep}</p>
          {contact.hours.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <ul data-reveal className={styles.notes()}>
          {contact.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <div data-reveal className={styles.actions()}>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary()}
          >
            {content.whatsappLabel}
          </a>
          <a href={contact.phoneHref} className={styles.secondary()}>
            {contact.phone}
          </a>
          <a
            href={contact.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary()}
          >
            {content.instagramLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
