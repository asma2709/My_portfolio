import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  AI_GALAXY_OBSTACLES,
  CODE_CITY_OBSTACLES,
  ISLAND_RADIUS,
  MUSEUM_OBSTACLES,
  type TeleportRequest,
  type VehicleInput,
} from './worldConfig';

type CyberRoverProps = {
  inputRef: MutableRefObject<VehicleInput>;
  positionRef: MutableRefObject<THREE.Vector3>;
  headingRef: MutableRefObject<number>;
  speedRef: MutableRefObject<number>;
  teleportRef: MutableRefObject<TeleportRequest | null>;
  paused?: boolean;
};

const MAX_SPEED = 11.5;
const BOOST_SPEED = 17.5;
const MAX_REVERSE = -6.0;
const ACCEL = 22.0;
const DRAG = 6.5;
const TURN_RATE = 2.6;
const DRIVE_BOUNDARY = ISLAND_RADIUS - 2.0;
const CIRCLE_OBSTACLES: [number, number, number][] = [
  [-3.3, -5.8, 1.05],
  [3.3, -5.8, 1.05],
  [-7.2, -23.2, 1.85],
  [-6.5, -27.2, 1.85],
  [6.5, -27.2, 1.85],
  [7.2, -23.2, 2.0],
  ...CODE_CITY_OBSTACLES,
  ...AI_GALAXY_OBSTACLES,
  ...MUSEUM_OBSTACLES,
];

/**
 * Lightweight kinematic cyber-rover driven with WASD / Arrow keys or mobile touch.
 * Updates shared refs at 60fps without triggering React re-renders.
 */
export function CyberRover({
  inputRef,
  positionRef,
  headingRef,
  speedRef,
  teleportRef,
  paused = false,
}: CyberRoverProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Mesh | null)[]>([]);
  const thrusterRef = useRef<THREE.Mesh>(null);
  const lastTeleportNonce = useRef<number>(0);

  // Keyboard bindings
  useEffect(() => {
    const setKey = (code: string, pressed: boolean) => {
      const inp = paused
      ? { forward: false, backward: false, left: false, right: false, boost: false }
      : inputRef.current;
      switch (code) {
        case 'KeyW':
        case 'ArrowUp':
          inp.forward = pressed;
          break;
        case 'KeyS':
        case 'ArrowDown':
          inp.backward = pressed;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          inp.left = pressed;
          break;
        case 'KeyD':
        case 'ArrowRight':
          inp.right = pressed;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
        case 'Space':
          inp.boost = pressed;
          break;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (paused) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        // Avoid scrolling page when driving
        e.preventDefault();
      }
      setKey(e.code, true);
    };
    const onKeyUp = (e: KeyboardEvent) => setKey(e.code, false);
    const onBlur = () => {
      inputRef.current = {
        forward: false,
        backward: false,
        left: false,
        right: false,
        boost: false,
      };
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [inputRef, paused]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    // Handle teleport requests from HUD zone buttons
    if (teleportRef.current && teleportRef.current.nonce !== lastTeleportNonce.current) {
      lastTeleportNonce.current = teleportRef.current.nonce;
      const [tx, ty, tz] = teleportRef.current.position;
      positionRef.current.set(tx, ty, tz);
      headingRef.current = teleportRef.current.heading;
      speedRef.current = 0;
    }

    const inp = paused
      ? { forward: false, backward: false, left: false, right: false, boost: false }
      : inputRef.current;
    let speed = speedRef.current;

    // Acceleration & braking
    const topSpeed = inp.boost ? BOOST_SPEED : MAX_SPEED;
    if (inp.forward) {
      speed += ACCEL * (inp.boost ? 1.35 : 1) * delta;
    } else if (inp.backward) {
      speed -= ACCEL * 0.9 * delta;
    } else {
      // Natural ground friction
      const drop = DRAG * delta;
      if (Math.abs(speed) <= drop) speed = 0;
      else speed -= Math.sign(speed) * drop;
    }
    speed = THREE.MathUtils.clamp(speed, MAX_REVERSE, topSpeed);
    speedRef.current = speed;

    // Steering (allow slight stationary pivot for easy mobile maneuvering)
    const steerInput = (inp.left ? 1 : 0) - (inp.right ? 1 : 0);
    if (steerInput !== 0) {
      const speedFactor = Math.abs(speed) > 0.4 ? Math.sign(speed) : 1;
      const turnScale = Math.abs(speed) > 0.4 ? 1 : 0.65;
      headingRef.current += steerInput * TURN_RATE * turnScale * speedFactor * delta;
    }

    // Move along -Z forward vector rotated by heading
    const sinH = Math.sin(headingRef.current);
    const cosH = Math.cos(headingRef.current);
    positionRef.current.x -= sinH * speed * delta;
    positionRef.current.z -= cosH * speed * delta;

    // Keep rover safely inside the circular ASMA Island deck
    const distSq =
      positionRef.current.x * positionRef.current.x +
      positionRef.current.z * positionRef.current.z;
    if (distSq > DRIVE_BOUNDARY * DRIVE_BOUNDARY) {
      const dist = Math.sqrt(distSq);
      positionRef.current.x = (positionRef.current.x / dist) * DRIVE_BOUNDARY;
      positionRef.current.z = (positionRef.current.z / dist) * DRIVE_BOUNDARY;
      speedRef.current *= 0.4;
    }

    // Prevent clipping through monument pillars & About monoliths
    for (const [px, pz, minR] of CIRCLE_OBSTACLES) {
      const dx = positionRef.current.x - px;
      const dz = positionRef.current.z - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 < minR * minR && d2 > 0.0001) {
        const d = Math.sqrt(d2);
        positionRef.current.x = px + (dx / d) * minR;
        positionRef.current.z = pz + (dz / d) * minR;
        speedRef.current *= 0.5;
      }
    }

    // Prevent clipping through the Command Desk footprint (minimum-axis AABB push-out)
    const rx = positionRef.current.x;
    const rz = positionRef.current.z;
    if (rx > -5.2 && rx < 5.2 && rz > -29.4 && rz < -23.0) {
      const penLeft = rx - -5.2;
      const penRight = 5.2 - rx;
      const penBack = rz - -29.4;
      const penFront = -23.0 - rz;
      const minPen = Math.min(penLeft, penRight, penBack, penFront);
      if (minPen === penFront) positionRef.current.z = -23.0;
      else if (minPen === penBack) positionRef.current.z = -29.4;
      else if (minPen === penLeft) positionRef.current.x = -5.2;
      else positionRef.current.x = 5.2;
      speedRef.current *= 0.4;
    }

    // Apply transform + subtle hover/chassis lean
    if (groupRef.current) {
      groupRef.current.position.copy(positionRef.current);
      groupRef.current.position.y =
        0.34 + Math.sin(state.clock.elapsedTime * 4) * 0.015;
      groupRef.current.rotation.y = headingRef.current;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        steerInput * 0.05 * Math.min(1, Math.abs(speed) / 6),
        0.15
      );
    }

    // Spin wheels
    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x -= speed * delta * 1.8;
    });

    // Thruster glow
    if (thrusterRef.current) {
      const mat = thrusterRef.current.material as THREE.MeshStandardMaterial;
      const active = inp.forward || inp.boost;
      mat.emissiveIntensity = active ? (inp.boost ? 2.4 : 1.3) : 0.4;
    }
  });

  const wheelPositions: [number, number, number][] = [
    [-0.62, -0.14, -0.68],
    [0.62, -0.14, -0.68],
    [-0.62, -0.14, 0.68],
    [0.62, -0.14, 0.68],
  ];

  return (
    <group ref={groupRef} position={[0, 0.34, 2]}>
      {/* Main lower chassis */}
      <mesh castShadow position={[0, 0.04, 0]}>
        <boxGeometry args={[1.05, 0.24, 1.95]} />
        <meshStandardMaterial color="#0f1428" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Upper canopy / cockpit */}
      <mesh castShadow position={[0, 0.28, 0.08]}>
        <boxGeometry args={[0.78, 0.24, 1.05]} />
        <meshStandardMaterial
          color="#0a0e1d"
          metalness={0.9}
          roughness={0.15}
          emissive="#22d3ee"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Glowing cyan/violet side strips */}
      <mesh position={[-0.54, 0.06, 0]}>
        <boxGeometry args={[0.03, 0.05, 1.7]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0.54, 0.06, 0]}>
        <boxGeometry args={[0.03, 0.05, 1.7]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.2} />
      </mesh>

      {/* Headlights */}
      <mesh position={[-0.32, 0.06, -0.98]}>
        <boxGeometry args={[0.18, 0.06, 0.03]} />
        <meshStandardMaterial color="#e0f2fe" emissive="#22d3ee" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[0.32, 0.06, -0.98]}>
        <boxGeometry args={[0.18, 0.06, 0.03]} />
        <meshStandardMaterial color="#e0f2fe" emissive="#22d3ee" emissiveIntensity={1.8} />
      </mesh>

      {/* Rear thruster */}
      <mesh ref={thrusterRef} position={[0, 0.06, 0.99]}>
        <boxGeometry args={[0.5, 0.1, 0.04]} />
        <meshStandardMaterial color="#a855f7" emissive="#d946ef" emissiveIntensity={0.8} />
      </mesh>

      {/* 4 Wheels */}
      {wheelPositions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => {
            wheelRefs.current[i] = el;
          }}
          position={pos}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.24, 0.24, 0.18, 16]} />
          <meshStandardMaterial
            color="#090c17"
            metalness={0.6}
            roughness={0.4}
            emissive={i % 2 === 0 ? '#22d3ee' : '#a855f7'}
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}
