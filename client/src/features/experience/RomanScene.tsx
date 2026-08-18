import { Canvas } from "@react-three/fiber";

import RomanEnvironment from "./RomanEnvironment";
import SenatorModel from "./SenatorModel";

import CameraController from "./CameraController";
import SceneLighting from "./SceneLighting";
import CinematicEffects from "./CinematicEffects";
import TorchLights from "./TorchLights";
//import TorchFlame from "./TorchFlame";
import { sceneConfig } from "./scene.config";

import type { SenateSection } from "./experience.types";
import ThroneModel from "./ThroneModel";
import PillarModel from "./PillarModel";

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
    12,
    28,
  ]}
/>

      <SceneLighting
        activeSection={activeSection}
      />

      

     <TorchLights />

  

      <RomanEnvironment />

      <ThroneModel />

      <SenatorModel />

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

      <CameraController
        activeSection={activeSection}
      />

      <CinematicEffects />
    </Canvas>
  );
};

export default RomanScene;