import * as THREE from "three";
import { describe, expect, it } from "vite-plus/test";

import { createColumnGeometry } from "./column-geometry";
import { BEAM_HALF_LENGTH, createPanGeometry, panAnchor, PIVOT_HEIGHT } from "./scales-geometry";

function bounds(geometry: THREE.BufferGeometry): THREE.Box3 {
  geometry.computeBoundingBox();
  return geometry.boundingBox as THREE.Box3;
}

describe("createColumnGeometry", () => {
  it("stands on the floor and ends at the requested height", () => {
    const { trim } = createColumnGeometry(5);

    expect(bounds(trim).min.y).toBeCloseTo(0);
    expect(bounds(trim).max.y).toBeCloseTo(5);
  });

  it("cuts flutes into the shaft", () => {
    const position = createColumnGeometry(5).shaft.attributes.position;
    const radii: number[] = [];
    for (let i = 0; i < position.count; i += 1) {
      if (Math.abs(position.getY(i) - 2.55) < 0.1) {
        radii.push(Math.hypot(position.getX(i), position.getZ(i)));
      }
    }

    expect(Math.max(...radii) - Math.min(...radii)).toBeGreaterThan(0.02);
  });
});

describe("scales", () => {
  it("keeps the two pans level when the beam is level", () => {
    expect(panAnchor(0, -1)).toEqual([-BEAM_HALF_LENGTH, PIVOT_HEIGHT]);
    expect(panAnchor(0, 1)).toEqual([BEAM_HALF_LENGTH, PIVOT_HEIGHT]);
  });

  it("raises one pan and lowers the other when the beam tilts", () => {
    expect(panAnchor(0.1, 1)[1]).toBeGreaterThan(PIVOT_HEIGHT);
    expect(panAnchor(0.1, -1)[1]).toBeLessThan(PIVOT_HEIGHT);
  });

  it("hangs the pan below its hook", () => {
    const box = bounds(createPanGeometry());

    expect(box.max.y).toBeLessThan(0.05);
    expect(box.min.y).toBeLessThan(-1);
  });
});
