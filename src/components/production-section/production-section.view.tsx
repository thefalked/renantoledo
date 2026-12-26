import type { SyntheticEvent } from "react";
import { tv } from "tailwind-variants";

import { SplitHeading } from "../split-heading";
import type { useProductionSection } from "./use-production-section";

function youtubeThumb(id: string, quality: "maxresdefault" | "sddefault" | "hqdefault") {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

function videoPoster(
  item: { youtubeId: string; poster?: string },
  quality: "maxresdefault" | "sddefault" | "hqdefault",
) {
  return item.poster ?? youtubeThumb(item.youtubeId, quality);
}

function fallbackPoster(event: SyntheticEvent<HTMLImageElement>, youtubeId: string) {
  const img = event.currentTarget;
  if (img.src.includes("maxresdefault")) {
    img.src = youtubeThumb(youtubeId, "sddefault");
    return;
  }
  if (img.src.includes("sddefault")) {
    img.src = youtubeThumb(youtubeId, "hqdefault");
  }
}

const productionSection = tv({
  slots: {
    root: "relative scroll-mt-20 border-t border-border/50 px-5 py-24 lg:px-10 lg:py-32",
    inner: "mx-auto max-w-content",
    intro: "mt-6 mb-10 max-w-2xl text-body-lg text-text",
    article: "stage-panel mb-10 px-6 py-6",
    articleTitle: "font-display text-display-md text-text-bright",
    articleMeta: "mt-2 text-body-sm text-text-muted",
    articleSummary: "mt-4 max-w-2xl text-body text-text",
    articleLink: [
      "mt-5 inline-flex font-body text-body-sm font-medium tracking-wide text-accent",
      "transition-colors hover:text-accent-muted",
    ],
    playerWrap: [
      "relative overflow-hidden rounded-stage aspect-video",
      "ring-1 ring-border/60 bg-surface-elevated/40",
    ],
    iframe: "h-full w-full",
    poster: [
      "group absolute inset-0 flex cursor-pointer items-center justify-center",
      "border-0 bg-transparent p-0 text-left",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset",
    ],
    posterImg: "absolute inset-0 h-full w-full object-cover",
    playBtn: [
      "relative z-10 inline-flex items-center justify-center rounded-stage-sm px-8 py-4",
      "bg-accent font-body text-body-sm font-semibold tracking-wide text-surface",
      "shadow-stage-card transition-all group-hover:bg-accent-muted",
    ],
    thumbs: "mt-6 grid grid-cols-2 gap-3",
    thumb: [
      "group relative overflow-hidden rounded-stage-sm text-left ring-1 ring-border/50",
      "transition-[box-shadow,opacity] hover:ring-accent/60",
    ],
    thumbActive: "ring-accent/80 shadow-[0_0_0_1px_rgb(198_165_106/0.35)]",
    thumbImg:
      "aspect-video w-full object-cover opacity-75 transition-opacity group-hover:opacity-100",
    thumbCaption: "px-3 py-2 text-body-sm text-text",
  },
});

export type ProductionSectionViewProps = ReturnType<typeof useProductionSection>;

export function ProductionSectionView({
  sectionRef,
  content,
  article,
  items,
  active,
  playing,
  selectVideo,
  startPlaying,
}: ProductionSectionViewProps) {
  const styles = productionSection();
  const posterSrc = videoPoster(active, "maxresdefault");
  const embedSrc = `https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`;

  return (
    <section
      id="producao"
      ref={sectionRef}
      className={styles.root()}
      aria-labelledby="producao-heading"
    >
      <div className={styles.inner()}>
        <SplitHeading lines={[...content.headingLines]} accentIndex={0} />
        <h2 id="producao-heading" className="sr-only">
          {content.srHeading}
        </h2>
        <p data-reveal className={styles.intro()}>
          {content.intro}
        </p>
        <article data-reveal className={styles.article()}>
          <h3 className={styles.articleTitle()}>{article.title}</h3>
          <p className={styles.articleMeta()}>
            {article.authors}. {article.venue}.
          </p>
          <p className={styles.articleSummary()}>{article.summary}</p>
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.articleLink()}
          >
            {content.articleLabel}
          </a>
        </article>
        <div data-reveal className={styles.playerWrap()}>
          {playing ? (
            <iframe
              className={styles.iframe()}
              src={embedSrc}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.poster()}
              onClick={startPlaying}
              aria-label={content.playLabel}
            >
              <img
                src={posterSrc}
                alt=""
                className={styles.posterImg()}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  if (active.poster && !event.currentTarget.src.includes("ytimg.com")) {
                    event.currentTarget.src = youtubeThumb(active.youtubeId, "maxresdefault");
                    return;
                  }
                  fallbackPoster(event, active.youtubeId);
                }}
                onLoad={(event) => {
                  if (event.currentTarget.naturalWidth < 320) {
                    fallbackPoster(event, active.youtubeId);
                  }
                }}
              />
              <span className={styles.playBtn()}>{content.playLabel}</span>
            </button>
          )}
        </div>
        <div data-reveal className={styles.thumbs()}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.thumb({
                className: item.youtubeId === active.youtubeId ? styles.thumbActive() : "",
              })}
              onClick={() => selectVideo(item.youtubeId)}
            >
              <img
                src={videoPoster(item, "sddefault")}
                alt={item.title}
                className={styles.thumbImg()}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.src = youtubeThumb(item.youtubeId, "hqdefault");
                }}
              />
              <p className={styles.thumbCaption()}>
                {item.title}. {item.date}.
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
