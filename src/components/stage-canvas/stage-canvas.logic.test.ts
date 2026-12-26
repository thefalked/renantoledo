import { describe, expect, it } from "vite-plus/test";

import { shouldMountStageCanvas } from "./stage-canvas.logic";

describe("shouldMountStageCanvas", () => {
  it("stays off while the hero still fills the viewport", () => {
    expect(shouldMountStageCanvas(900, false)).toBe(false);
  });

  it("stays off while most of the hero is still on screen", () => {
    expect(shouldMountStageCanvas(840, false)).toBe(false);
  });

  it("mounts after the hero has left the viewport", () => {
    expect(shouldMountStageCanvas(40, false)).toBe(true);
  });

  it("stays off for an in-page anchor while the hero still covers the screen", () => {
    expect(shouldMountStageCanvas(900, true)).toBe(false);
  });

  it("turns off again when the hero covers the viewport", () => {
    expect(shouldMountStageCanvas(700, false)).toBe(false);
  });

  it("waits when the hero is not in the document yet", () => {
    expect(shouldMountStageCanvas(null, false)).toBe(false);
  });

  it("mounts for an in-page anchor before the hero exists", () => {
    expect(shouldMountStageCanvas(null, true)).toBe(true);
  });
});
