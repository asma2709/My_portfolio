import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveObject, type DeskTargetId } from '@/three/InteractiveObject';
import type { InspectMeta } from './CodeCity';
import { ACHIEVEMENTS, CERTIFICATIONS, PERSONAL } from '@/data/portfolio';
import {
  MUSEUM_AWARD_POSITIONS,
  MUSEUM_CERT_POSITIONS,
  MUSEUM_KIOSK_POSITIONS,
} from './worldConfig';

type MuseumSelectHandler = (
  id: DeskTargetId,
  focus: [number, number, number],
  look: [number, number, number],
  meta?: InspectMeta
) => void;

function AwardSculpture({ index }: { index: number }) {
  switch (index) {
    case 0: // SIH 2026 Gold Trophy
      return (
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.2}>
          <group position={[0, 1.65, 0]}>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.12, 0.18, 0.42, 16]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.32, 0.18, 0.45, 20]} />
              <meshStandardMaterial
                color="#fbbf24"
                metalness={0.92}
                roughness={0.12}
                emissive="#f59e0b"
                emissiveIntensity={0.25}
              />
            </mesh>
            <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.52, 0.03, 10, 36]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
            </mesh>
          </group>
        </Float>
      );
    case 1: // MSME Top 40 Cyan Prism
      return (
        <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.22}>
          <group position={[0, 1.7, 0]}>
            <mesh>
              <octahedronGeometry args={[0.45, 0]} />
              <meshStandardMaterial
                color="#22d3ee"
                metalness={0.85}
                roughness={0.15}
                emissive="#22d3ee"
                emissiveIntensity={0.55}
              />
            </mesh>
            <mesh rotation={[0.5, 0, 0.4]}>
              <torusGeometry args={[0.68, 0.03, 10, 36]} />
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.95} />
            </mesh>
          </group>
        </Float>
      );
    case 2: // SelfE Hackathon Finals Crystal
      return (
        <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.2}>
          <group position={[0, 1.7, 0]}>
            <mesh>
              <dodecahedronGeometry args={[0.4, 0]} />
              <meshStandardMaterial
                color="#a855f7"
                metalness={0.85}
                roughness={0.18}
                emissive="#a855f7"
                emissiveIntensity={0.55}
              />
            </mesh>
            <mesh rotation={[-0.4, 0.3, 0]}>
              <torusGeometry args={[0.64, 0.028, 10, 36]} />
              <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={0.9} />
            </mesh>
          </group>
        </Float>
      );
    default: // Competitive Coding Dual Bars (170+ LC & 1300+ SR)
      return (
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.16}>
          <group position={[0, 1.55, 0]}>
            <mesh position={[-0.22, -0.1, 0]}>
              <boxGeometry args={[0.26, 0.75, 0.26]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.7} />
            </mesh>
            <mesh position={[0.22, 0.15, 0]}>
              <boxGeometry args={[0.26, 1.25, 0.26]} />
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.75} />
            </mesh>
          </group>
        </Float>
      );
  }
}

/**
 * Phase 5: Achievement Museum (West Sector of ASMA Island).
 * - 4 Holographic Award Pedestals (portfolio.ts ACHIEVEMENTS)
 * - 4 Interactive Certificate Frames (portfolio.ts CERTIFICATIONS)
 * - Contact Kiosk & Resume PDF Station
 */
export function AchievementMuseum({
  onSelect,
  onHover,
}: {
  onSelect: MuseumSelectHandler;
  onHover: (label: string | null) => void;
}) {
  return (
    <group>
      {/* Museum Gallery Floor Ring & Overhead Halo Canopy */}
      <mesh position={[-25.4, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.15, 64]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.12}>
        <mesh position={[-25.4, 5.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.6, 0.06, 12, 64]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.85} />
        </mesh>
      </Float>

      {/* 4 Holographic Award Pedestals */}
      {ACHIEVEMENTS.map((ach, idx) => {
        const [ax, ay, az] = MUSEUM_AWARD_POSITIONS[idx] ?? [-26, 0, 0];
        return (
          <InteractiveObject
            key={ach.title}
            position={[ax, ay, az]}
            focusPosition={[ax + 4.8, 2.3, az * 0.65]}
            lookAt={[ax, 1.45, az]}
            targetId="achievements"
            label={`Award · ${ach.title}`}
            onSelect={(id, focus, look) => onSelect(id, focus, look)}
            onHover={onHover}
          >
            {/* Pedestal base */}
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.68, 0.85, 0.9, 16]} />
              <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.25} />
            </mesh>
            {/* Glowing holographic top ring */}
            <mesh position={[0, 0.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.5, 0.66, 32]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={1.0}
                side={THREE.DoubleSide}
              />
            </mesh>
            <AwardSculpture index={idx} />
          </InteractiveObject>
        );
      })}

      {/* 4 Interactive Certificate Frames */}
      {CERTIFICATIONS.map((cert, idx) => {
        const [cx, cy, cz] = MUSEUM_CERT_POSITIONS[idx] ?? [-24, 0, -8];
        const facingZ = cz < 0 ? 0 : Math.PI;
        const focusZ = cz < 0 ? cz + 4.2 : cz - 4.2;
        const accent = idx % 2 === 0 ? '#a855f7' : '#22d3ee';

        return (
          <InteractiveObject
            key={cert.title}
            position={[cx, cy, cz]}
            rotation={[0, facingZ, 0]}
            focusPosition={[cx + 0.8, 2.0, focusZ]}
            lookAt={[cx, 1.5, cz]}
            targetId="achievements"
            label={`Certificate · ${cert.title} (${cert.issuer} · ${cert.year}${
              cert.score ? ` · ${cert.score}` : ''
            })`}
            onSelect={(id, focus, look) => onSelect(id, focus, look)}
            onHover={onHover}
          >
            {/* Gallery Stand */}
            <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.35, 0.8, 0.55]} />
              <meshStandardMaterial color="#0d1224" metalness={0.75} roughness={0.3} />
            </mesh>
            {/* Certificate Outer Frame */}
            <mesh position={[0, 1.55, 0]} castShadow>
              <boxGeometry args={[1.7, 1.25, 0.1]} />
              <meshStandardMaterial color="#121830" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Glowing Certificate Canvas */}
            <mesh position={[0, 1.55, 0.06]}>
              <planeGeometry args={[1.48, 1.04]} />
              <meshStandardMaterial
                color="#071322"
                emissive={accent}
                emissiveIntensity={0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Decorative Certificate Seal */}
            <mesh position={[0.48, 1.25, 0.07]}>
              <circleGeometry args={[0.12, 20]} />
              <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.85} />
            </mesh>
          </InteractiveObject>
        );
      })}

      {/* Contact Kiosk */}
      <InteractiveObject
        position={MUSEUM_KIOSK_POSITIONS.contact}
        rotation={[0, Math.PI / 3, 0]}
        focusPosition={[
          MUSEUM_KIOSK_POSITIONS.contact[0] + 4.0,
          2.0,
          MUSEUM_KIOSK_POSITIONS.contact[2] + 2.4,
        ]}
        lookAt={[
          MUSEUM_KIOSK_POSITIONS.contact[0],
          1.3,
          MUSEUM_KIOSK_POSITIONS.contact[2],
        ]}
        targetId="contact"
        label="Contact Kiosk · Email, Phone, GitHub & LinkedIn"
        onSelect={(id, focus, look) => onSelect(id, focus, look)}
        onHover={onHover}
      >
        {/* Kiosk base & column */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 1.1, 0.65]} />
          <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Tilted holographic screen */}
        <group position={[0, 1.45, 0.06]} rotation={[-0.25, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.25, 0.85, 0.08]} />
            <meshStandardMaterial color="#0a0e1d" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.1, 0.72]} />
            <meshStandardMaterial
              color="#061626"
              emissive="#22d3ee"
              emissiveIntensity={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.18}>
          <mesh position={[0, 2.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.35, 0.03, 10, 28]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.0} />
          </mesh>
        </Float>
      </InteractiveObject>

      {/* Resume PDF Station */}
      <InteractiveObject
        position={MUSEUM_KIOSK_POSITIONS.resume}
        rotation={[0, (2 * Math.PI) / 3, 0]}
        focusPosition={[
          MUSEUM_KIOSK_POSITIONS.resume[0] + 4.0,
          2.0,
          MUSEUM_KIOSK_POSITIONS.resume[2] - 2.4,
        ]}
        lookAt={[
          MUSEUM_KIOSK_POSITIONS.resume[0],
          1.3,
          MUSEUM_KIOSK_POSITIONS.resume[2],
        ]}
        targetId="resume"
        label={`Resume Station · Download ${PERSONAL.resumeFileName}`}
        onSelect={(id, focus, look) => onSelect(id, focus, look)}
        onHover={onHover}
      >
        {/* Lectern base */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 1.1, 0.65]} />
          <meshStandardMaterial color="#0d1224" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Glowing PDF document slab */}
        <group position={[0, 1.25, 0.05]} rotation={[-0.45, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.95, 1.15, 0.06]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.25}
              roughness={0.4}
              emissive="#a855f7"
              emissiveIntensity={0.16}
            />
          </mesh>
          {[0.32, 0.14, -0.04, -0.22].map((y, i) => (
            <mesh key={i} position={[0, y, 0.04]}>
              <boxGeometry args={[0.66, 0.06, 0.01]} />
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.75} />
            </mesh>
          ))}
        </group>
        <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.22}>
          <mesh position={[0, 2.35, 0]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.0} />
          </mesh>
        </Float>
      </InteractiveObject>
    </group>
  );
}
