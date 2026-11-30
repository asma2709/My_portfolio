import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center, Float, Text3D } from '@react-three/drei';
import * as THREE from 'three';
import {
  ISLAND_RADIUS,
  UNIVERSE_ZONES,
  type UniverseZoneId,
} from './worldConfig';

const FONT_URL = '/fonts/helvetiker_bold.typeface.json';

type AsmaIslandProps = {
  roverPosRef: MutableRefObject<THREE.Vector3>;
  onZoneChange: (zone: UniverseZoneId | null) => void;
  onSelectZone: (zone: UniverseZoneId) => void;
};

/**
 * ASMA Island — central floating cyber-island with 4 radial roads,
 * instanced road/perimeter accents, a central Asma Shajahan monument,
 * and 4 outer zone portal pads ready for Phases 2–5.
 */
export function AsmaIsland({
  roverPosRef,
  onZoneChange,
  onSelectZone,
}: AsmaIslandProps) {
  const dashesRef = useRef<THREE.InstancedMesh>(null);
  const pylonsRef = useRef<THREE.InstancedMesh>(null);
  const lastZoneRef = useRef<UniverseZoneId | null>('island');

  // Precompute road dash transforms (4 cardinal roads x 6 dashes = 24 instances)
  const dashMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];
    const dirs: [number, number, number][] = [
      [0, -1, 0],
      [1, 0, Math.PI / 2],
      [0, 1, 0],
      [-1, 0, Math.PI / 2],
    ];
    dirs.forEach(([dx, dz, rotY]) => {
      for (let step = 7; step <= 17; step += 2.2) {
        dummy.position.set(dx * step, 0.03, dz * step);
        dummy.rotation.set(0, rotY, 0);
        dummy.updateMatrix();
        list.push(dummy.matrix.clone());
      }
    });
    return list;
  }, []);

  // Precompute perimeter energy pylons (24 instances around island rim)
  const pylonMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = ISLAND_RADIUS - 0.8;
      dummy.position.set(Math.cos(angle) * r, 0.45, Math.sin(angle) * r);
      dummy.rotation.set(0, -angle, 0);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, []);

  useEffect(() => {
    if (dashesRef.current) {
      dashMatrices.forEach((m, i) => dashesRef.current!.setMatrixAt(i, m));
      dashesRef.current.instanceMatrix.needsUpdate = true;
    }
    if (pylonsRef.current) {
      pylonMatrices.forEach((m, i) => pylonsRef.current!.setMatrixAt(i, m));
      pylonsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dashMatrices, pylonMatrices]);

  // Proximity detection against zone pads (updates React only on zone change)
  useFrame(() => {
    const pos = roverPosRef.current;
    let detected: UniverseZoneId | null = null;
    for (const z of UNIVERSE_ZONES) {
      const dx = pos.x - z.position[0];
      const dz = pos.z - z.position[2];
      if (dx * dx + dz * dz <= z.radius * z.radius) {
        detected = z.id;
        break;
      }
    }
    if (detected !== lastZoneRef.current) {
      lastZoneRef.current = detected;
      onZoneChange(detected);
    }
  });

  return (
    <group>
      {/* Main floating island deck */}
      <mesh position={[0, -0.4, 0]} receiveShadow>
        <cylinderGeometry args={[ISLAND_RADIUS, ISLAND_RADIUS - 0.8, 0.8, 64]} />
        <meshStandardMaterial color="#090c1a" metalness={0.55} roughness={0.55} />
      </mesh>

      {/* Island crystalline underside */}
      <mesh position={[0, -5.8, 0]}>
        <coneGeometry args={[ISLAND_RADIUS - 1.2, 10, 12]} />
        <meshStandardMaterial
          color="#060814"
          metalness={0.75}
          roughness={0.35}
          wireframe={false}
        />
      </mesh>

      {/* Glowing perimeter ring */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[ISLAND_RADIUS - 0.35, ISLAND_RADIUS, 96]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle grid overlay on island surface */}
      <gridHelper args={[ISLAND_RADIUS * 1.85, 36, '#1e1b4b', '#0f172a']} position={[0, 0.01, 0]} />

      {/* Central Hub Plaza */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.4, 4.7, 64]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 4 Radial Cyber-Roads */}
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.01, 44]} />
        <meshStandardMaterial color="#0d1326" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[44, 0.01, 3.2]} />
        <meshStandardMaterial color="#0d1326" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Instanced glowing road dashes */}
      <instancedMesh ref={dashesRef} args={[undefined, undefined, dashMatrices.length]}>
        <boxGeometry args={[0.18, 0.02, 1.1]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} />
      </instancedMesh>

      {/* Instanced perimeter pylons */}
      <instancedMesh ref={pylonsRef} args={[undefined, undefined, pylonMatrices.length]}>
        <boxGeometry args={[0.28, 0.9, 0.28]} />
        <meshStandardMaterial
          color="#131830"
          metalness={0.7}
          roughness={0.3}
          emissive="#a855f7"
          emissiveIntensity={0.35}
        />
      </instancedMesh>

      {/* Central Asma Shajahan Monument */}
      <group position={[0, 2.3, -5.8]}>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
          <Center>
            <Text3D
              font={FONT_URL}
              size={0.55}
              height={0.12}
              letterSpacing={0.03}
              curveSegments={10}
              bevelEnabled
              bevelThickness={0.015}
              bevelSize={0.01}
              bevelSegments={4}
            >
              Asma Shajahan
              <meshStandardMaterial
                color="#e6e8f0"
                metalness={0.96}
                roughness={0.15}
                envMapIntensity={1.4}
              />
            </Text3D>
          </Center>
        </Float>
        {/* Monument pillars */}
        <mesh position={[-3.3, -1.2, 0]}>
          <boxGeometry args={[0.2, 2.4, 0.2]} />
          <meshStandardMaterial color="#151b33" emissive="#a855f7" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[3.3, -1.2, 0]}>
          <boxGeometry args={[0.2, 2.4, 0.2]} />
          <meshStandardMaterial color="#151b33" emissive="#22d3ee" emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* 4 Outer Zone Portal Beacons */}
      {UNIVERSE_ZONES.filter((z) => z.id !== 'island').map((zone) => (
        <group
          key={zone.id}
          position={zone.position}
          onClick={(e) => {
            e.stopPropagation();
            onSelectZone(zone.id);
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
          }}
        >
          {/* Landing pad base */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.4, 3.8, 48]} />
            <meshStandardMaterial
              color={zone.color}
              emissive={zone.color}
              emissiveIntensity={1.0}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[3.4, 48]} />
            <meshStandardMaterial
              color="#0b1024"
              emissive={zone.color}
              emissiveIntensity={0.14}
            />
          </mesh>
          {/* Floating portal ring */}
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
            <mesh position={[0, 2.2, 0]}>
              <torusGeometry args={[1.6, 0.06, 12, 48]} />
              <meshStandardMaterial
                color={zone.color}
                emissive={zone.color}
                emissiveIntensity={1.1}
              />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}
