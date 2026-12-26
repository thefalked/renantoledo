import { useEffect, useState } from "react";

const NOISE_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.6"/></svg>`,
);

function heroCoversViewport(): boolean {
  const hero = document.querySelector("main section");
  if (!hero) {
    return true;
  }
  return hero.getBoundingClientRect().bottom > 64;
}

/** Fixed film-grain layer above the 3D stage. Hidden while the hero covers the screen. */
export function GrainOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let observer: IntersectionObserver | null = null;

    const sync = () => {
      setVisible(!heroCoversViewport());
    };

    const watchHero = () => {
      const hero = document.querySelector("main section");
      if (!hero) {
        rafId = requestAnimationFrame(watchHero);
        return;
      }

      sync();
      observer = new IntersectionObserver(sync, { threshold: [0, 0.01, 0.1] });
      observer.observe(hero);
      window.addEventListener("scroll", sync, { passive: true });
    };

    watchHero();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 opacity-[0.04] contain-strict"
      style={{ backgroundImage: `url("data:image/svg+xml,${NOISE_SVG}")` }}
    />
  );
}
