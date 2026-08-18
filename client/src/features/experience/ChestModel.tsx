import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Model from "../../components/three/Model";

import { romanAssets } from "./assets.config";

interface ChestModelProps {
  onOpen: () => void;
}

const ChestModel = ({
  onOpen,
}: ChestModelProps) => {
  const [hovered, setHovered] = useState(false);
  const [glowing, setGlowing] = useState(false);

  const glowRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (!glowRef.current) return;

    if (glowing) {
      glowRef.current.intensity =
        0.8 +
        Math.sin(clock.elapsedTime * 4) * 0.2;
    } else {
      glowRef.current.intensity = 0;
    }
  });

  return (
    <group
      position={[0, 0, 0]}
      onClick={(event) => {
        event.stopPropagation();

        setGlowing(true);
        onOpen();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "";
      }}
    >

      {/* SMALL RADIANT GLOW — ONLY APPEARS AFTER CLICK */}
      <pointLight
        ref={glowRef}
        position={[0, 0.35, 1.5]}
        color="#ffd36a"
        intensity={0}
        distance={1.8}
        decay={2}
      />

      {/* SOFT SIDE RADIANCE */}
      {glowing && (
        <>
          <pointLight
            position={[-0.45, 0.3, 1.45]}
            color="#321f02"
            intensity={0.35}
            distance={1.2}
            decay={2}
          />

          <pointLight
            position={[0.45, 1.3, 1.45]}
            color="#d99b3d"
            intensity={0.85}
            distance={1.8}
            decay={2}
          />
        </>
      )}

      {/* CHEST — UNCHANGED */}
      <Model
        path={romanAssets.chest}
        position={[0, 0.002, 1.5]}
        rotation={[0, 0.5, 0]}
        scale={0.011}
      />

    </group>
  );
};

export default ChestModel;