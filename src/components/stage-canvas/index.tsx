import { lazy, Suspense, useEffect, useState } from "react";

import { prefersReducedMotion } from "../../lib/lenis";
import { shouldMountStageCanvas } from "./stage-canvas.logic";

const StageCanvasView = lazy(() => import("./stage-canvas.view"));

function supportsWebgl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function readHeroBottom(): number | null {
  const hero = document.querySelector("main section");
  return hero ? hero.getBoundingClientRect().bottom : null;
}

/**
 * Fixed full-viewport 3D stage behind the page content.
 * WebGL stays off while the hero covers the screen, including after a scroll back up.
 */
export function StageCanvas() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !supportsWebgl()) {
      return;
    }

    let rafId = 0;

    const sync = () => {
      const show = shouldMountStageCanvas(readHeroBottom(), window.location.hash.length > 1);
      setActive((current) => (current === show ? current : show));
      if (show) {
        setMounted(true);
      }
    };

    const watchHero = () => {
      const hero = document.querySelector("main section");
      if (!hero) {
        rafId = requestAnimationFrame(watchHero);
        return;
      }
      sync();
    };

    watchHero();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("hashchange", sync);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  if (!mounted) {
    return <div className="stage-backdrop-static fixed inset-0 -z-10" aria-hidden="true" />;
  }

  return (
    <Suspense
      fallback={<div className="stage-backdrop-static fixed inset-0 -z-10" aria-hidden="true" />}
    >
      <StageCanvasView active={active} />
    </Suspense>
  );
}
