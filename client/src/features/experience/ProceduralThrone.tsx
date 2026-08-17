import { useMemo } from "react";
import * as THREE from "three";

const Throne = () => {
  const throne = useMemo(() => {
    const group = new THREE.Group();

    /*
     * MATERIALS
     */

    const woodMaterial = new THREE.MeshStandardMaterial({
      color: "#4b3324",
      roughness: 0.55,
    });

    const bronzeMaterial = new THREE.MeshStandardMaterial({
      color: "#8a6841",
      metalness: 0.55,
      roughness: 0.4,
    });

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: "#c5a15a",
      metalness: 0.8,
      roughness: 0.25,
    });

    /*
     * SEAT
     */

    const seatGeometry = new THREE.BoxGeometry(
      2.5,
      0.5,
      1.8,
    );

    const seat = new THREE.Mesh(
      seatGeometry,
      woodMaterial,
    );

    seat.castShadow = true;
    seat.receiveShadow = true;

    group.add(seat);

    /*
     * BACK
     */

    const backGeometry = new THREE.BoxGeometry(
      2.7,
      3.1,
      0.45,
    );

    const back = new THREE.Mesh(
      backGeometry,
      woodMaterial,
    );

    back.position.set(0, 1.8, 0.45);
    back.castShadow = true;
    back.receiveShadow = true;

    group.add(back);

    /*
     * LEFT ARM
     */

    const armGeometry = new THREE.BoxGeometry(
      0.35,
      1.2,
      1.8,
    );

    const leftArm = new THREE.Mesh(
      armGeometry,
      bronzeMaterial,
    );

    leftArm.position.set(-1.35, 1.1, 0);
    leftArm.castShadow = true;

    group.add(leftArm);

    /*
     * RIGHT ARM
     */

    const rightArm = new THREE.Mesh(
      armGeometry,
      bronzeMaterial,
    );

    rightArm.position.set(1.35, 1.1, 0);
    rightArm.castShadow = true;

    group.add(rightArm);

    /*
     * TOP ORNAMENT
     */

    const ornamentGeometry =
      new THREE.CylinderGeometry(
        0.6,
        0.8,
        0.25,
        32,
      );

    const ornament = new THREE.Mesh(
      ornamentGeometry,
      goldMaterial,
    );

    ornament.position.set(0, 3.45, 0.35);
    ornament.castShadow = true;

    group.add(ornament);

    /*
     * POSITION
     */

    group.position.set(0, 0.7, -1.8);

    return group;
  }, []);

  return <primitive object={throne} />;
};

export default Throne;