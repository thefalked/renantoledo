import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

import { box, lathe, merge, roll } from "./model-utils";

export const COLUMN_RADIUS = 0.28;

const FLUTES = 20;
const SEGMENTS_PER_FLUTE = 6;
const FLUTE_DEPTH = 0.13;
const BASE_HEIGHT = 0.62;
const CAPITAL_HEIGHT = 0.52;

function createShaft(bottom: number, top: number): THREE.BufferGeometry {
  const height = top - bottom;
  const geometry = new THREE.CylinderGeometry(1, 1, height, FLUTES * SEGMENTS_PER_FLUTE, 32, true);
  const position = geometry.attributes.position;

  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    const t = y / height + 0.5;
    const angle = Math.atan2(position.getZ(i), position.getX(i));
    const turns = (angle / (Math.PI * 2)) * FLUTES;
    const groove = Math.abs(Math.sin(turns * Math.PI));
    const ends =
      THREE.MathUtils.smoothstep(t, 0.02, 0.07) * (1 - THREE.MathUtils.smoothstep(t, 0.93, 0.98));
    const taper = COLUMN_RADIUS * (1.04 - 0.16 * t * t);
    const radius = taper * (1 - FLUTE_DEPTH * groove * ends);
    position.setXYZ(i, Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  }

  geometry.translate(0, bottom + height / 2, 0);
  return toCreasedNormals(geometry, Math.PI / 6);
}

function createBase(): THREE.BufferGeometry {
  const r = COLUMN_RADIUS;
  const profile: [number, number][] = [
    [0, 0.16],
    ...roll(r * 1.26, 0.25, 0.09),
    [r * 1.14, 0.36],
    [r * 1.1, 0.42],
    [r * 1.14, 0.47],
    ...roll(r * 1.14, 0.53, 0.055),
    [r * 1.08, 0.59],
    [r * 1.08, BASE_HEIGHT],
    [0, BASE_HEIGHT],
  ];
  return merge([box(r * 3.1, 0.16, r * 3.1, 0, 0.08, 0), lathe(profile, 40)]);
}

function createSpiral(centerX: number, centerY: number, z: number, side: number) {
  const points = Array.from({ length: 40 }, (_, i) => {
    const t = i / 39;
    const angle = Math.PI / 2 - t * Math.PI * 4.2;
    const radius = 0.15 * (1 - t * 0.85);
    return new THREE.Vector3(
      centerX + side * Math.cos(angle) * radius,
      centerY + Math.sin(angle) * radius,
      z,
    );
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 48, 0.017, 5);
}

function createCapital(top: number): THREE.BufferGeometry {
  const r = COLUMN_RADIUS;
  const start = top - CAPITAL_HEIGHT;
  const scrollY = top - 0.29;
  const depth = r * 2.3;
  const echinus: [number, number][] = [
    [0, start],
    ...roll(r * 0.9, start + 0.03, 0.03),
    [r * 0.9, start + 0.12],
    [r * 1.02, start + 0.2],
    [r * 1.22, start + 0.28],
    [r * 1.22, start + 0.34],
    [0, start + 0.34],
  ];

  const volutes = [-1, 1].flatMap((side) => {
    const x = side * r * 1.22;
    return [
      new THREE.CylinderGeometry(0.16, 0.16, depth, 24)
        .rotateX(Math.PI / 2)
        .translate(x, scrollY, 0),
      createSpiral(x, scrollY, depth / 2 + 0.008, side),
      createSpiral(x, scrollY, -depth / 2 - 0.008, side),
    ];
  });

  return merge([
    lathe(echinus, 40),
    ...volutes,
    box(r * 2.4, 0.11, depth * 0.96, 0, top - 0.19, 0),
    box(r * 3.3, 0.06, r * 3, 0, top - 0.11, 0),
    box(r * 3.6, 0.08, r * 3.3, 0, top - 0.04, 0),
  ]);
}

/** One fluted column that stands on y = 0 and ends at y = height. */
export function createColumnGeometry(height: number) {
  return {
    shaft: createShaft(BASE_HEIGHT, height - CAPITAL_HEIGHT),
    trim: merge([createBase(), createCapital(height)]),
  };
}
