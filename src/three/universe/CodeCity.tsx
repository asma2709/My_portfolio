import { useEffect, useMemo, useRef } from 'react';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveObject, type DeskTargetId } from '@/three/InteractiveObject';
import { PROJECTS, SKILL_GROUPS, type Project } from '@/data/portfolio';
import {
  CODE_CITY_BUILDING_POSITIONS,
  CODE_CITY_SKILL_POSITIONS,
} from './worldConfig';

export type InspectMeta = {
  projectIndex?: number;
  skillGroupIndex?: number;
};

type CodeCitySelectHandler = (
  id: DeskTargetId,
  focus: [number, number, number],
  look: [number, number, number],
  meta?: InspectMeta
) => void;

const ACCENT_HEX: Record<Project['accent'], string> = {
  violet: '#a855f7',
  cyan: '#22d3ee',
  fuchsia: '#d946ef',
};

const BUILDING_LAYOUT: {
  pos: [number, number, number];
  focusOffset: [number, number, number];
  lookY: number;
}[] = [
  { pos: CODE_CITY_BUILDING_POSITIONS[0], focusOffset: [-5.8, 3.2, 0], lookY: 2.2 }, // 0: MastiQ (flagship)
  { pos: CODE_CITY_BUILDING_POSITIONS[1], focusOffset: [-5.2, 2.8, 2.2], lookY: 1.8 }, // 1: Poultry
  { pos: CODE_CITY_BUILDING_POSITIONS[2], focusOffset: [-4.4, 2.8, 4.2], lookY: 1.7 }, // 2: Electric Fence
  { pos: CODE_CITY_BUILDING_POSITIONS[3], focusOffset: [-3.5, 2.6, 5.0], lookY: 1.6 }, // 3: Tourist Safety
  { pos: CODE_CITY_BUILDING_POSITIONS[4], focusOffset: [-5.2, 2.8, -2.2], lookY: 1.8 }, // 4: ALM
  { pos: CODE_CITY_BUILDING_POSITIONS[5], focusOffset: [-4.4, 2.6, -4.2], lookY: 1.6 }, // 5: Mentorship
  { pos: CODE_CITY_BUILDING_POSITIONS[6], focusOffset: [-3.5, 2.4, -5.0], lookY: 1.4 }, // 6: Library
];

function ProjectArchitecture({ index, color }: { index: number; color: string }) {
  switch (index) {
    case 0: // MastiQ Flagship Spire
      return (
        <>
          <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.35, 1.5, 0.4, 8]} />
            <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.1, 0]} castShadow>
            <boxGeometry args={[1.45, 3.4, 1.45]} />
            <meshStandardMaterial
              color="#0b1024"
              metalness={0.85}
              roughness={0.2}
              emissive={color}
              emissiveIntensity={0.22}
            />
          </mesh>
          <mesh position={[0, 4.15, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.48, 0.9, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
          </mesh>
          <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.2}>
            <mesh position={[0, 3.1, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
              <torusGeometry args={[1.15, 0.045, 10, 40]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} />
            </mesh>
          </Float>
        </>
      );
    case 1: // Poultry Stepped Bio-Monitor
      return (
        <>
          <mesh position={[0, 1.0, 0]} castShadow>
            <boxGeometry args={[1.5, 2.0, 1.5]} />
            <meshStandardMaterial color="#0b1024" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.5, 0]} castShadow>
            <boxGeometry args={[1.05, 1.1, 1.05]} />
            <meshStandardMaterial
              color="#0e1630"
              metalness={0.85}
              roughness={0.2}
              emissive={color}
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[0, 3.3, 0]}>
            <octahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} />
          </mesh>
        </>
      );
    case 2: // Electric Fence Hex Sentinel
      return (
        <>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.75, 0.95, 2.8, 6]} />
            <meshStandardMaterial
              color="#0b1024"
              metalness={0.85}
              roughness={0.2}
              emissive={color}
              emissiveIntensity={0.2}
            />
          </mesh>
          <mesh position={[0, 3.3, 0]}>
            <cylinderGeometry args={[0.04, 0.08, 1.1, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.04, 8, 24]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.95} />
          </mesh>
        </>
      );
    case 3: // Smart Tourist Geo-Fence Radar
      return (
        <>
          <mesh position={[0, 1.25, 0]} castShadow>
            <cylinderGeometry args={[0.8, 1.05, 2.5, 16]} />
            <meshStandardMaterial color="#0b1024" metalness={0.8} roughness={0.25} />
          </mesh>
          <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.15}>
            <mesh position={[0, 2.9, 0]} rotation={[0.45, 0, 0]}>
              <torusGeometry args={[0.85, 0.05, 10, 32]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} />
            </mesh>
          </Float>
        </>
      );
    case 4: // ALM Acoustic Equalizer Tower
      return (
        <>
          {[-0.42, 0, 0.42].map((offset, k) => {
            const h = 1.6 + (k === 1 ? 1.5 : k * 0.5);
            return (
              <mesh key={k} position={[offset, h / 2, 0]} castShadow>
                <boxGeometry args={[0.34, h, 0.8]} />
                <meshStandardMaterial
                  color="#0b1024"
                  metalness={0.8}
                  roughness={0.2}
                  emissive={color}
                  emissiveIntensity={0.3 + k * 0.15}
                />
              </mesh>
            );
          })}
        </>
      );
    case 5: // Mentorship Twin-Bridge Towers
      return (
        <>
          <mesh position={[-0.48, 1.3, 0]} castShadow>
            <boxGeometry args={[0.55, 2.6, 0.9]} />
            <meshStandardMaterial color="#0b1024" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.48, 1.15, 0]} castShadow>
            <boxGeometry args={[0.55, 2.3, 0.9]} />
            <meshStandardMaterial color="#0b1024" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <boxGeometry args={[1.35, 0.22, 0.45]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.85} />
          </mesh>
        </>
      );
    default: // 6: Library Management Layered Archive
      return (
        <>
          {[0.4, 1.0, 1.6, 2.2].map((y, k) => (
            <mesh key={k} position={[0, y, 0]} castShadow>
              <boxGeometry args={[1.4 - k * 0.12, 0.38, 1.4 - k * 0.12]} />
              <meshStandardMaterial
                color="#0b1024"
                metalness={0.75}
                roughness={0.25}
                emissive={color}
                emissiveIntensity={0.18 + k * 0.08}
              />
            </mesh>
          ))}
        </>
      );
  }
}

/**
 * Phase 3: Code City (East Sector of ASMA Island).
 * - 7 unique interactive 3D project buildings (from portfolio.ts PROJECTS)
 * - 6 glowing technical skill towers (from portfolio.ts SKILL_GROUPS)
 * - 1 instanced background skyline for lightweight depth
 */
export function CodeCity({
  onSelect,
  onHover,
}: {
  onSelect: CodeCitySelectHandler;
  onHover: (label: string | null) => void;
}) {
  const skylineRef = useRef<THREE.InstancedMesh>(null);

  // Decorative background skyline along outer East arc (single InstancedMesh draw call)
  const skylineMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];
    for (let i = -6; i <= 6; i++) {
      if (Math.abs(i) <= 1) continue;
      const angle = i * 0.08;
      const r = 31.3;
      const h = 1.6 + ((Math.abs(i) * 7) % 5) * 0.55;
      dummy.position.set(Math.cos(angle) * r, h / 2, Math.sin(angle) * r);
      dummy.rotation.set(0, -angle, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, []);

  useEffect(() => {
    if (!skylineRef.current) return;
    skylineMatrices.forEach((m, i) => skylineRef.current!.setMatrixAt(i, m));
    skylineRef.current.instanceMatrix.needsUpdate = true;
  }, [skylineMatrices]);

  return (
    <group>
      {/* Background skyline (instanced) */}
      <instancedMesh ref={skylineRef} args={[undefined, undefined, skylineMatrices.length]}>
        <boxGeometry args={[0.9, 1, 0.9]} />
        <meshStandardMaterial
          color="#0a0f22"
          metalness={0.75}
          roughness={0.3}
          emissive="#a855f7"
          emissiveIntensity={0.18}
        />
      </instancedMesh>

      {/* 7 Interactive Project Buildings */}
      {PROJECTS.map((project, idx) => {
        const layout = BUILDING_LAYOUT[idx] ?? {
          pos: [24, 0, 0] as [number, number, number],
          focusOffset: [-5, 3, 3] as [number, number, number],
          lookY: 1.5,
        };
        const color = ACCENT_HEX[project.accent];
        const [bx, by, bz] = layout.pos;
        const [fx, fy, fz] = layout.focusOffset;

        return (
          <InteractiveObject
            key={project.title}
            position={[bx, by, bz]}
            focusPosition={[bx + fx, fy, bz + fz]}
            lookAt={[bx, layout.lookY, bz]}
            targetId="projects"
            label={
              idx === 0
                ? `${project.title} (Proposed HW + Simulated Demo)`
                : project.title
            }
            onSelect={(id, focus, look) =>
              onSelect(id, focus, look, { projectIndex: idx })
            }
            onHover={onHover}
          >
            <ProjectArchitecture index={idx} color={color} />
          </InteractiveObject>
        );
      })}

      {/* 6 Glowing Skill Towers */}
      {SKILL_GROUPS.map((group, idx) => {
        const [sx, sy, sz] = CODE_CITY_SKILL_POSITIONS[idx] ?? [20, 0, -10];
        const color = idx % 2 === 0 ? '#22d3ee' : '#a855f7';
        const lookZ = sz < 0 ? sz + 4.5 : sz - 4.5;

        return (
          <InteractiveObject
            key={group.title}
            position={[sx, sy, sz]}
            focusPosition={[sx - 2.2, 2.2, lookZ]}
            lookAt={[sx, 1.3, sz]}
            targetId="skills"
            label={`Skills · ${group.title} (${group.skills.slice(0, 3).join(', ')})`}
            onSelect={(id, focus, look) =>
              onSelect(id, focus, look, { skillGroupIndex: idx })
            }
            onHover={onHover}
          >
            <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.72, 0.85, 0.24, 16]} />
              <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.25, 0]} castShadow>
              <cylinderGeometry args={[0.32, 0.44, 2.1, 12]} />
              <meshStandardMaterial
                color="#0b1024"
                metalness={0.85}
                roughness={0.2}
                emissive={color}
                emissiveIntensity={0.32}
              />
            </mesh>
            <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.2}>
              <mesh position={[0, 2.65, 0]}>
                <octahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} />
              </mesh>
            </Float>
          </InteractiveObject>
        );
      })}
    </group>
  );
}
