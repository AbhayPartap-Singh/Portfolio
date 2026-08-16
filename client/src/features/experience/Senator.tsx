import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { SenateSection } from "./experience.types";

interface SenatorProps {
  activeSection: SenateSection;
}

const Senator = ({
  activeSection,
}: SenatorProps) => {
  const groupRef = useRef<THREE.Group>(null);

  const senator = useMemo(() => {
    const group = new THREE.Group();

    const marbleMaterial =
      new THREE.MeshStandardMaterial({
        color: "#aaa39a",
        roughness: 0.9,
      });

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.42,
        32,
        32,
      ),
      marbleMaterial,
    );

    head.castShadow = true;
    head.receiveShadow = true;

    group.add(head);

    // Body
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(
        0.75,
        1.5,
        8,
        16,
      ),
      marbleMaterial,
    );

    body.position.set(0, -1, 0);

    body.castShadow = true;
    body.receiveShadow = true;

    group.add(body);

    // Shoulders
    const shoulders = new THREE.Mesh(
      new THREE.BoxGeometry(
        1.7,
        0.5,
        0.8,
      ),
      marbleMaterial,
    );

    shoulders.position.set(
      0,
      -0.35,
      0,
    );

    shoulders.castShadow = true;

    group.add(shoulders);

    group.position.set(
      0,
      2.1,
      -1.25,
    );

    return group;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    let targetRotation = 0;

    switch (activeSection) {
      case "projects":
        targetRotation = 0.22;
        break;

      case "skills":
        targetRotation = -0.22;
        break;

      case "about":
        targetRotation = 0;
        break;

      case "contact":
        targetRotation = 0;
        break;

      default:
        targetRotation = 0;
    }

    groupRef.current.rotation.y =
      THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        0.05,
      );

    // Very subtle breathing movement
    groupRef.current.position.y =
      2.1 +
      Math.sin(
        clock.getElapsedTime() * 0.6,
      ) *
        0.012;
  });

  return (
    <group ref={groupRef}>
      <primitive object={senator} />
    </group>
  );
};

export default Senator;