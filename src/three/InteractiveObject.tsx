import { useRef, useState, type ReactNode } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

export type DeskTargetId =
  | 'about'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'contact'
  | 'resume'
  | 'education';

export type InteractiveObjectProps = {
  children: ReactNode;
  /** Where the camera should fly when this object is clicked. */
  focusPosition: [number, number, number];
  /** Point the camera looks at while focused. */
  lookAt: [number, number, number];
  /** Unique target id reported on click. */
  targetId: DeskTargetId;
  /** Called when the user clicks this object. */
  onSelect: (id: DeskTargetId, focus: [number, number, number], look: [number, number, number]) => void;
  /** Hover hint label shown via callback. */
  label: string;
  onHover?: (label: string | null) => void;
  /** Initial position of the group. */
  position?: [number, number, number];
  /** Initial rotation. */
  rotation?: [number, number, number];
};

/**
 * Wraps a group of 3D meshes to add hover lift + emissive glow and
 * click-to-focus behaviour. All desk items reuse this wrapper.
 */
export function InteractiveObject({
  children,
  focusPosition,
  lookAt,
  targetId,
  onSelect,
  label,
  onHover,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: InteractiveObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const targetY = useRef(0);

  useFrame(() => {
    if (!groupRef.current) return;
    targetY.current = hovered ? 0.06 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      position[1] + targetY.current,
      0.12
    );
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    onHover?.(label);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    onHover?.(null);
    document.body.style.cursor = 'default';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(targetId, focusPosition, lookAt);
  };

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children}
      {/* Hover glow ring under the object */}
      {hovered && (
        <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.55, 32]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
