import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

export default function MapCamera() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const get = useThree((state) => state.get);

  // The camera is a three.js object that R3F expects to be mutated; read it via
  // get() so it is not treated as immutable React state.
  useEffect(() => {
    const { camera: cam } = get();
    cam.left = -size.width / 2;
    cam.right = size.width / 2;
    cam.top = size.height / 2;
    cam.bottom = -size.height / 2;

    cam.position.set(0, 0, 100);

    // Do not reset camera.zoom here.
    // Let IndiaMap control the zoom.

    cam.updateProjectionMatrix();
  }, [camera, size, get]);

  return null;
}
