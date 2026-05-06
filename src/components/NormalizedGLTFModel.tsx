import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Box3, Vector3 } from 'three';

/** Max bounding-box dimension after centering; larger GLBs (e.g. marketplace downloads) scale down to match older series. */
const FIT_MAX_DIM = 2.5;

type Props = {
  url: string;
  /** Y rotation in radians — matches legacy Embroidered Dream viewer */
  rotationY?: number;
};

export function NormalizedGLTFModel({ url, rotationY = (-100 * Math.PI) / 180 }: Props) {
  const gltf = useGLTF(url, true);
  const prepared = useMemo(() => {
    const s = gltf.scene.clone(true);
    s.updateMatrixWorld(true);
    const box = new Box3().setFromObject(s);
    if (box.isEmpty()) return s;
    const center = new Vector3();
    box.getCenter(center);
    s.position.sub(center);
    s.updateMatrixWorld(true);
    const box2 = new Box3().setFromObject(s);
    const size = new Vector3();
    box2.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > FIT_MAX_DIM) {
      s.scale.setScalar(FIT_MAX_DIM / maxDim);
    }
    return s;
  }, [gltf.scene, url]);

  return (
    <group rotation={[0, rotationY, 0]}>
      <primitive object={prepared} dispose={null} />
    </group>
  );
}
