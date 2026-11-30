import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveObject, type DeskTargetId } from '@/three/InteractiveObject';
import type { InspectMeta } from './CodeCity';
import {
  AI_GALAXY_CORE,
  AI_GALAXY_PLANETS,
  type GalaxyPlanetConfig,
} from './worldConfig';

type AIGalaxySelectHandler = (
  id: DeskTargetId,
  focus: [number, number, number],
  look: [number, number, number],
  meta?: InspectMeta
) => void;

const NEURAL_LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 5],
];

const PARTICLES_PER_LINK = 8;

function GalaxyPlanet({
  planet,
  onSelect,
  onHover,
}: {
  planet: GalaxyPlanetConfig;
  onSelect: AIGalaxySelectHandler;
  onHover: (label: string | null) => void;
}) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * planet.orbitSpeed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * planet.orbitSpeed * 0.7;
    }
    if (moonRef.current) {
      const a = t * planet.orbitSpeed * 1.4;
      const r = planet.radius + 0.52;
      moonRef.current.position.set(Math.cos(a) * r, Math.sin(a * 0.7) * 0.18, Math.sin(a) * r);
    }
  });

  const [px, py, pz] = planet.position;

  return (
    <InteractiveObject
      position={[px, py, pz]}
      focusPosition={[px, py + 0.5, pz - 4.6]}
      lookAt={[px, py, pz]}
      targetId={planet.targetId}
      label={planet.label}
      onSelect={(id, focus, look) =>
        onSelect(id, focus, look, {
          projectIndex: planet.projectIndex,
          skillGroupIndex: planet.skillGroupIndex,
        })
      }
      onHover={onHover}
    >
      <Float speed={1.2 + planet.orbitSpeed} rotationIntensity={0.08} floatIntensity={0.18}>
        {/* Planet sphere */}
        <mesh ref={sphereRef} castShadow>
          <icosahedronGeometry args={[planet.radius, 2]} />
          <meshStandardMaterial
            color="#0b1024"
            metalness={0.78}
            roughness={0.22}
            emissive={planet.color}
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Glowing wireframe atmosphere */}
        <mesh>
          <icosahedronGeometry args={[planet.radius * 1.08, 1]} />
          <meshBasicMaterial
            color={planet.color}
            transparent
            opacity={0.25}
            wireframe
          />
        </mesh>

        {/* Planetary ring */}
        {planet.ringColor && (
          <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
            <torusGeometry args={[planet.radius * 1.55, 0.032, 10, 48]} />
            <meshStandardMaterial
              color={planet.ringColor}
              emissive={planet.ringColor}
              emissiveIntensity={0.95}
            />
          </mesh>
        )}

        {/* Orbiting neural moon */}
        <mesh ref={moonRef} position={[planet.radius + 0.52, 0, 0]}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive={planet.ringColor ?? planet.color}
            emissiveIntensity={1.2}
          />
        </mesh>
      </Float>
    </InteractiveObject>
  );
}

/**
 * Phase 4: AI Galaxy (South Sector of ASMA Island).
 * Represents Asma's AI/ML technologies from portfolio.ts as interactive orbiting
 * planets connected by animated neural filaments and flowing data particles.
 */
export function AIGalaxy({
  onSelect,
  onHover,
}: {
  onSelect: AIGalaxySelectHandler;
  onHover: (label: string | null) => void;
}) {
  const pulsePointsRef = useRef<THREE.Points>(null);

  // Static neural filament line geometry
  const linePositions = useMemo(() => {
    const arr = new Float32Array(NEURAL_LINKS.length * 6);
    NEURAL_LINKS.forEach(([a, b], idx) => {
      const pa = AI_GALAXY_PLANETS[a].position;
      const pb = AI_GALAXY_PLANETS[b].position;
      arr[idx * 6] = pa[0];
      arr[idx * 6 + 1] = pa[1];
      arr[idx * 6 + 2] = pa[2];
      arr[idx * 6 + 3] = pb[0];
      arr[idx * 6 + 4] = pb[1];
      arr[idx * 6 + 5] = pb[2];
    });
    return arr;
  }, []);

  // Flowing data particle buffer
  const totalParticles = NEURAL_LINKS.length * PARTICLES_PER_LINK;
  const particlePositions = useMemo(
    () => new Float32Array(totalParticles * 3),
    [totalParticles]
  );

  useFrame((state) => {
    if (!pulsePointsRef.current) return;
    const attr = pulsePointsRef.current.geometry.getAttribute(
      'position'
    ) as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;

    let pIdx = 0;
    for (let l = 0; l < NEURAL_LINKS.length; l++) {
      const [a, b] = NEURAL_LINKS[l];
      const pa = AI_GALAXY_PLANETS[a].position;
      const pb = AI_GALAXY_PLANETS[b].position;

      for (let k = 0; k < PARTICLES_PER_LINK; k++) {
        const progress = (t * 0.38 + k / PARTICLES_PER_LINK + l * 0.13) % 1;
        attr.setXYZ(
          pIdx,
          pa[0] + (pb[0] - pa[0]) * progress,
          pa[1] + (pb[1] - pa[1]) * progress,
          pa[2] + (pb[2] - pa[2]) * progress
        );
        pIdx++;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <group>
      {/* Ground Galaxy Projector Pedestal */}
      <group position={[AI_GALAXY_CORE[0], 0, AI_GALAXY_CORE[2]]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.05, 1.25, 0.3, 24]} />
          <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Vertical holographic projection beam */}
        <mesh position={[0, AI_GALAXY_CORE[1] / 2, 0]}>
          <cylinderGeometry args={[0.08, 0.45, AI_GALAXY_CORE[1], 16, 1, true]} />
          <meshBasicMaterial
            color="#d946ef"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Neural connection filaments */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={NEURAL_LINKS.length * 2}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#a855f7" transparent opacity={0.42} />
      </lineSegments>

      {/* Flowing data pulse particles along neural filaments */}
      <points ref={pulsePointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
            count={totalParticles}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.18}
          color="#22d3ee"
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 6 Interactive AI/ML Planets */}
      {AI_GALAXY_PLANETS.map((planet) => (
        <GalaxyPlanet
          key={planet.id}
          planet={planet}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
}
