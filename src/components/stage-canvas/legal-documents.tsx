import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { createDocumentTexture } from "./chamber-textures";

type PaperConfig = {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  opacity: number;
  drift: number;
};

const PAPERS: PaperConfig[] = [
  {
    position: [-1.85, 1.3, -3.2],
    rotation: [0.12, 0.42, 0.1],
    size: [1.1, 1.47],
    opacity: 0.48,
    drift: 0.0,
  },
  {
    position: [1.9, -0.1, -2.8],
    rotation: [-0.15, -0.4, -0.12],
    size: [1, 1.33],
    opacity: 0.44,
    drift: 1.4,
  },
  {
    position: [1.75, 2.2, -4.4],
    rotation: [0.3, -0.15, 0.08],
    size: [1.05, 1.4],
    opacity: 0.36,
    drift: 2.6,
  },
];

/** A sheet that bows along its width and lifts at one bottom corner. */
function createSheetGeometry(width: number, height: number): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(width, height, 12, 16);
  const position = geometry.attributes.position;
  const shade = new Float32Array(position.count * 3);

  for (let i = 0; i < position.count; i += 1) {
    const u = position.getX(i) / width;
    const v = position.getY(i) / height;
    const curl = Math.max(0, u - v - 0.55);
    position.setZ(i, u * u * 0.34 + v * v * 0.08 + curl * curl * 1.1);
    const light = THREE.MathUtils.clamp(0.9 - u * 0.3 + curl * 0.3, 0, 1);
    shade.fill(light, i * 3, i * 3 + 3);
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(shade, 3));
  return geometry;
}

export type LegalDocumentsProps = {
  count: number;
};

export function LegalDocuments({ count }: LegalDocumentsProps) {
  const group = useRef<THREE.Group>(null);
  const sheets = useMemo(
    () =>
      PAPERS.slice(0, count).map((paper, index) => ({
        ...paper,
        geometry: createSheetGeometry(...paper.size),
        texture: createDocumentTexture(index + 11),
      })),
    [count],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current?.children.forEach((child, index) => {
      const paper = sheets[index];
      if (!paper) {
        return;
      }
      child.position.y = paper.position[1] + Math.sin(t * 0.35 + paper.drift) * 0.08;
      child.rotation.z = paper.rotation[2] + Math.sin(t * 0.22 + paper.drift) * 0.04;
    });
  });

  return (
    <group ref={group}>
      {sheets.map((paper) => (
        <mesh
          key={paper.position.join(",")}
          geometry={paper.geometry}
          position={paper.position}
          rotation={paper.rotation}
        >
          <meshBasicMaterial
            map={paper.texture}
            vertexColors
            transparent
            opacity={paper.opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
