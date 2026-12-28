import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  createBeamGeometry,
  createPanGeometry,
  createPedestalGeometry,
  createStandGeometry,
  panAnchor,
  PIVOT_HEIGHT,
} from "./scales-geometry";

export type JusticeScalesProps = {
  position: [number, number, number];
  brass: THREE.Material;
  marble: THREE.Material;
};

export function JusticeScales({ position, brass, marble }: JusticeScalesProps) {
  const balance = useRef<THREE.Group>(null);
  const beam = useRef<THREE.Mesh>(null);
  const leftPan = useRef<THREE.Mesh>(null);
  const rightPan = useRef<THREE.Mesh>(null);

  const geometry = useMemo(
    () => ({
      pedestal: createPedestalGeometry(),
      stand: createStandGeometry(),
      beam: createBeamGeometry(),
      pan: createPanGeometry(),
    }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const tilt = Math.sin(t * 0.55) * 0.05;
    if (balance.current) {
      balance.current.rotation.y = Math.sin(t * 0.18) * 0.12;
    }
    if (beam.current) {
      beam.current.rotation.z = tilt;
    }
    leftPan.current?.position.set(...panAnchor(tilt, -1), 0);
    rightPan.current?.position.set(...panAnchor(tilt, 1), 0);
  });

  return (
    <group position={position}>
      <mesh geometry={geometry.pedestal} material={marble} />
      <mesh geometry={geometry.stand} material={brass} />
      <group ref={balance}>
        <mesh
          ref={beam}
          geometry={geometry.beam}
          material={brass}
          position={[0, PIVOT_HEIGHT, 0]}
        />
        <mesh
          ref={leftPan}
          geometry={geometry.pan}
          material={brass}
          position={[...panAnchor(0, -1), 0]}
        />
        <mesh
          ref={rightPan}
          geometry={geometry.pan}
          material={brass}
          position={[...panAnchor(0, 1), 0]}
        />
      </group>
    </group>
  );
}
