import { lazy, Suspense, useState } from 'react';
import { DeskInfoPanel, HoverHint, DeskTopBar, DeskHelper, DeskQuickNav } from './DeskUI';
import type { DeskTargetId } from '@/three/InteractiveObject';
import type { DeskSelection } from '@/three/DigitalDeskScene';

const TARGET_CAMERA: Record<
  Exclude<DeskTargetId, 'education'>,
  { focus: [number, number, number]; look: [number, number, number] }
> = {
  about: { focus: [-2.2, 0.4, 2.2], look: [-2.2, 0.3, -1.2] },
  projects: { focus: [0.8, 0.2, 2.6], look: [0.8, -0.2, 0.6] },
  skills: { focus: [0.8, 0.3, 1.8], look: [0.8, -0.25, -0.9] },
  achievements: { focus: [3.2, 1.0, 1.8], look: [3.2, 0.7, -1.5] },
  contact: { focus: [-1.0, 0.3, 2.8], look: [-1.0, -0.1, 1.4] },
  resume: { focus: [2.6, 0.2, 2.6], look: [2.6, -0.2, 1.2] },
};

// Code-split the heavy 3D scene.
const DigitalDeskScene = lazy(() =>
  import('@/three/DigitalDeskScene').then((m) => ({ default: m.DigitalDeskScene }))
);

function DeskLoader() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-ink-950">
      <div className="flex flex-col items-center gap-4">
        <span className="font-display text-2xl font-bold text-gradient animate-pulse">
          Asma Shajahan
        </span>
        <span className="text-sm text-slate-500">Loading the digital desk…</span>
        <span className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-1/2 animate-[scanLine_1.2s_linear_infinite] bg-gradient-to-r from-violet-glow to-cyan-glow" />
        </span>
      </div>
    </div>
  );
}

/**
 * Full-screen interactive 3D digital desk experience.
 * Objects are clickable and reveal information panels using
 * the existing portfolio data. A Back to Home button returns
 * to the regular portfolio.
 */
export function DigitalDesk({ onBackHome }: { onBackHome: () => void }) {
  const [selection, setSelection] = useState<DeskSelection | null>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const handleSelect = (
    id: DeskTargetId,
    focus: [number, number, number],
    look: [number, number, number]
  ) => {
    setSelection({ id, focus: { position: focus, lookAt: look } });
  };

  const handleClose = () => {
    setSelection(null);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-ink-950 overflow-hidden">
      {/* 3D Scene */}
      <Suspense fallback={<DeskLoader />}>
        <DigitalDeskScene
          selection={selection}
          onSelect={handleSelect}
          onHover={setHoverLabel}
        />
      </Suspense>

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(5,6,15,0.7)_100%)]" />

      {/* UI overlays */}
      <DeskTopBar onBackHome={onBackHome} />
      <DeskHelper visible={!selection} />
      <DeskQuickNav
        activeId={selection?.id ?? null}
        onSelect={(id) => {
          if (id === 'education') return;
          const cam = TARGET_CAMERA[id];
          handleSelect(id, cam.focus, cam.look);
        }}
      />
      <HoverHint label={hoverLabel} />
      {selection && (
        <DeskInfoPanel target={selection.id} onClose={handleClose} />
      )}
    </div>
  );
}
