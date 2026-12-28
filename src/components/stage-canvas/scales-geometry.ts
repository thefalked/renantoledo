import * as THREE from "three";

import { extrude, lathe, merge, roll } from "./model-utils";

export const PIVOT_HEIGHT = 3;
export const BEAM_HALF_LENGTH = 1.25;

const PAN_DROP = 1.2;
const PAN_RADIUS = 0.46;
const LINK_SPACING = 0.056;

export function panAnchor(tilt: number, side: -1 | 1): [number, number] {
  return [
    side * BEAM_HALF_LENGTH * Math.cos(tilt),
    PIVOT_HEIGHT + side * BEAM_HALF_LENGTH * Math.sin(tilt),
  ];
}

export function createPedestalGeometry(): THREE.BufferGeometry {
  return lathe(
    [
      [0, 0],
      [1.02, 0],
      [1.02, 0.14],
      [0.8, 0.14],
      [0.8, 0.28],
      [0.58, 0.3],
      [0.5, 0.38],
      [0.46, 0.4],
      [0.46, 0.84],
      [0.52, 0.86],
      [0.6, 0.94],
      [0.6, 1],
      [0, 1],
    ],
    8,
  );
}

export function createStandGeometry(): THREE.BufferGeometry {
  return lathe(
    [
      [0, 1],
      [0.4, 1],
      [0.4, 1.05],
      ...roll(0.31, 1.09, 0.04),
      [0.2, 1.14],
      [0.11, 1.23],
      [0.072, 1.36],
      ...roll(0.075, 1.45, 0.05),
      [0.058, 1.57],
      [0.045, 2.72],
      ...roll(0.05, 2.79, 0.035),
      [0.046, 2.86],
      [0.075, 2.94],
      [0.075, 3.08],
      [0.038, 3.14],
      ...roll(0.045, 3.23, 0.055),
      [0.028, 3.31],
      [0, 3.46],
    ],
    32,
  );
}

/** Beam centred on the pivot, so it can tilt around z. */
export function createBeamGeometry(): THREE.BufferGeometry {
  const length = BEAM_HALF_LENGTH;
  const shape = new THREE.Shape();
  shape.moveTo(-length, 0.02);
  shape.quadraticCurveTo(-length * 0.45, 0.025, 0, 0.11);
  shape.quadraticCurveTo(length * 0.45, 0.025, length, 0.02);
  shape.lineTo(length, -0.02);
  shape.quadraticCurveTo(0, -0.09, -length, -0.02);
  shape.closePath();

  return merge([
    extrude(shape, 0.05, 0.012).translate(0, 0, -0.025),
    new THREE.CylinderGeometry(0.11, 0.11, 0.18, 24).rotateX(Math.PI / 2),
    new THREE.TorusGeometry(0.075, 0.012, 6, 24).translate(0, 0, 0.095),
    ...[-length, length].map((x) => new THREE.SphereGeometry(0.052, 12, 10).translate(x, 0, 0)),
  ]);
}

function createChain(from: THREE.Vector3, to: THREE.Vector3): THREE.BufferGeometry[] {
  const direction = to.clone().sub(from);
  const count = Math.round(direction.length() / LINK_SPACING);
  direction.normalize();
  const align = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
  const length = from.distanceTo(to);

  return Array.from({ length: count }, (_, i) => {
    const at = from.clone().addScaledVector(direction, ((i + 0.5) / count) * length);
    return new THREE.TorusGeometry(0.024, 0.008, 4, 8)
      .scale(1, 1.55, 1)
      .rotateY((i % 2) * (Math.PI / 2))
      .applyQuaternion(align)
      .translate(at.x, at.y, at.z);
  });
}

/** Hook, three chains and a dish. The hook is at the origin. */
export function createPanGeometry(): THREE.BufferGeometry {
  const hook = new THREE.Vector3(0, -0.08, 0);
  const rimY = -PAN_DROP + 0.04;
  const chains = [0, 1, 2].flatMap((i) => {
    const angle = Math.PI / 2 + (i * Math.PI * 2) / 3;
    const end = new THREE.Vector3(Math.cos(angle) * PAN_RADIUS, rimY, Math.sin(angle) * PAN_RADIUS);
    return createChain(hook, end);
  });
  const dish = lathe(
    [
      [0, -0.13],
      [0.2, -0.115],
      [0.36, -0.075],
      [PAN_RADIUS, -0.01],
      [PAN_RADIUS + 0.03, 0.025],
      [PAN_RADIUS + 0.005, 0.04],
      [PAN_RADIUS - 0.035, 0.015],
      [0.33, -0.05],
      [0.18, -0.09],
      [0, -0.1],
    ],
    40,
  ).translate(0, -PAN_DROP, 0);

  return merge([
    new THREE.TorusGeometry(0.05, 0.013, 6, 16).translate(0, -0.035, 0),
    ...chains,
    dish,
  ]);
}
