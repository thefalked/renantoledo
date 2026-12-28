import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

export function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(parts.map((part) => (part.index ? part.toNonIndexed() : part)));
}

export function box(
  width: number,
  height: number,
  depth: number,
  x = 0,
  y = 0,
  z = 0,
): THREE.BufferGeometry {
  return new THREE.BoxGeometry(width, height, depth).translate(x, y, z);
}

export function lathe(profile: [number, number][], segments: number): THREE.BufferGeometry {
  const points = profile.map(([radius, y]) => new THREE.Vector2(radius, y));
  return toCreasedNormals(new THREE.LatheGeometry(points, segments), Math.PI / 5);
}

/** Half-round moulding points for a lathe profile, from bottom to top. */
export function roll(radius: number, y: number, size: number): [number, number][] {
  return Array.from({ length: 7 }, (_, i) => {
    const angle = -Math.PI / 2 + (i / 6) * Math.PI;
    return [radius + Math.cos(angle) * size, y + Math.sin(angle) * size];
  });
}

export function extrude(shape: THREE.Shape, depth: number, bevel: number): THREE.BufferGeometry {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 1,
    curveSegments: 32,
  });
}
