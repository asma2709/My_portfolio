import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls, Environment, Lightformer } from '@react-three/drei';
import { ParticleField } from './ParticleField';
import { DeskCamera, type CameraTarget } from './DeskCamera';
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
  RoomWalls,
} from './DeskObjects';
import type { DeskTargetId } from './InteractiveObject';

export type DeskSelection = {
  id: DeskTargetId;
  focus: CameraTarget;
};

type SelectHandler = (
  id: DeskTargetId,
  focus: [number, number, number],
  look: [number, number, number]
) => void;

/**
 * The full 3D digital desk scene. Reports selections upward via onSelect
 * and animates the camera toward focused objects.
 */
export function DigitalDeskScene({
  selection,
  onSelect,
  onHover,
}: {
  selection: DeskSelection | null;
  onSelect: SelectHandler;
  onHover: (label: string | null) => void;
}) {
  const focus = selection?.focus ?? null;

  return (
    <Canvas
      shadows
      camera={{ position: [0, 3.2, 7.5], fov: 50, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      onCreated={({ gl }) => gl.setClearColor(new THREE.Color('#05060f'))}
      dpr={[1, 1.6]}
    >
      <Suspense fallback={null}>
        {/* Lighting */}
        <ambientLight intensity={0.25} />
        {/* Main purple key light */}
        <pointLight position={[-6, 4, 2]} intensity={40} color="#a855f7" distance={28} decay={2} />
        {/* Cyan fill light */}
        <pointLight position={[6, 3, 2]} intensity={35} color="#22d3ee" distance={28} decay={2} />
        {/* Fuchsia rim */}
        <pointLight position={[0, 6, -3]} intensity={22} color="#d946ef" distance={22} decay={2} />
        {/* Warm top spot */}
        <spotLight
          position={[0, 8, 3]}
          angle={0.38}
          penumbra={0.7}
          intensity={30}
          color="#ffffff"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        {/* Desk underlight - violet */}
        <pointLight position={[0, -1.5, 0]} intensity={8} color="#a855f7" distance={10} decay={2} />
        {/* Far back accent */}
        <pointLight position={[0, 2.5, -3.4]} intensity={12} color="#22d3ee" distance={18} decay={2} />

        {/* Procedural environment for metallic reflections */}
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2} color="#a855f7" position={[-6, 4, 2]} scale={[8, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.8} color="#22d3ee" position={[6, 3, 2]} scale={[8, 4, 1]} target={[0, 0, 0]} />
        </Environment>

        {/* Scene contents */}
        <RoomWalls />
        <DeskSurface />
        <CurvedMonitor onSelect={onSelect} onHover={onHover} />
        <Laptop onSelect={onSelect} onHover={onHover} />
        <RGBKeyboard onSelect={onSelect} onHover={onHover} />
        <Mouse />
        <TrophyShelf onSelect={onSelect} onHover={onHover} />
        <Smartphone onSelect={onSelect} onHover={onHover} />
        <ResumeDocument onSelect={onSelect} onHover={onHover} />
        <HoloScreens />
        <DeskLogo />
        <ParticleField count={600} radius={18} />
      </Suspense>

      <DeskCamera focus={focus} enabled={true} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableDamping={true}
        dampingFactor={0.08}
        minDistance={4}
        maxDistance={15}
        minPolarAngle={0.4}
        maxPolarAngle={1.5}
        enabled={!focus}
      />
    </Canvas>
  );
}
