import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Smoothly zooms the camera from a distant position toward the text,
 * then holds. Progress is eased for a cinematic feel.
 */
export function CameraRig({ started }: { started: boolean }) {
  const startTime = useRef<number | null>(null);
  const startPos = useRef(new THREE.Vector3(0, 0, 14));
  const endPos = useRef(new THREE.Vector3(0, 0, 6));

  useFrame((state) => {
    if (!started) {
      state.camera.position.copy(startPos.current);
      state.camera.lookAt(0, 0, 0);
      return;
    }
    if (startTime.current === null) startTime.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - startTime.current;
    const duration = 4;
    const t = Math.min(elapsed / duration, 1);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - t, 3);

    state.camera.position.lerpVectors(startPos.current, endPos.current, eased);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
