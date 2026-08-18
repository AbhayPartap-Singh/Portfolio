import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Group } from "three";
import { useEffect } from "react";
interface ModelProps {
  path: string;

  position?: [
    number,
    number,
    number,
  ];

  rotation?: [
    number,
    number,
    number,
  ];

  scale?: number;

  onClick?: () => void;
}

const Model = ({
  path,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onClick,
}: ModelProps) => {
  const { scene } = useGLTF(path);

  const clonedScene = clone(scene) as Group;

  useEffect(() => {
  clonedScene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}, [clonedScene]);

  return (
    <primitive
      object={clonedScene}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={onClick}
    />
  );
};

export const preloadModel = (path: string) => {
  useGLTF.preload(path);
};

export default Model;