import Model from "../../components/three/Model";
import { romanAssets } from "./assets.config";

const ThroneModel = () => {
  return (
    <Model
      path={romanAssets.throne}
      position={[0, 2.3, -1.95]}
      rotation={[0, 0, 0]}
      scale={2.0}
    />
  );
};

export default ThroneModel;