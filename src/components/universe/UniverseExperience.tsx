import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import * as THREE from 'three';
import { RefreshCw, LayoutGrid } from 'lucide-react';
import { PERSONAL } from '@/data/portfolio';
import type { DeskTargetId } from '@/three/InteractiveObject';
import type { InspectMeta } from '@/three/universe/CodeCity';
import type { UniverseCameraFocus } from '@/three/universe/UniverseCamera';
import {
  UNIVERSE_ZONES,
  type TeleportRequest,
  type UniverseZoneId,
  type VehicleInput,
} from '@/three/universe/worldConfig';
import { DeskInfoPanel, HoverHint } from '@/components/DeskUI';
import { UniverseHUD } from './UniverseHUD';
import { MobileControls } from './MobileControls';

const UniverseScene = lazy(() =>
  import('@/three/universe/UniverseScene').then((m) => ({ default: m.UniverseScene }))
);

function detectWebGLSupport(): { supported: boolean; reason?: string } {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, reason: 'Browser environment not available.' };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false });
    if (!gl) {
      return {
        supported: false,
        reason: 'WebGL context creation returned null (hardware acceleration may be disabled).',
      };
    }
    return { supported: true };
  } catch (err) {
    return {
      supported: false,
      reason: err instanceof Error ? err.message : 'WebGL initialization threw an error.',
    };
  }
}

function UniverseLoader({ label = 'Initializing 3D Universe…' }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-ink-950">
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <span className="font-display text-2xl font-bold text-gradient animate-pulse">
          {PERSONAL.name}
        </span>
        <span className="text-sm text-slate-400">{label}</span>
        <span className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-1/2 animate-[scanLine_1.2s_linear_infinite] bg-gradient-to-r from-violet-glow to-cyan-glow" />
        </span>
      </div>
    </div>
  );
}

function FallbackCard({
  title,
  message,
  detail,
  onRetry,
  onFallback,
}: {
  title: string;
  message: string;
  detail?: string;
  onRetry: () => void;
  onFallback: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[95] grid place-items-center bg-ink-950 px-6 text-center">
      <div className="glass max-w-md rounded-3xl p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
        <p className="text-sm text-slate-400 leading-relaxed">{message}</p>
        {detail && (
          <p className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-slate-400 break-words">
            {detail}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-glow/20"
          >
            <RefreshCw size={15} className="text-cyan-glow" />
            Retry 3D
          </button>
          <button
            type="button"
            onClick={onFallback}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
          >
            <LayoutGrid size={15} />
            Open Classic View
          </button>
        </div>
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  {
    children: ReactNode;
    onRetry: () => void;
    onFallback: () => void;
  },
  { hasError: boolean; errorMessage: string }
> {
  state = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected 3D rendering error.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[3D Universe Error]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <FallbackCard
          title="3D View Unavailable"
          message="The 3D scene encountered an initialization error. You can retry loading the 3D Universe or explore the full portfolio in Classic View."
          detail={this.state.errorMessage}
          onRetry={() => {
            this.setState({ hasError: false, errorMessage: '' });
            this.props.onRetry();
          }}
          onFallback={this.props.onFallback}
        />
      );
    }
    return this.props.children;
  }
}

/**
 * Unified 3D Universe experience: mounts ASMA Island, the driveable CyberRover,
 * mobile controls, and minimal navigation HUD with Classic View fallback.
 */
export function UniverseExperience({
  onSwitchClassic,
}: {
  onSwitchClassic: () => void;
}) {
  const [webglStatus, setWebglStatus] = useState<{ supported: boolean; reason?: string }>(() =>
    detectWebGLSupport()
  );
  const [contextLost, setContextLost] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const [activeZone, setActiveZone] = useState<UniverseZoneId | null>('island');
  const [inspection, setInspection] = useState<{
    id: DeskTargetId;
    focus: NonNullable<UniverseCameraFocus>;
    meta?: InspectMeta;
  } | null>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const inputRef = useRef<VehicleInput>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    boost: false,
  });
  const roverPosRef = useRef(new THREE.Vector3(0, 0, 2));
  const roverHeadingRef = useRef(0);
  const speedRef = useRef(0);
  const teleportRef = useRef<TeleportRequest | null>(null);
  const nonceRef = useRef(1);

  const handleRetry3D = useCallback(() => {
    setContextLost(false);
    setIsReady(false);
    setWebglStatus(detectWebGLSupport());
    setRetryKey((k) => k + 1);
  }, []);

  const handleTeleport = useCallback((zoneId: UniverseZoneId) => {
    const zone = UNIVERSE_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    setInspection(null);
    setHoverLabel(null);
    teleportRef.current = {
      position: zone.spawnPosition,
      heading: zone.spawnHeading,
      nonce: nonceRef.current++,
    };
    setActiveZone(zoneId);
  }, []);

  const handleInspect = useCallback(
    (
      id: DeskTargetId,
      focus: [number, number, number],
      look: [number, number, number],
      meta?: InspectMeta
    ) => {
      setInspection({ id, focus: { position: focus, lookAt: look }, meta });
    },
    []
  );

  // Allow Escape key to close any open inspection drawer
  useEffect(() => {
    if (!inspection) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspection(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspection]);

  if (!webglStatus.supported) {
    return (
      <FallbackCard
        title="3D View Unavailable"
        message="Your browser or device could not initialize WebGL. You can retry or explore the full portfolio in Classic View."
        detail={webglStatus.reason}
        onRetry={handleRetry3D}
        onFallback={onSwitchClassic}
      />
    );
  }

  if (contextLost) {
    return (
      <FallbackCard
        title="3D Graphics Context Lost"
        message="Your GPU or browser temporarily reset the WebGL context. Click Retry 3D to restore the universe or switch to Classic View."
        onRetry={handleRetry3D}
        onFallback={onSwitchClassic}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-[80] bg-ink-950 overflow-hidden">
      {!isReady && <UniverseLoader label="Entering ASMA Island…" />}

      <WebGLErrorBoundary onRetry={handleRetry3D} onFallback={onSwitchClassic}>
        <Suspense fallback={<UniverseLoader label="Loading 3D Worlds…" />}>
          <UniverseScene
            key={retryKey}
            inputRef={inputRef}
            roverPosRef={roverPosRef}
            roverHeadingRef={roverHeadingRef}
            speedRef={speedRef}
            teleportRef={teleportRef}
            focusTarget={inspection?.focus ?? null}
            onZoneChange={setActiveZone}
            onSelectZone={handleTeleport}
            onInspect={handleInspect}
            onHover={setHoverLabel}
            onReady={() => setIsReady(true)}
            onContextLost={() => setContextLost(true)}
          />
        </Suspense>
      </WebGLErrorBoundary>

      {/* Subtle vignette */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,6,15,0.65)_100%)]" />

      <UniverseHUD
        activeZone={activeZone}
        hideHint={Boolean(hoverLabel) || Boolean(inspection)}
        onTeleport={handleTeleport}
        onSwitchClassic={onSwitchClassic}
      />
      {!inspection && <MobileControls inputRef={inputRef} />}
      <HoverHint label={inspection ? null : hoverLabel} />
      {inspection && (
        <DeskInfoPanel
          target={inspection.id}
          projectIndex={inspection.meta?.projectIndex}
          skillGroupIndex={inspection.meta?.skillGroupIndex}
          onClose={() => setInspection(null)}
        />
      )}
    </div>
  );
}
