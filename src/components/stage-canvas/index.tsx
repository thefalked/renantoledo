import { lazy, Suspense, useEffect, useState } from "react";

import { prefersReducedMotion } from "../../lib/lenis";

const StageCanvasView = lazy(() => import("./stage-canvas.view"));

function supportsWebgl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed full-viewport 3D stage behind the page content. */
export function StageCanvas() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !supportsWebgl()) {
      return;
    }
    setEnabled(true);
  }, []);

  if (!enabled) {
    return (
      <div className="stage-backdrop-static fixed inset-x-0 top-0 -z-10 h-lvh" aria-hidden="true" />
    );
  }

  return (
    <Suspense
      fallback={
        <div
          className="stage-backdrop-static fixed inset-x-0 top-0 -z-10 h-lvh"
          aria-hidden="true"
        />
      }
    >
      <StageCanvasView />
    </Suspense>
  );
}
