import { describe, expect, it } from "vite-plus/test";

import { heroHasLeftViewport } from "./stage-canvas.logic";

describe("heroHasLeftViewport", () => {
  it("stays false while the hero still fills the viewport", () => {
    expect(heroHasLeftViewport(900, false)).toBe(false);
  });

  it("stays false while most of the hero is still on screen", () => {
    expect(heroHasLeftViewport(840, false)).toBe(false);
  });

  it("turns true after the hero has left the viewport", () => {
    expect(heroHasLeftViewport(40, false)).toBe(true);
  });

  it("stays false for an in-page anchor while the hero still covers the screen", () => {
    expect(heroHasLeftViewport(900, true)).toBe(false);
  });

  it("turns false again when the hero covers the viewport", () => {
    expect(heroHasLeftViewport(700, false)).toBe(false);
  });

  it("waits when the hero is not in the document yet", () => {
    expect(heroHasLeftViewport(null, false)).toBe(false);
  });

  it("turns true for an in-page anchor before the hero exists", () => {
    expect(heroHasLeftViewport(null, true)).toBe(true);
  });
});
