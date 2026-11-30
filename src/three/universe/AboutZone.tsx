import { Float } from '@react-three/drei';
import {
  DeskSurface,
  CurvedMonitor,
  Laptop,
  RGBKeyboard,
  Mouse,
  TrophyShelf,
  Smartphone,
  ResumeDocument,
  HoloScreens,
  DeskLogo,
} from '@/three/DeskObjects';
import { InteractiveObject, type DeskTargetId } from '@/three/InteractiveObject';
import { ABOUT_STATS, EDUCATION } from '@/data/portfolio';

type SelectHandler = (
  id: DeskTargetId,
  focus: [number, number, number],
  look: [number, number, number]
) => void;

const DESK_OFFSET: [number, number, number] = [0, 2.2, -26.2];

const MONOLITH_POSITIONS: [number, number, number][] = [
  [-7.2, 0, -23.2],
  [-6.5, 0, -27.2],
  [6.5, 0, -27.2],
];

/**
 * Phase 2: About Universe & Command Center Landmark.
 * - Mounts the existing Digital Desk (all 6 interactive objects preserved) on ASMA Island.
 * - Adds 3 interactive Education Monoliths and a Profile Statistics beacon from portfolio.ts.
 */
export function AboutZone({
  onSelect,
  onHover,
}: {
  onSelect: SelectHandler;
  onHover: (label: string | null) => void;
}) {
  // Translate local DeskObjects focus/look coordinates into ASMA Island world space
  const handleDeskSelect: SelectHandler = (id, focus, look) => {
    onSelect(
      id,
      [focus[0] + DESK_OFFSET[0], focus[1] + DESK_OFFSET[1], focus[2] + DESK_OFFSET[2]],
      [look[0] + DESK_OFFSET[0], look[1] + DESK_OFFSET[1], look[2] + DESK_OFFSET[2]]
    );
  };

  return (
    <group>
      {/* Physical Command Center (Digital Desk) */}
      <group position={DESK_OFFSET}>
        <DeskSurface />
        <CurvedMonitor onSelect={handleDeskSelect} onHover={onHover} />
        <Laptop onSelect={handleDeskSelect} onHover={onHover} />
        <RGBKeyboard onSelect={handleDeskSelect} onHover={onHover} />
        <Mouse />
        <TrophyShelf onSelect={handleDeskSelect} onHover={onHover} />
        <Smartphone onSelect={handleDeskSelect} onHover={onHover} />
        <ResumeDocument onSelect={handleDeskSelect} onHover={onHover} />
        <HoloScreens />
        <DeskLogo />
      </group>

      {/* Interactive Education Monoliths (from portfolio.ts EDUCATION) */}
      {EDUCATION.map((edu, i) => {
        const pos = MONOLITH_POSITIONS[i] ?? [0, 0, -29];
        const height = i === 0 ? 2.8 : 2.2;
        const accent = i === 0 ? '#22d3ee' : '#a855f7';
        return (
          <InteractiveObject
            key={edu.institution}
            position={[pos[0], 0, pos[2]]}
            focusPosition={[pos[0], 2.2, pos[2] + 5.2]}
            lookAt={[pos[0], 1.4, pos[2]]}
            targetId="education"
            label={`${edu.institution} · ${edu.detail}`}
            onSelect={onSelect}
            onHover={onHover}
          >
            {/* Base pedestal */}
            <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.9, 1.05, 0.3, 6]} />
              <meshStandardMaterial color="#0d1224" metalness={0.75} roughness={0.3} />
            </mesh>
            {/* Glowing monolith column */}
            <mesh position={[0, height / 2 + 0.3, 0]} castShadow>
              <boxGeometry args={[0.85, height, 0.85]} />
              <meshStandardMaterial
                color="#0c1328"
                metalness={0.85}
                roughness={0.2}
                emissive={accent}
                emissiveIntensity={0.22}
              />
            </mesh>
            {/* Floating halo crystal */}
            <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.25}>
              <mesh position={[0, height + 0.85, 0]}>
                <octahedronGeometry args={[0.32, 0]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={0.95}
                  metalness={0.6}
                  roughness={0.2}
                />
              </mesh>
            </Float>
          </InteractiveObject>
        );
      })}

      {/* Profile Statistics Station (from portfolio.ts ABOUT_STATS) */}
      <InteractiveObject
        position={[7.2, 0, -23.2]}
        focusPosition={[7.2, 2.2, -18.0]}
        lookAt={[7.2, 1.4, -23.2]}
        targetId="about"
        label={ABOUT_STATS.map((s) => `${s.value} ${s.label}`).join(' · ')}
        onSelect={onSelect}
        onHover={onHover}
      >
        {/* Base */}
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.25, 1.4, 0.3, 24]} />
          <meshStandardMaterial color="#0d1224" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* 3 rising stat bars */}
        {ABOUT_STATS.map((stat, idx) => {
          const barH = 1.4 + idx * 0.55;
          const x = (idx - 1) * 0.52;
          const color = idx % 2 === 0 ? '#22d3ee' : '#a855f7';
          return (
            <mesh key={stat.label} position={[x, barH / 2 + 0.3, 0]} castShadow>
              <boxGeometry args={[0.32, barH, 0.32]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.55}
                metalness={0.6}
                roughness={0.25}
              />
            </mesh>
          );
        })}
        {/* Orbiting data ring */}
        <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.2}>
          <mesh position={[0, 2.3, 0]} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.05, 0.04, 12, 48]} />
            <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={0.9} />
          </mesh>
        </Float>
      </InteractiveObject>
    </group>
  );
}
