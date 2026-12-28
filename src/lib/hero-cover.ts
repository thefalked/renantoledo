import { heroHasLeftViewport } from "../components/stage-canvas/stage-canvas.logic";

const HERO_COVER_CLASS = "hero-covering";

let covering = true;
let retainCount = 0;
let stopWatch: (() => void) | null = null;

function readHeroCovering(): boolean {
  const hero = document.querySelector("main section");
  const heroBottom = hero ? hero.getBoundingClientRect().bottom : null;
  return !heroHasLeftViewport(heroBottom, window.location.hash.length > 1);
}

function applyCovering(next: boolean): void {
  covering = next;
  document.documentElement.classList.toggle(HERO_COVER_CLASS, next);
}

function startWatch(): () => void {
  let rafId = 0;
  let frame = 0;

  const sync = () => {
    frame = 0;
    const next = readHeroCovering();
    if (next !== covering) {
      applyCovering(next);
    }
  };

  const schedule = () => {
    if (frame) {
      return;
    }
    frame = requestAnimationFrame(sync);
  };

  const watchHero = () => {
    if (!document.querySelector("main section")) {
      rafId = requestAnimationFrame(watchHero);
      return;
    }
    applyCovering(readHeroCovering());
  };

  watchHero();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);

  return () => {
    window.cancelAnimationFrame(rafId);
    window.cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
  };
}

export function retainHeroCoverWatch(): () => void {
  retainCount += 1;
  if (retainCount === 1) {
    stopWatch = startWatch();
  }

  return () => {
    retainCount = Math.max(0, retainCount - 1);
    if (retainCount === 0) {
      stopWatch?.();
      stopWatch = null;
    }
  };
}
