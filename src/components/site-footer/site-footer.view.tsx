import { tv } from "tailwind-variants";

import { contact, contactWhatsAppHref, site } from "../../data/portfolio";

const siteFooter = tv({
  slots: {
    root: "relative z-10 border-t border-border/50 bg-surface/50 px-5 py-12 backdrop-blur-xl lg:px-10",
    inner:
      "mx-auto flex max-w-content flex-col gap-6 lg:flex-row lg:items-center lg:justify-between",
    brand: "flex items-center gap-4",
    logo: "h-14 w-auto max-w-[180px] object-contain",
    copy: "text-body-sm text-text-muted",
    links: "flex flex-wrap gap-4 text-body-sm",
    link: "text-accent-muted hover:text-accent",
  },
});

export function SiteFooterView() {
  const styles = siteFooter();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.root()}>
      <div className={styles.inner()}>
        <div className={styles.brand()}>
          <img
            src={site.logoImage}
            alt={site.brand}
            className={styles.logo()}
            width={180}
            height={56}
          />
          <p className={styles.copy()}>
            &copy; {year} {site.brand}. OAB/MS 23.015.
          </p>
        </div>
        <div className={styles.links()}>
          <a href={contact.phoneHref} className={styles.link()}>
            {contact.phone}
          </a>
          <a
            href={contactWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link()}
          >
            WhatsApp
          </a>
          <a
            href={contact.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link()}
          >
            Instagram
          </a>
          <a href={site.domainHref} className={styles.link()}>
            {site.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
