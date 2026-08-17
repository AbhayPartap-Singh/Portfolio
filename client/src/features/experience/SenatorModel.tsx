import Model from "../../components/three/Model";
import { romanAssets } from "./assets.config";

const SenatorModel = () => {
  return (
    <Model
      path={romanAssets.senator}
      position={[0, 2.3, -1.05]}
      rotation={[0, 0, 0]}
      scale={1.7}
    />
  );
};

export default SenatorModel;