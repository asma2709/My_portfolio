import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type CameraTarget = {
  position: [number, number, number];
  lookAt: [number, number, number];
} | null;

/**
 * Camera rig for the digital desk scene.
 * - In "overview" mode it slowly orbits around the desk.
 * - When a focus target is set, it eases toward that target and holds.
 * - When the target is cleared, it eases back to the overview orbit.
 */
export function DeskCamera({
  focus,
  enabled,
}: {
  focus: CameraTarget;
  enabled: boolean;
}) {
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));
  const orbitAngle = useRef(0);

  useFrame((_, delta) => {
    if (!enabled) return;
    const aspect = size.width / Math.max(size.height, 1);
    const isPortrait = aspect < 1;

    if (focus) {
      const zPullback = isPortrait ? 1.2 : 0;
      desiredPos.current.set(
        focus.position[0],
        focus.position[1],
        focus.position[2] + zPullback
      );
      desiredLook.current.set(focus.lookAt[0], focus.lookAt[1], focus.lookAt[2]);
    } else {
      // Slow orbit overview (pull back on portrait/mobile screens so the full desk fits)
      orbitAngle.current += delta * 0.12;
      const radius = isPortrait ? Math.min(11.5, 7.5 / Math.max(aspect, 0.6)) : 7.5;
      const height = isPortrait ? 3.8 : 3.2;
      desiredPos.current.set(
        Math.sin(orbitAngle.current) * radius,
        height,
        Math.cos(orbitAngle.current) * radius
      );
      desiredLook.current.set(0, 0.2, 0);
    }

    // Smoothly lerp camera position
    camera.position.lerp(desiredPos.current, 1 - Math.pow(0.001, delta));

    // Smoothly lerp look-at target
    currentLook.current.lerp(desiredLook.current, 1 - Math.pow(0.001, delta));
    camera.lookAt(currentLook.current);
  });

  return null;
}
