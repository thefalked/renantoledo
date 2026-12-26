import { useMemo } from "react";
import * as THREE from "three";

type ColumnConfig = {
  position: [number, number, number];
  height: number;
  radius: number;
};

const COLUMNS: ColumnConfig[] = [
  { position: [-4.2, 0.2, -6], height: 7.2, radius: 0.28 },
  { position: [-2.4, 0.1, -5.2], height: 6.6, radius: 0.24 },
  { position: [2.6, 0.15, -5.4], height: 6.8, radius: 0.25 },
  { position: [4.4, 0.25, -6.2], height: 7.4, radius: 0.3 },
  { position: [-3.4, -0.1, -8.4], height: 8, radius: 0.22 },
  { position: [3.6, -0.05, -8.6], height: 8.2, radius: 0.22 },
];

type PaperConfig = {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  opacity: number;
};

const PAPERS: PaperConfig[] = [
  { position: [-1.6, 0.8, -3.2], rotation: [0.2, 0.4, -0.08], size: [1.6, 2.1], opacity: 0.16 },
  { position: [1.8, 0.4, -2.6], rotation: [-0.15, -0.35, 0.1], size: [1.4, 1.9], opacity: 0.14 },
  { position: [0.2, 1.6, -4.4], rotation: [0.35, 0.1, 0.04], size: [1.8, 2.3], opacity: 0.1 },
];

export type ChamberGeometryProps = {
  columnCount: number;
  paperCount: number;
};

export function ChamberGeometry({ columnCount, paperCount }: ChamberGeometryProps) {
  const columns = useMemo(() => COLUMNS.slice(0, columnCount), [columnCount]);
  const papers = useMemo(() => PAPERS.slice(0, paperCount), [paperCount]);

  return (
    <>
      {columns.map((column) => (
        <mesh key={column.position.join(",")} position={column.position} frustumCulled>
          <cylinderGeometry args={[column.radius, column.radius * 1.08, column.height, 16]} />
          <meshStandardMaterial
            color="#1b2a22"
            roughness={0.72}
            metalness={0.18}
            emissive="#c6a56a"
            emissiveIntensity={0.04}
          />
        </mesh>
      ))}
      {papers.map((paper) => (
        <mesh
          key={paper.position.join(",")}
          position={paper.position}
          rotation={paper.rotation}
          frustumCulled
        >
          <planeGeometry args={paper.size} />
          <meshBasicMaterial
            color="#e8d7b0"
            transparent
            opacity={paper.opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
}
