import Model from "../../components/three/Model";
import { romanAssets } from "./assets.config";

interface PillarModelProps {
  position: [number, number, number];
  scale?: number;
}

const PillarModel = ({
  position,
  scale = 1.5,
}: PillarModelProps) => {
  return (
    <Model
      path={romanAssets.pillar}
      position={position}
      rotation={[0, 0, 0]}
      scale={scale}
    />
  );
};

export default PillarModel;