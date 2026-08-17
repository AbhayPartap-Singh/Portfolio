import { useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Group } from "three";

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
}

const Model = ({
  path,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: ModelProps) => {
  const { scene } = useGLTF(path);

  const clonedScene = clone(scene) as Group;

  return (
    <primitive
      object={clonedScene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const preloadModel = (
  path: string,
) => {
  useGLTF.preload(path);
};

export default Model;