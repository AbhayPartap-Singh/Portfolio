import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const TorchLights = () => {
  const leftLight =
    useRef<THREE.PointLight>(null);

  const rightLight =
    useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    const flicker =
      Math.sin(time * 7) * 0.7 +
      Math.sin(time * 13) * 0.35;

    if (leftLight.current) {
      leftLight.current.intensity =
        12 + flicker;
    }

    if (rightLight.current) {
      rightLight.current.intensity =
        12 + flicker * 0.8;
    }
  });

  return (
    <>
      <pointLight
        ref={leftLight}
        position={[-4.5, 3, -1.5]}
        color="#ff9d42"
        intensity={12}
        distance={7}
        decay={2}
      />

      <pointLight
        ref={rightLight}
        position={[4.5, 3, -1.5]}
        color="#ff9d42"
        intensity={12}
        distance={7}
        decay={2}
      />
    </>
  );
};

export default TorchLights;