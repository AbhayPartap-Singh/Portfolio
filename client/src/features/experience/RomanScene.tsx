import { Canvas } from "@react-three/fiber";

import RomanEnvironment from "./RomanEnvironment";
import Senator from "./Senator";
import Throne from "./Throne";
import CameraController from "./CameraController";
import SceneLighting from "./SceneLighting";
import { sceneConfig } from "./scene.config";

import type { SenateSection } from "./experience.types";

interface RomanSceneProps {
  activeSection: SenateSection;
}

const RomanScene = ({
  activeSection,
}: RomanSceneProps) => {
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

      <SceneLighting
        activeSection={activeSection}
      />

      

     

      <RomanEnvironment />

      <Throne />

      <Senator 
        activeSection={activeSection}
      />

      <CameraController
        activeSection={activeSection}
      />
    </Canvas>
  );
};

export default RomanScene;