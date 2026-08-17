import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

const CinematicEffects = () => {
  return (
    <EffectComposer multisampling={4}>
      <Bloom
        intensity={0.35}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.4}
        mipmapBlur
      />

      <Vignette
        eskil={false}
        offset={0.25}
        darkness={0.65}
      />
    </EffectComposer>
  );
};

export default CinematicEffects;