import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import { useEffect, useRef } from "react";

import * as THREE from "three";

import type { SenateSection } from "./experience.types";

interface CameraControllerProps {
  activeSection: SenateSection;
}

const CameraController = ({
  activeSection,
}: CameraControllerProps) => {
  const { camera } = useThree();

  const mouseX = useRef(0);
  const mouseY = useRef(0);

  const targetPosition =
    useRef(new THREE.Vector3());

  useEffect(() => {
    const handleMouseMove = (
      event: MouseEvent,
    ) => {
      mouseX.current =
        (event.clientX / window.innerWidth) * 2 -
        1;

      mouseY.current =
        (event.clientY / window.innerHeight) * 2 -
        1;
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove,
      );
    };
  }, []);

  useEffect(() => {
    switch (activeSection) {
      case "about":
        targetPosition.current.set(
          0,
          2.65,
          7.7,
        );
        break;

      case "projects":
        targetPosition.current.set(
          -0.8,
          2.45,
          7.5,
        );
        break;

      case "skills":
        targetPosition.current.set(
          0.8,
          2.45,
          7.5,
        );
        break;

      case "contact":
        targetPosition.current.set(
          0,
          2.1,
          8.5,
        );
        break;

      default:
        targetPosition.current.set(
          0,
          2.4,
          8,
        );
    }
  }, [activeSection]);

  useFrame(() => {
    const mouseOffsetX =
      mouseX.current * 0.25;

    const mouseOffsetY =
      -mouseY.current * 0.12;

    const desiredX =
      targetPosition.current.x +
      mouseOffsetX;

    const desiredY =
      targetPosition.current.y +
      mouseOffsetY;

    camera.position.x =
      THREE.MathUtils.lerp(
        camera.position.x,
        desiredX,
        0.04,
      );

    camera.position.y =
      THREE.MathUtils.lerp(
        camera.position.y,
        desiredY,
        0.04,
      );

    camera.position.z =
      THREE.MathUtils.lerp(
        camera.position.z,
        targetPosition.current.z,
        0.04,
      );

    camera.lookAt(0, 1.5, -1.5);
  });

  return null;
};

export default CameraController;