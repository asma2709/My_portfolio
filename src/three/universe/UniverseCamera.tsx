import { useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type UniverseCameraFocus = {
  position: [number, number, number];
  lookAt: [number, number, number];
} | null;

type UniverseCameraProps = {
  roverPosRef: MutableRefObject<THREE.Vector3>;
  roverHeadingRef: MutableRefObject<number>;
  focusTarget: UniverseCameraFocus;
};

/**
 * Smooth third-person chase camera that follows the CyberRover across ASMA Island,
 * and smoothly glides into a focused close-up when inspecting a landmark or desk object.
 */
export function UniverseCamera({
  roverPosRef,
  roverHeadingRef,
  focusTarget,
}: UniverseCameraProps) {
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 6.5, 11));
  const currentLook = useRef(new THREE.Vector3(0, 0.6, 0));
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const aspect = size.width / Math.max(size.height, 1);
    const isPortrait = aspect < 1;

    if (focusTarget) {
      const zPullback = isPortrait ? 1.4 : 0;
      desiredPos.current.set(
        focusTarget.position[0],
        focusTarget.position[1],
        focusTarget.position[2] + zPullback
      );
      desiredLook.current.set(
        focusTarget.lookAt[0],
        focusTarget.lookAt[1],
        focusTarget.lookAt[2]
      );
    } else {
      const followDist = isPortrait ? 11.5 : 8.5;
      const followHeight = isPortrait ? 7.2 : 5.2;

      const pos = roverPosRef.current;
      const heading = roverHeadingRef.current;

      desiredPos.current.set(
        pos.x + Math.sin(heading) * followDist,
        pos.y + followHeight,
        pos.z + Math.cos(heading) * followDist
      );

      desiredLook.current.set(
        pos.x - Math.sin(heading) * 2.5,
        pos.y + 0.8,
        pos.z - Math.cos(heading) * 2.5
      );
    }

    const smooth = 1 - Math.pow(0.0015, delta);
    camera.position.lerp(desiredPos.current, smooth);
    currentLook.current.lerp(desiredLook.current, smooth);
    camera.lookAt(currentLook.current);
  });

  return null;
}
