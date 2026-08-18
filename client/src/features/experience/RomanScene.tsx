import { Canvas } from "@react-three/fiber";

import RomanEnvironment from "./RomanEnvironment";
import SenatorModel from "./SenatorModel";

import CameraController from "./CameraController";
import SceneLighting from "./SceneLighting";
import CinematicEffects from "./CinematicEffects";
import TorchLights from "./TorchLights";

import { sceneConfig } from "./scene.config";

import type { SenateSection } from "./experience.types";

import ThroneModel from "./ThroneModel";
import PillarModel from "./PillarModel";
import ChestModel from "./ChestModel";

interface RomanSceneProps {
  activeSection: SenateSection;
  onChestOpen: () => void;
}

const RomanScene = ({
  activeSection,
  onChestOpen,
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
      {/* BACKGROUND */}
      <color
        attach="background"
        args={[sceneConfig.colors.background]}
      />

      {/* ATMOSPHERE */}
      <fog
        attach="fog"
        args={[
          sceneConfig.colors.background,
          12,
          28,
        ]}
      />

      {/* LIGHTING */}
      <SceneLighting
        activeSection={activeSection}
      />

      <TorchLights />

      {/* ENVIRONMENT */}
      <RomanEnvironment />

      {/* CENTRAL THRONE */}
      <ThroneModel />

      <SenatorModel />

      {/* ROMAN PILLARS */}
      <PillarModel
        position={[-5.5, 0, -2.2]}
        scale={1}
      />

      <PillarModel
        position={[-3.7, 0, -2.2]}
        scale={1}
      />

      <PillarModel
        position={[3.7, 0, -2.2]}
        scale={1}
      />

      <PillarModel
        position={[5.5, 0, -2.2]}
        scale={1}
      />

      {/* INTERACTIVE CHEST */}
      <ChestModel
        onOpen={onChestOpen}
      />

      {/* CAMERA */}
      <CameraController
        activeSection={activeSection}
      />

      {/* CINEMATIC POST PROCESSING */}
      <CinematicEffects /> 
    </Canvas>
  );
};

export default RomanScene;