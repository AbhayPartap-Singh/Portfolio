import { useMemo } from "react";
import * as THREE from "three";

const RomanEnvironment = () => {
  const environment = useMemo(() => {
    const group = new THREE.Group();

    /*
     * MATERIALS
     */
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: "#35312b",
      roughness: 0.58,
    });

    const wallMaterial = new THREE.MeshStandardMaterial({
      color: "#171512",
      roughness: 0.8,
    });

    const columnMaterial = new THREE.MeshStandardMaterial({
      color: "#756e63",
      roughness: 0.72,
    });

    const darkMarbleMaterial = new THREE.MeshStandardMaterial({
      color: "#514c45",
      roughness: 0.8,
    });

    const platformMaterial = new THREE.MeshStandardMaterial({
      color: "#403b34",
      roughness: 0.65,
    });

    /*
     * FLOOR
     */
    const floorGeometry = new THREE.PlaneGeometry(24, 24);

    const floor = new THREE.Mesh(
      floorGeometry,
      floorMaterial,
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.05, 0);
    floor.receiveShadow = true;

    group.add(floor);

    /*
     * BACK WALL
     */
    const wallGeometry = new THREE.BoxGeometry(
      18,
      8,
      0.4,
    );

    const wall = new THREE.Mesh(
      wallGeometry,
      wallMaterial,
    );

    wall.position.set(0, 4, -3);
    wall.receiveShadow = true;

    group.add(wall);

    /*
     * ROMAN COLUMNS
     */
    const columnPositions = [-5.5, -3.7, 3.7, 5.5];

    columnPositions.forEach((x) => {
      const columnGroup = new THREE.Group();

      columnGroup.position.set(x, 2, -2.2);

      /*
       * Column shaft
       */
      const columnGeometry =
        new THREE.CylinderGeometry(
          0.48,
          0.58,
          4,
          32,
        );

      const column = new THREE.Mesh(
        columnGeometry,
        columnMaterial,
      );

      column.castShadow = true;
      column.receiveShadow = true;

      columnGroup.add(column);

      /*
       * Column base
       */
      const baseGeometry = new THREE.BoxGeometry(
        1.2,
        0.25,
        1.2,
      );

      const base = new THREE.Mesh(
        baseGeometry,
        darkMarbleMaterial,
      );

      base.position.set(0, -2.05, 0);
      base.castShadow = true;
      base.receiveShadow = true;

      columnGroup.add(base);

      /*
       * Column capital
       */
      const capitalGeometry = new THREE.BoxGeometry(
        1.2,
        0.35,
        1.2,
      );

      const capital = new THREE.Mesh(
        capitalGeometry,
        darkMarbleMaterial,
      );

      capital.position.set(0, 2.08, 0);
      capital.castShadow = true;
      capital.receiveShadow = true;

      columnGroup.add(capital);

      group.add(columnGroup);
    });


    /*
 * CEREMONIAL ROMAN DAIS
 */

/* Main foundation */
const foundationGeometry = new THREE.BoxGeometry(
  8.5,
  0.36,
  4.2,
);

const foundation = new THREE.Mesh(
  foundationGeometry,
  platformMaterial,
);

foundation.position.set(0, 0.18, -1.7);
foundation.castShadow = true;
foundation.receiveShadow = true;

group.add(foundation);


/* Middle tier */
const middleTierGeometry = new THREE.BoxGeometry(
  7.6,
  0.28,
  3.6,
);

const middleTier = new THREE.Mesh(
  middleTierGeometry,
  darkMarbleMaterial,
);

middleTier.position.set(0, 0.42, -1.7);
middleTier.castShadow = true;
middleTier.receiveShadow = true;

group.add(middleTier);


/* Upper ceremonial platform */
const upperPlatformGeometry = new THREE.BoxGeometry(
  6.8,
  0.22,
  2.8,
);

const upperPlatform = new THREE.Mesh(
  upperPlatformGeometry,
  platformMaterial,
);

upperPlatform.position.set(0, 0.63, -1.85);
upperPlatform.castShadow = true;
upperPlatform.receiveShadow = true;

group.add(upperPlatform);


/* Front lower step */
const lowerStepGeometry = new THREE.BoxGeometry(
  6.8,
  0.2,
  0.55,
);

const lowerStep = new THREE.Mesh(
  lowerStepGeometry,
  darkMarbleMaterial,
);

lowerStep.position.set(0, 0.10, 0.35);
lowerStep.castShadow = true;
lowerStep.receiveShadow = true;

group.add(lowerStep);


/* Front upper step */
const upperStepGeometry = new THREE.BoxGeometry(
  6.8,
  0.18,
  0.4,
);

const upperStep = new THREE.Mesh(
  upperStepGeometry,
  platformMaterial,
);

upperStep.position.set(0, 0.25, 0.02);
upperStep.castShadow = true;
upperStep.receiveShadow = true;

group.add(upperStep);

    return group;
  }, []);

  return <primitive object={environment} />;
};

export default RomanEnvironment;