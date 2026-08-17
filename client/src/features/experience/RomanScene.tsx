import { Canvas } from "@react-three/fiber";

import RomanEnvironment from "./RomanEnvironment";
import SenatorModel from "./SenatorModel";

import CameraController from "./CameraController";
import SceneLighting from "./SceneLighting";
import CinematicEffects from "./CinematicEffects";
import TorchLights from "./TorchLights";
import TorchFlame from "./TorchFlame";
import { sceneConfig } from "./scene.config";

import type { SenateSection } from "./experience.types";
import ThroneModel from "./ThroneModel";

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

      

     <TorchLights />

     <TorchFlame
       position={[-4.5, 3, -1.5]}
      />

     <TorchFlame
       position={[4.5, 3, -1.5]}
      />

      <RomanEnvironment />

      <ThroneModel />

      <SenatorModel />

      <CameraController
        activeSection={activeSection}
      />

      <CinematicEffects />
    </Canvas>
  );
};

export default RomanScene;