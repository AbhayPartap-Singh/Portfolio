import { useMemo } from "react";
import * as THREE from "three";

const RomanEnvironment = () => {
  const environment = useMemo(() => {
    const group = new THREE.Group();

    /* MATERIALS */

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: "#35312b",
      roughness: 0.58,
    });

    const wallMaterial = new THREE.MeshStandardMaterial({
      color: "#171512",
      roughness: 0.8,
    });

    /*
      These materials are still used by the ceremonial dais.
       The old pillar material is no longer needed 
       replacing the procedural pillars with the GLB model.
     */
/*
 * PROCEDURAL MARBLE TEXTURE
 */

const marbleCanvas = document.createElement("canvas");

marbleCanvas.width = 512;
marbleCanvas.height = 512;

const marbleContext =
  marbleCanvas.getContext("2d");

if (!marbleContext) {
  throw new Error("Could not create marble texture");
}

marbleContext.fillStyle = "#3b3935";
marbleContext.fillRect(
  0,
  0,
  512,
  512,
);

/* Subtle stone variation */

for (let i = 0; i < 1800; i++) {
  const x = Math.random() * 512;
  const y = Math.random() * 512;

  const brightness =
    45 + Math.random() * 25;

  marbleContext.fillStyle =
    `rgba(${brightness}, ${brightness}, ${brightness - 4}, 0.035)`;

  marbleContext.fillRect(
    x,
    y,
    2,
    2,
  );
}

/* Marble veins */

marbleContext.strokeStyle =
  "rgba(180, 175, 165, 0.16)";

marbleContext.lineWidth = 1.2;

for (let i = 0; i < 12; i++) {
  marbleContext.beginPath();

  let x = Math.random() * 512;

  marbleContext.moveTo(x, 0);

  for (
    let y = 0;
    y <= 512;
    y += 32
  ) {
    x +=
      (Math.random() - 0.5) * 35;

    marbleContext.lineTo(
      x,
      y,
    );
  }

  marbleContext.stroke();
}

const marbleTexture =
  new THREE.CanvasTexture(
    marbleCanvas,
  );

marbleTexture.wrapS =
  THREE.RepeatWrapping;

marbleTexture.wrapT =
  THREE.RepeatWrapping;

marbleTexture.repeat.set(
  2,
  2,
);


  const darkMarbleMaterial =
  new THREE.MeshStandardMaterial({
    map: marbleTexture,
    color: "#77736b",
    roughness: 0.28,
    metalness: 0.02,
  });

const platformMaterial =
  new THREE.MeshStandardMaterial({
    color: "#292621",
    roughness: 0.42,
    metalness: 0.02,
  });

    /*
     
      FLOOR
     
     */

    const floorGeometry = new THREE.PlaneGeometry(24, 24);

    const floor = new THREE.Mesh(
      floorGeometry,
      floorMaterial,
    );

    floor.rotation.x = -Math.PI / 2;

    floor.position.set(
      0,
      -0.05,
      0,
    );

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

    wall.position.set(
      0,
      4,
      -3,
    );

    wall.receiveShadow = true;

    group.add(wall);

    /*
 * CENTRAL ROMAN ARCH
 */

const archMaterial = new THREE.MeshStandardMaterial({
  color: "#3f3b35",
  roughness: 0.48,
  metalness: 0.02,
});

/* Left pillar of arch */
const archLeft = new THREE.Mesh(
  new THREE.BoxGeometry(1.0, 5.2, 0.6),
  archMaterial
);

archLeft.position.set(-2.7, 2.6, -2.75);
archLeft.castShadow = true;
archLeft.receiveShadow = true;

group.add(archLeft);


/* Right pillar of arch */
const archRight = new THREE.Mesh(
  new THREE.BoxGeometry(1.0, 5.2, 0.6),
  archMaterial
);

archRight.position.set(2.7, 2.6, -2.75);
archRight.castShadow = true;
archRight.receiveShadow = true;

group.add(archRight);


 /*Arch top */
/*const archTop = new THREE.Mesh(
  new THREE.BoxGeometry(6.4, 1.0, 0.6),
  archMaterial
);

archTop.position.set(0, 5.0, -2.75);
archTop.castShadow = true;
archTop.receiveShadow = true;

group.add(archTop);"*/
/*
 * ROUND ROMAN ARCH
 */

const archShape = new THREE.Shape();

const outerRadius = 2.7;
const innerRadius = 2.15;
const archCenterY = 3.65;

/* Start at bottom-left of arch */
archShape.moveTo(-outerRadius, archCenterY);

/* Outer semicircle */
archShape.absarc(
  0,
  archCenterY,
  outerRadius,
  Math.PI,
  0,
  false
);

/* Move down the right side */
archShape.lineTo(innerRadius, archCenterY);

/* Inner semicircle */
archShape.absarc(
  0,
  archCenterY,
  innerRadius,
  0,
  Math.PI,
  true
);

/* Close */
archShape.lineTo(-outerRadius, archCenterY);

const archGeometry = new THREE.ExtrudeGeometry(
  archShape,
  {
    depth: 0.6,
    bevelEnabled: false,
  }
);

const arch = new THREE.Mesh(
  archGeometry,
  archMaterial
);

arch.position.set(0, 0, -2.75);

arch.castShadow = true;
arch.receiveShadow = true;

group.add(arch);

    /*
     
     * OLD PROCEDURAL ROMAN COLUMNS
     
     * DISABLED FOR NOW.
     *
     * We're replacing these primitive cylinders with the proper
     * pillar GLB you downloaded.
     *
     * Keeping this code commented instead of deleting it means
     * we can easily restore it if we need it later.
     */

    /*
    const columnPositions = [
      -5.5,
      -3.7,
      3.7,
      5.5,
    ];

    columnPositions.forEach((x) => {
      const columnGroup = new THREE.Group();

      columnGroup.position.set(
        x,
        2,
        -2.2,
      );

      // Column shaft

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

      // Column base

      const baseGeometry =
        new THREE.BoxGeometry(
          1.2,
          0.25,
          1.2,
        );

      const base = new THREE.Mesh(
        baseGeometry,
        darkMarbleMaterial,
      );

      base.position.set(
        0,
        -2.05,
        0,
      );

      base.castShadow = true;
      base.receiveShadow = true;

      columnGroup.add(base);

      // Column capital

      const capitalGeometry =
        new THREE.BoxGeometry(
          1.2,
          0.35,
          1.2,
        );

      const capital = new THREE.Mesh(
        capitalGeometry,
        darkMarbleMaterial,
      );

      capital.position.set(
        0,
        2.08,
        0,
      );

      capital.castShadow = true;
      capital.receiveShadow = true;

      columnGroup.add(capital);

      group.add(columnGroup);
    });
    */

    /*
    
     * CEREMONIAL ROMAN DAIS
     
     * The throne and goddess sit on this structure.
     */

    /*
    
     * MAIN FOUNDATION
     
     */

    const foundationGeometry = new THREE.BoxGeometry(
      8.5,
      0.36,
      4.2,
    );

    const foundation = new THREE.Mesh(
      foundationGeometry,
      platformMaterial,
    );

    foundation.position.set(
      0,
      0.18,
      -1.7,
    );

    foundation.castShadow = true;
    foundation.receiveShadow = true;

    group.add(foundation);

    /*
    
     * MIDDLE TIER
     
     */

    const middleTierGeometry = new THREE.BoxGeometry(
      7.6,
      0.28,
      3.6,
    );

    const middleTier = new THREE.Mesh(
      middleTierGeometry,
      darkMarbleMaterial,
    );

    middleTier.position.set(
      0,
      0.42,
      -1.7,
    );

    middleTier.castShadow = true;
    middleTier.receiveShadow = true;

    group.add(middleTier);

    /*
     
     UPPER CEREMONIAL PLATFORM
    
     */

    const upperPlatformGeometry = new THREE.BoxGeometry(
      6.8,
      0.22,
      2.8,
    );

    const upperPlatform = new THREE.Mesh(
      upperPlatformGeometry,
      platformMaterial,
    );

    upperPlatform.position.set(
      0,
      0.63,
      -1.85,
    );

    upperPlatform.castShadow = true;
    upperPlatform.receiveShadow = true;

    group.add(upperPlatform);

    /*
     * FRONT LOWER STEP  
     */

    const lowerStepGeometry = new THREE.BoxGeometry(
      6.8,
      0.2,
      0.55,
    );

    const lowerStep = new THREE.Mesh(
      lowerStepGeometry,
      darkMarbleMaterial,
    );

    lowerStep.position.set(
      0,
      0.10,
      0.35,
    );

    lowerStep.castShadow = true;
    lowerStep.receiveShadow = true;

    group.add(lowerStep);

    /*
     * FRONT UPPER STEP
     */

    const upperStepGeometry = new THREE.BoxGeometry(
      6.8,
      0.18,
      0.4,
    );

    const upperStep = new THREE.Mesh(
      upperStepGeometry,
      platformMaterial,
    );

    upperStep.position.set(
      0,
      0.25,
      0.02,
    );

    upperStep.castShadow = true;
    upperStep.receiveShadow = true;

    group.add(upperStep);

    /*
     * RETURN ENVIRONMENT
     */

    return group;
  }, []);

  return <primitive object={environment} />;
};

export default RomanEnvironment;