import { useMemo } from "react";
import * as THREE from "three";

import { ChamberFloor } from "./chamber-floor";
import { createChamberMaterials } from "./chamber-materials";
import { COLUMN_RADIUS, createColumnGeometry } from "./column-geometry";
import {
  createArchGeometry,
  createArchNicheGeometry,
  createCeilingGeometry,
  createEntablatureGeometry,
  createWallPanelGeometry,
} from "./hall-geometry";
import { JusticeScales } from "./justice-scales";
import { LegalDocuments } from "./legal-documents";

const FLOOR_Y = -2.35;
const CEILING_Y = 4.55;
const COLUMN_HEIGHT = 5.65;
const COLONNADE_Z = -5.9;
const WALL_Z = -9.6;
const SCALES_Z = -4.6;

type ColumnConfig = {
  x: number;
  radius: number;
};

const COLUMNS: ColumnConfig[] = [
  { x: -2.75, radius: 0.27 },
  { x: 2.75, radius: 0.27 },
  { x: -4.6, radius: 0.29 },
  { x: 4.6, radius: 0.29 },
  { x: -6.45, radius: 0.29 },
  { x: 6.45, radius: 0.29 },
];

export type ChamberGeometryProps = {
  columnCount: number;
  paperCount: number;
};

export function ChamberGeometry({ columnCount, paperCount }: ChamberGeometryProps) {
  const columns = useMemo(() => COLUMNS.slice(0, columnCount), [columnCount]);
  const materials = useMemo(() => createChamberMaterials(), []);
  const geometry = useMemo(
    () => ({
      column: createColumnGeometry(COLUMN_HEIGHT),
      entablature: createEntablatureGeometry(14.6, FLOOR_Y + COLUMN_HEIGHT),
      ceiling: createCeilingGeometry(CEILING_Y),
      panels: createWallPanelGeometry(FLOOR_Y),
      arch: createArchGeometry(FLOOR_Y),
      niche: createArchNicheGeometry(FLOOR_Y),
    }),
    [],
  );

  return (
    <>
      <ChamberFloor position={[0, FLOOR_Y, -3]} dais={[0, SCALES_Z]} />

      <mesh geometry={geometry.ceiling} material={materials.wall} />

      <mesh position={[0, (FLOOR_Y + CEILING_Y) / 2, WALL_Z - 0.1]} material={materials.wall}>
        <boxGeometry args={[22, CEILING_Y - FLOOR_Y, 0.2]} />
      </mesh>
      <group position={[0, 0, WALL_Z]}>
        <mesh geometry={geometry.panels} material={materials.relief} />
        <mesh geometry={geometry.niche} material={materials.niche} position={[0, 0, 0.02]} />
        <mesh geometry={geometry.arch.stone} material={materials.relief} />
        <mesh geometry={geometry.arch.inlay} material={materials.gilt} />
      </group>

      <group position={[0, 0, COLONNADE_Z]}>
        <mesh geometry={geometry.entablature.stone} material={materials.stone} />
        <mesh geometry={geometry.entablature.relief} material={materials.relief} />
        {columns.map((column) => {
          const spread = column.radius / COLUMN_RADIUS;
          return (
            <group key={column.x} position={[column.x, FLOOR_Y, 0]} scale={[spread, 1, spread]}>
              <mesh geometry={geometry.column.shaft} material={materials.shaft} />
              <mesh geometry={geometry.column.trim} material={materials.gilt} />
            </group>
          );
        })}
      </group>

      <JusticeScales
        position={[0, FLOOR_Y, SCALES_Z]}
        brass={materials.brass}
        marble={materials.shaft}
      />

      <LegalDocuments count={paperCount} />

      {[-1.8, 1.6].map((x, index) => (
        <mesh
          key={`shaft-${x}`}
          position={[x, 1.6, -4.2 - index * 0.6]}
          rotation={[0.18, 0, index === 0 ? 0.16 : -0.12]}
          frustumCulled
        >
          <coneGeometry args={[0.62, 7.4, 16, 1, true]} />
          <meshBasicMaterial
            color="#e8d7b0"
            transparent
            opacity={0.016}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
}
