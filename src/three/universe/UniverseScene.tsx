import { Suspense, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ParticleField } from '@/three/ParticleField';
import type { DeskTargetId } from '@/three/InteractiveObject';
import { AsmaIsland } from './AsmaIsland';
import { AboutZone } from './AboutZone';
import { CodeCity, type InspectMeta } from './CodeCity';
import { AIGalaxy } from './AIGalaxy';
import { AchievementMuseum } from './AchievementMuseum';
import { CyberRover } from './CyberRover';
import { UniverseCamera, type UniverseCameraFocus } from './UniverseCamera';
import type {
  TeleportRequest,
  UniverseZoneId,
  VehicleInput,
} from './worldConfig';

type UniverseSceneProps = {
  inputRef: MutableRefObject<VehicleInput>;
  roverPosRef: MutableRefObject<THREE.Vector3>;
  roverHeadingRef: MutableRefObject<number>;
  speedRef: MutableRefObject<number>;
  teleportRef: MutableRefObject<TeleportRequest | null>;
  focusTarget: UniverseCameraFocus;
  onZoneChange: (zone: UniverseZoneId | null) => void;
  onSelectZone: (zone: UniverseZoneId) => void;
  onInspect: (
    id: DeskTargetId,
    focus: [number, number, number],
    look: [number, number, number],
    meta?: InspectMeta
  ) => void;
  onHover: (label: string | null) => void;
  onReady?: () => void;
  onContextLost?: () => void;
};

/**
 * Single unified 3D Canvas for ASMA'S DIGITAL UNIVERSE.
 * Optimized with capped DPR, single shadow-casting directional light, and instanced geometry.
 */
export function UniverseScene({
  inputRef,
  roverPosRef,
  roverHeadingRef,
  speedRef,
  teleportRef,
  focusTarget,
  onZoneChange,
  onSelectZone,
  onInspect,
  onHover,
  onReady,
  onContextLost,
}: UniverseSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 6, 11], fov: 50, near: 0.2, far: 180 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color('#05060f'));
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onContextLost?.();
        });
        onReady?.();
      }}
      dpr={[1, 1.5]}
    >
      <fog attach="fog" args={['#05060f', 36, 95]} />

      <Suspense fallback={null}>
        {/* Atmospheric purple + cyan lighting */}
        <ambientLight intensity={0.32} />
        <directionalLight
          position={[14, 24, 14]}
          intensity={1.3}
          color="#e2e8f0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={70}
          shadow-camera-left={-28}
          shadow-camera-right={28}
          shadow-camera-top={28}
          shadow-camera-bottom={-28}
        />
        <pointLight position={[-20, 8, -15]} intensity={140} color="#a855f7" distance={55} decay={2} />
        <pointLight position={[20, 8, 15]} intensity={130} color="#22d3ee" distance={55} decay={2} />
        <pointLight position={[0, 8, 26]} intensity={120} color="#d946ef" distance={45} decay={2} />
        <pointLight position={[-25, 7, 0]} intensity={110} color="#22d3ee" distance={42} decay={2} />
        <pointLight position={[0, 10, 0]} intensity={70} color="#d946ef" distance={40} decay={2} />

        {/* Procedural IBL environment (no external HDRI fetch required) */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#a855f7"
            position={[-12, 8, -10]}
            scale={[18, 8, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#22d3ee"
            position={[12, 7, 10]}
            scale={[18, 8, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#e2e8f0"
            position={[0, 14, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={14}
          />
        </Environment>
        <ParticleField count={750} radius={62} />

        <AsmaIsland
          roverPosRef={roverPosRef}
          onZoneChange={onZoneChange}
          onSelectZone={onSelectZone}
        />

        <AboutZone onSelect={onInspect} onHover={onHover} />
        <CodeCity onSelect={onInspect} onHover={onHover} />
        <AIGalaxy onSelect={onInspect} onHover={onHover} />
        <AchievementMuseum onSelect={onInspect} onHover={onHover} />

        <CyberRover
          inputRef={inputRef}
          positionRef={roverPosRef}
          headingRef={roverHeadingRef}
          speedRef={speedRef}
          teleportRef={teleportRef}
          paused={Boolean(focusTarget)}
        />
      </Suspense>

      <UniverseCamera
        roverPosRef={roverPosRef}
        roverHeadingRef={roverHeadingRef}
        focusTarget={focusTarget}
      />
    </Canvas>
  );
}
