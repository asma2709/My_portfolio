import type { MutableRefObject } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import type { VehicleInput } from '@/three/universe/worldConfig';

type DriveButtonProps = {
  label: string;
  field: keyof VehicleInput;
  inputRef: MutableRefObject<VehicleInput>;
  children: React.ReactNode;
  accent?: boolean;
};

function DriveButton({
  label,
  field,
  inputRef,
  children,
  accent = false,
}: DriveButtonProps) {
  const setPressed = (pressed: boolean) => {
    inputRef.current[field] = pressed;
  };

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        setPressed(true);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onContextMenu={(e) => e.preventDefault()}
      className={`touch-none select-none grid h-12 w-12 place-items-center rounded-2xl border backdrop-blur-xl transition-transform active:scale-90 ${
        accent
          ? 'border-cyan-glow/50 bg-cyan-glow/20 text-cyan-glow'
          : 'border-white/15 bg-ink-950/75 text-slate-200'
      }`}
    >
      {children}
    </button>
  );
}

/**
 * On-screen touch D-pad + boost control for mobile/tablet visitors.
 */
export function MobileControls({
  inputRef,
}: {
  inputRef: MutableRefObject<VehicleInput>;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-20 flex items-end justify-between px-4 md:hidden">
      {/* Left / Right steering */}
      <div className="pointer-events-auto flex items-center gap-2">
        <DriveButton label="Steer left" field="left" inputRef={inputRef}>
          <ChevronLeft size={22} />
        </DriveButton>
        <DriveButton label="Steer right" field="right" inputRef={inputRef}>
          <ChevronRight size={22} />
        </DriveButton>
      </div>

      {/* Forward / Reverse / Boost */}
      <div className="pointer-events-auto flex items-end gap-2">
        <DriveButton label="Boost" field="boost" inputRef={inputRef} accent>
          <Zap size={18} />
        </DriveButton>
        <div className="flex flex-col gap-2">
          <DriveButton label="Drive forward" field="forward" inputRef={inputRef}>
            <ChevronUp size={22} />
          </DriveButton>
          <DriveButton label="Reverse" field="backward" inputRef={inputRef}>
            <ChevronDown size={22} />
          </DriveButton>
        </div>
      </div>
    </div>
  );
}
