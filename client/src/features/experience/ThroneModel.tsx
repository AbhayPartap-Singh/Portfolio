import Model from "../../components/three/Model";
import { romanAssets } from "./assets.config";

const ThroneModel = () => {
  return (
    <Model
      path={romanAssets.throne}
      position={[0, 2.0, -2.0]}
      rotation={[0, 0, 0]}
      scale={1.5}
    />
  );
};

export default ThroneModel;