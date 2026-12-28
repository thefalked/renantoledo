import * as THREE from "three";

import { createBrassReflection, createMarbleTexture } from "./chamber-textures";

export function createChamberMaterials() {
  const marble = createMarbleTexture();
  const reflection = createBrassReflection();

  return {
    shaft: new THREE.MeshStandardMaterial({
      color: "#587765",
      map: marble,
      roughness: 0.38,
      metalness: 0.15,
      emissive: "#1f3328",
      emissiveIntensity: 0.3,
    }),
    gilt: new THREE.MeshStandardMaterial({
      color: "#7f6c45",
      envMap: reflection,
      roughness: 0.46,
      metalness: 0.75,
      emissive: "#c6a56a",
      emissiveIntensity: 0.03,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: "#c6a56a",
      envMap: reflection,
      envMapIntensity: 1.2,
      roughness: 0.3,
      metalness: 0.85,
      emissive: "#c6a56a",
      emissiveIntensity: 0.1,
    }),
    stone: new THREE.MeshStandardMaterial({
      color: "#243429",
      roughness: 0.72,
      metalness: 0.12,
    }),
    relief: new THREE.MeshStandardMaterial({
      color: "#57634f",
      roughness: 0.6,
      metalness: 0.2,
      emissive: "#c6a56a",
      emissiveIntensity: 0.025,
    }),
    wall: new THREE.MeshStandardMaterial({ color: "#14221a", roughness: 0.9 }),
    niche: new THREE.MeshStandardMaterial({ color: "#0d1612", roughness: 0.95 }),
  };
}
