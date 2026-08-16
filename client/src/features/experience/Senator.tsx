import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Senator = () => {
  const groupRef = useRef<THREE.Group>(null);

  const senator = useMemo(() => {
    const group = new THREE.Group();

    /*
     * MARBLE MATERIAL
     */

    const marbleMaterial =
      new THREE.MeshStandardMaterial({
        color: "#aaa39a",
        roughness: 0.9,
      });

    /*
     * HEAD
     */

    const headGeometry =
      new THREE.SphereGeometry(
        0.42,
        32,
        32,
      );

    const head = new THREE.Mesh(
      headGeometry,
      marbleMaterial,
    );

    head.castShadow = true;
    head.receiveShadow = true;

    group.add(head);

    /*
     * BODY
     */

    const bodyGeometry =
      new THREE.CapsuleGeometry(
        0.75,
        1.5,
        8,
        16,
      );

    const body = new THREE.Mesh(
      bodyGeometry,
      marbleMaterial,
    );

    body.position.set(0, -1, 0);
    body.castShadow = true;
    body.receiveShadow = true;

    group.add(body);

    /*
     * SHOULDERS
     */

    const shoulderGeometry =
      new THREE.BoxGeometry(
        1.7,
        0.5,
        0.8,
      );

    const shoulders = new THREE.Mesh(
      shoulderGeometry,
      marbleMaterial,
    );

    shoulders.position.set(0, -0.35, 0);
    shoulders.castShadow = true;

    group.add(shoulders);

    /*
     * POSITION
     */

    group.position.set(0, 2.1, -1.25);

    return group;
  }, []);

  /*
   * SUBTLE BREATHING / MOVEMENT
   */

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y =
      Math.sin(clock.getElapsedTime() * 0.35) *
      0.025;

    groupRef.current.position.y =
      2.1 +
      Math.sin(clock.getElapsedTime() * 0.6) *
        0.015;
  });

  return (
    <group ref={groupRef}>
      <primitive object={senator} />
    </group>
  );
};

export default Senator;