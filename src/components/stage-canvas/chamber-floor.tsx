const floorVertex = /* glsl */ `
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const floorFragment = /* glsl */ `
  uniform vec2 uDais;
  varying vec3 vWorld;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 tile = mat2(0.7071, -0.7071, 0.7071, 0.7071) * vWorld.xz * 0.78;
    vec2 cell = floor(tile);
    float checker = mod(cell.x + cell.y, 2.0);
    vec2 edge = 0.5 - abs(fract(tile) - 0.5);
    float blur = fwidth(tile.x) + fwidth(tile.y);
    float joint = 1.0 - smoothstep(0.006, 0.006 + blur, min(edge.x, edge.y));

    float flow = noise(vWorld.xz * 1.3 + noise(vWorld.xz * 0.8) * 3.0 + checker * 9.0);
    float vein = 1.0 - smoothstep(0.0, 0.07, abs(flow - 0.5));

    vec3 color = mix(vec3(0.030, 0.050, 0.040), vec3(0.064, 0.096, 0.076), checker);
    color += vein * vec3(0.034, 0.040, 0.030);
    color = mix(color, vec3(0.20, 0.17, 0.11), joint * 0.45);

    float reach = length(vWorld.xz - uDais);
    float ring = max(
      1.0 - smoothstep(0.015, 0.035, abs(reach - 1.55)),
      1.0 - smoothstep(0.008, 0.024, abs(reach - 1.75))
    );
    color = mix(color, vec3(0.36, 0.30, 0.19), ring * 0.6);
    color *= 0.4 + 0.6 * smoothstep(0.85, 1.5, reach);

    float fade = smoothstep(17.0, 5.0, length(vWorld.xz));
    gl_FragColor = vec4(mix(vec3(0.039, 0.071, 0.055), color, fade), 1.0);
  }
`;

export type ChamberFloorProps = {
  position: [number, number, number];
  dais: [number, number];
};

export function ChamberFloor({ position, dais }: ChamberFloorProps) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[36, 36]} />
      <shaderMaterial
        vertexShader={floorVertex}
        fragmentShader={floorFragment}
        uniforms={{ uDais: { value: dais } }}
        toneMapped={false}
      />
    </mesh>
  );
}
