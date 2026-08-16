import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import type { SenateSection } from "./experience.types";

interface SceneLightingProps {
  activeSection: SenateSection;
}

const SceneLighting = ({
  activeSection,
}: SceneLightingProps) => {
  const mainLight =
    useRef<THREE.DirectionalLight>(null);

  const warmLight =
    useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (!mainLight.current) return;
    if (!warmLight.current) return;

    let targetX = 4;
    let targetIntensity = 18;

    switch (activeSection) {
      case "about":
        targetX = 0;
        targetIntensity = 22;
        break;

      case "projects":
        targetX = -4;
        targetIntensity = 24;
        break;

      case "skills":
        targetX = 4;
        targetIntensity = 24;
        break;

      case "contact":
        targetX = 0;
        targetIntensity = 16;
        break;

      default:
        targetX = 4;
        targetIntensity = 18;
    }

    mainLight.current.position.x =
      THREE.MathUtils.lerp(
        mainLight.current.position.x,
        targetX,
        0.04,
      );

    warmLight.current.intensity =
      THREE.MathUtils.lerp(
        warmLight.current.intensity,
        targetIntensity,
        0.04,
      );
  });

  return (
    <>
      <ambientLight intensity={0.35} />

      <directionalLight
        ref={mainLight}
        position={[4, 8, 5]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <pointLight
        ref={warmLight}
        position={[0, 3.5, -0.5]}
        intensity={18}
        distance={8}
        color="#d8a85b"
      />
    </>
  );
};

export default SceneLighting;