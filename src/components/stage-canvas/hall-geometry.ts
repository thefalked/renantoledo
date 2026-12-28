import * as THREE from "three";

import { box, extrude, merge } from "./model-utils";

const ARCH_SPRING = 1;
const ARCH_INNER = 2.3;
const ARCH_OUTER = 2.72;

export function createEntablatureGeometry(width: number, bottom: number) {
  const dentilCount = Math.floor(width / 0.22);
  const dentils = Array.from({ length: dentilCount }, (_, i) =>
    box(0.11, 0.1, 0.12, (i - (dentilCount - 1) / 2) * 0.22, bottom + 0.59, 0.34),
  );

  return {
    stone: merge([
      box(width, 0.14, 0.62, 0, bottom + 0.07, 0),
      box(width, 0.12, 0.68, 0, bottom + 0.2, 0),
      box(width, 0.28, 0.58, 0, bottom + 0.4, 0),
      box(width, 0.08, 0.82, 0, bottom + 0.68, 0),
      box(width, 0.08, 0.94, 0, bottom + 0.76, 0),
    ]),
    relief: merge([box(width, 0.035, 0.04, 0, bottom + 0.27, 0.33), ...dentils]),
  };
}

export function createCeilingGeometry(height: number): THREE.BufferGeometry {
  return merge([
    box(20, 0.16, 12, 0, height, -6),
    ...[-5.6, -2.8, 0, 2.8, 5.6].map((x) => box(0.2, 0.2, 11.8, x, height - 0.16, -6)),
    ...[-1.6, -3.8, -6, -8.2].map((z) => box(20, 0.18, 0.2, 0, height - 0.15, z)),
  ]);
}

function createFrame(width: number, height: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, -height / 2);
  shape.lineTo(width / 2, -height / 2);
  shape.lineTo(width / 2, height / 2);
  shape.lineTo(-width / 2, height / 2);
  shape.closePath();

  const hole = new THREE.Path();
  const inset = 0.1;
  hole.moveTo(-width / 2 + inset, -height / 2 + inset);
  hole.lineTo(-width / 2 + inset, height / 2 - inset);
  hole.lineTo(width / 2 - inset, height / 2 - inset);
  hole.lineTo(width / 2 - inset, -height / 2 + inset);
  hole.closePath();
  shape.holes.push(hole);

  return extrude(shape, 0.05, 0.025);
}

export function createWallPanelGeometry(floor: number): THREE.BufferGeometry {
  const panels = [-8.7, -6.5, -4.3, 4.3, 6.5, 8.7].flatMap((x) => [
    createFrame(1.7, 3.6).translate(x, floor + 3.55, 0),
    createFrame(1.7, 0.95).translate(x, floor + 0.75, 0),
  ]);

  return merge([
    ...panels,
    box(22, 0.1, 0.16, 0, floor + 1.45, 0.05),
    box(22, 0.22, 0.14, 0, floor + 0.11, 0.04),
    box(22, 0.16, 0.22, 0, floor + 5.75, 0.08),
  ]);
}

function createHalfRing(inner: number, outer: number, depth: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, Math.PI, false);
  shape.absarc(0, 0, inner, Math.PI, 0, true);
  shape.closePath();
  return extrude(shape, depth, 0.025).translate(0, ARCH_SPRING, 0);
}

export function createArchNicheGeometry(floor: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-ARCH_INNER, floor);
  shape.lineTo(ARCH_INNER, floor);
  shape.lineTo(ARCH_INNER, ARCH_SPRING);
  shape.absarc(0, ARCH_SPRING, ARCH_INNER, 0, Math.PI, false);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 32);
}

export function createArchGeometry(floor: number) {
  const jambHeight = ARCH_SPRING - floor;
  const jambCenter = (ARCH_INNER + ARCH_OUTER) / 2;
  const jambs = [-jambCenter, jambCenter].flatMap((x) => [
    box(ARCH_OUTER - ARCH_INNER, jambHeight, 0.18, x, floor + jambHeight / 2, 0.09),
    ...[-0.11, 0, 0.11].map((offset) =>
      box(0.045, jambHeight - 0.8, 0.06, x + offset, floor + jambHeight / 2, 0.2),
    ),
    box(0.62, 0.16, 0.34, x, ARCH_SPRING - 0.08, 0.14),
    box(0.56, 0.36, 0.32, x, floor + 0.18, 0.13),
  ]);

  const keystone = new THREE.Shape();
  keystone.moveTo(-0.16, ARCH_SPRING + ARCH_INNER - 0.1);
  keystone.lineTo(0.16, ARCH_SPRING + ARCH_INNER - 0.1);
  keystone.lineTo(0.27, ARCH_SPRING + ARCH_OUTER + 0.1);
  keystone.lineTo(-0.27, ARCH_SPRING + ARCH_OUTER + 0.1);
  keystone.closePath();

  return {
    stone: merge([
      createHalfRing(ARCH_INNER + 0.14, ARCH_OUTER, 0.18),
      createHalfRing(ARCH_INNER, ARCH_INNER + 0.14, 0.09),
      extrude(keystone, 0.26, 0.025),
      ...jambs,
    ]),
    inlay: new THREE.TorusGeometry((ARCH_INNER + ARCH_OUTER) / 2, 0.022, 6, 64, Math.PI).translate(
      0,
      ARCH_SPRING,
      0.22,
    ),
  };
}
