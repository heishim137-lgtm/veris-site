import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';

interface CubeSpec {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
}

const cubes: CubeSpec[] = [
  { position: [-2.4, 1.1, -1], rotation: [0.4, 0.6, 0], scale: 1.1, speed: 0.6 },
  { position: [2.1, -0.4, -2], rotation: [0.2, -0.5, 0.1], scale: 1.7, speed: 0.4 },
  { position: [0.4, -1.9, 0.5], rotation: [0.8, 0.2, 0.3], scale: 0.7, speed: 0.9 },
  { position: [3.2, 1.8, -3.5], rotation: [0.1, 0.3, 0.6], scale: 0.9, speed: 0.5 },
];

function FloatingCube({ spec }: { spec: CubeSpec }) {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime() * spec.speed;
    mesh.position.y = spec.position[1] + Math.sin(t) * 0.18;
    mesh.rotation.x = spec.rotation[0] + t * 0.15;
    mesh.rotation.y = spec.rotation[1] + t * 0.2;
  });

  return (
    <mesh ref={meshRef} position={spec.position} rotation={spec.rotation} scale={spec.scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#12161F" roughness={0.35} metalness={0.7} />
    </mesh>
  );
}

/** Gently tilts the whole group toward the pointer. */
function PointerRig({ children }: { children: ReactNode }) {
  const groupRef = useRef<Group>(null);

  useFrame(({ pointer }) => {
    const group = groupRef.current;
    if (!group) return;
    group.rotation.y += (pointer.x * 0.15 - group.rotation.y) * 0.05;
    group.rotation.x += (-pointer.y * 0.1 - group.rotation.x) * 0.05;
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function Geometry3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      className="absolute inset-0"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, -2, -3]} intensity={0.3} color="#B8FF36" />

      <PointerRig>
        {cubes.map((spec, index) => (
          <FloatingCube key={index} spec={spec} />
        ))}
      </PointerRig>
    </Canvas>
  );
}
