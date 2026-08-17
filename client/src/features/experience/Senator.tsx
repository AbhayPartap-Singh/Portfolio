

const Senator = () => {
  return (
    <group
      position={[0, 3.0, -1.45]}
      rotation={[0, 0, 0]}
    >
      {/* Head */}
      <mesh castShadow>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial
          color="#8a8275"
          roughness={0.85}
        />
      </mesh>

      {/* Neck */}
      <mesh
        position={[0, -0.32, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.12, 0.14, 0.2, 20]} />
        <meshStandardMaterial
          color="#8a8275"
          roughness={0.85}
        />
      </mesh>

      {/* Torso / Toga */}
      <mesh
        position={[0, -0.72, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[0.42, 0.58, 0.85, 32]}
        />
        <meshStandardMaterial
          color="#d0c8b8"
          roughness={0.9}
        />
      </mesh>

      {/* Left arm */}
      <mesh
        position={[-0.42, -0.7, 0]}
        rotation={[0, 0, -0.35]}
        castShadow
      >
        <capsuleGeometry args={[0.13, 0.55, 8, 16]} />
        <meshStandardMaterial
          color="#8a8275"
          roughness={0.85}
        />
      </mesh>

      {/* Right arm */}
      <mesh
        position={[0.42, -0.7, 0]}
        rotation={[0, 0, 0.35]}
        castShadow
      >
        <capsuleGeometry args={[0.13, 0.55, 8, 16]} />
        <meshStandardMaterial
          color="#8a8275"
          roughness={0.85}
        />
      </mesh>

      {/* Legs / seated robes */}
      <mesh
        position={[-0.2, -1.2, 0.05]}
        castShadow
      >
        <cylinderGeometry args={[0.25, 0.32, 0.75, 24]} />
        <meshStandardMaterial
          color="#c6bdad"
          roughness={0.9}
        />
      </mesh>

      <mesh
        position={[0.2, -1.2, 0.05]}
        castShadow
      >
        <cylinderGeometry args={[0.25, 0.32, 0.75, 24]} />
        <meshStandardMaterial
          color="#c6bdad"
          roughness={0.9}
        />
      </mesh>
    </group>
  );
};

export default Senator;