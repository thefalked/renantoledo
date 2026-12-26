import { tv } from "tailwind-variants";

import { contactWhatsAppHref, navItems, site } from "../../data/portfolio";
import type { useSiteHeader } from "./use-site-header";
import { siteHeaderContent } from "./site-header.content";

const siteHeader = tv({
  slots: {
    root: [
      "fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4",
      "px-5 py-4 transition-[background-color,backdrop-filter,border-color] duration-300 lg:px-10",
      "border-b border-transparent",
    ],
    rootScrolled: "border-border/40 bg-surface/92",
    brandLink: "flex items-center gap-3",
    logo: "h-12 w-auto max-w-[160px] object-contain lg:h-14",
    nav: "hidden items-center gap-6 xl:gap-8 lg:flex",
    link: [
      "font-display text-body-sm font-medium tracking-widest",
      "text-text-muted transition-colors hover:text-accent",
    ],
    actions: "flex items-center gap-3",
    whatsapp: [
      "hidden items-center justify-center rounded-stage-sm bg-accent px-4 py-2",
      "font-body text-body-sm font-semibold tracking-wide text-surface",
      "transition-colors hover:bg-accent-muted lg:inline-flex",
    ],
    menuBtn: "font-body text-body-sm text-accent lg:hidden",
  },
});

export type SiteHeaderViewProps = ReturnType<typeof useSiteHeader>;

export function SiteHeaderView({
  scrolled,
  onHomeClick,
  onNavClick,
  whatsappLabel,
}: SiteHeaderViewProps) {
  const styles = siteHeader();
  const contactHref = navItems.find((item) => item.id === "contato")?.href ?? "#contato";

  return (
    <header
      className={styles.root({
        className: scrolled ? styles.rootScrolled() : "",
      })}
    >
      <a href="/" className={styles.brandLink()} onClick={onHomeClick}>
        <img
          src={site.logoImage}
          alt={site.brand}
          className={styles.logo()}
          width={160}
          height={56}
        />
      </a>
      <nav className={styles.nav()} aria-label={siteHeaderContent.navAriaLabel}>
        {navItems.map((item) => (
          <a key={item.id} href={item.href} className={styles.link()} onClick={onNavClick}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className={styles.actions()}>
        <a
          href={contactWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsapp()}
        >
          {whatsappLabel}
        </a>
        <a href={contactHref} className={styles.menuBtn()} onClick={onNavClick}>
          {siteHeaderContent.mobileContactLabel}
        </a>
      </div>
    </header>
  );
}
