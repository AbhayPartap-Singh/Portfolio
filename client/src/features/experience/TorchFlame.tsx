import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface TorchFlameProps {
  position: [number, number, number];
}

const TorchFlame = ({
  position,
}: TorchFlameProps) => {
  const meshRef =
    useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    const scale =
      1 +
      Math.sin(time * 8) * 0.08;

    meshRef.current.scale.set(
      scale,
      scale * 1.25,
      scale,
    );
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
    >
      <sphereGeometry
        args={[0.18, 16, 16]}
      />

      <meshBasicMaterial
        color="#ff9d42"
        toneMapped={false}
      />
    </mesh>
  );
};

export default TorchFlame;