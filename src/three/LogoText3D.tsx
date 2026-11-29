import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Metallic 3D typography for the Asma Shajahan logo, lit by purple/cyan lights.
 * Gently floats and rotates for a living feel, scaling responsively to prevent clipping.
 */
export function LogoText3D({ fontUrl }: { fontUrl: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const responsiveScale = Math.min(1, (viewport.width * 0.86) / 7.8);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.08;
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.12;
  });

  return (
    <group scale={responsiveScale}>
      <Center>
        <group ref={groupRef}>
          <Text3D
            font={fontUrl}
            size={0.72}
            height={0.18}
            letterSpacing={0.03}
            curveSegments={14}
            bevelEnabled
            bevelThickness={0.022}
            bevelSize={0.015}
            bevelSegments={6}
          >
            Asma Shajahan
            <meshStandardMaterial
              color="#e6e8f0"
              metalness={0.95}
              roughness={0.18}
              envMapIntensity={1.2}
            />
          </Text3D>
        </group>
      </Center>
    </group>
  );
}
