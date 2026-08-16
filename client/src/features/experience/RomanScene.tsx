import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import RomanEnvironment from "./RomanEnvironment";
import Senator from "./Senator";
import Throne from "./Throne";
import { sceneConfig } from "./scene.config";

const RomanScene = () => {
  return (
    <Canvas
      shadows
      camera={{
        position: sceneConfig.camera.position,
        fov: sceneConfig.camera.fov,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 2]}
    >
      <color
        attach="background"
        args={[sceneConfig.colors.background]}
      />

      <fog
        attach="fog"
        args={[
          sceneConfig.colors.background,
          8,
          20,
        ]}
      />

      {/* Ambient light */}
      <ambientLight intensity={0.35} />

      {/* Main directional light */}
      <directionalLight
        position={[4, 8, 5]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Warm light around the throne */}
      <pointLight
        position={[0, 3.5, -0.5]}
        intensity={18}
        distance={8}
        color="#d8a85b"
      />

      <RomanEnvironment />

      <Throne />

      <Senator />

      {/* Development controls */}
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={11}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
};

export default RomanScene;