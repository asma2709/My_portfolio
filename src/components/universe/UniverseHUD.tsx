import { Compass, Download, LayoutGrid, Sparkles } from 'lucide-react';
import { PERSONAL } from '@/data/portfolio';
import { UNIVERSE_ZONES, type UniverseZoneId } from '@/three/universe/worldConfig';

type UniverseHUDProps = {
  activeZone: UniverseZoneId | null;
  hideHint?: boolean;
  onTeleport: (zoneId: UniverseZoneId) => void;
  onSwitchClassic: () => void;
};

/**
 * Minimal, responsive HUD for the unified 3D Universe:
 * - Top bar with branding, active zone indicator, Resume PDF download, and Classic View fallback.
 * - Bottom quick-teleport bar for 1-tap navigation across all 5 island zones.
 */
export function UniverseHUD({
  activeZone,
  hideHint = false,
  onTeleport,
  onSwitchClassic,
}: UniverseHUDProps) {
  const currentZone = UNIVERSE_ZONES.find((z) => z.id === activeZone) ?? null;

  return (
    <>
      {/* Top Bar */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 p-4 sm:p-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          {/* Brand + Active Zone Pill */}
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-full glass px-4 py-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-glow to-cyan-glow font-display text-xs font-bold text-ink-950">
              A
            </span>
            <div className="leading-tight">
              <p className="font-display text-xs sm:text-sm font-semibold text-white">
                {PERSONAL.name}
              </p>
              <p className="font-mono text-[10px] text-cyan-glow">
                {currentZone ? currentZone.label : 'Exploring ASMA Island'}
              </p>
            </div>
          </div>

          {/* Actions: Resume + Classic Fallback */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={PERSONAL.resumeUrl}
              download={PERSONAL.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-xl transition-colors hover:bg-cyan-glow/20"
            >
              <Download size={14} className="text-cyan-glow" />
              <span className="hidden sm:inline">Resume (PDF)</span>
              <span className="sm:hidden">CV</span>
            </a>

            <button
              type="button"
              onClick={onSwitchClassic}
              className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:text-white hover:border-violet-glow/50"
            >
              <LayoutGrid size={14} className="text-violet-glow" />
              <span>Classic View</span>
            </button>
          </div>
        </div>
      </header>

      {/* Zone Arrival Indicator */}
      {currentZone && (
        <div className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-10 w-max max-w-[90vw]">
          <div className="glass rounded-full px-4 py-1.5 flex items-center gap-2 animate-[fadeUp_0.3s_ease-out_forwards]">
            <Sparkles size={13} className="text-cyan-glow shrink-0" />
            <span className="text-xs font-medium text-white">{currentZone.label}</span>
            <span className="text-slate-500 hidden sm:inline">·</span>
            <span className="text-xs text-slate-400 hidden sm:inline">{currentZone.subtitle}</span>
          </div>
        </div>
      )}

      {/* Desktop driving hint */}
      {!hideHint && (
        <div className="pointer-events-none fixed bottom-20 left-1/2 -translate-x-1/2 z-10 hidden md:block">
          <div className="rounded-full glass px-4 py-1.5 flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <Compass size={12} className="text-violet-glow" />
            <span>WASD / Arrows to drive · Shift / Space to boost · Click a portal to jump</span>
          </div>
        </div>
      )}

      {/* Bottom Zone Teleport Bar */}
      <nav
        aria-label="Universe zones"
        className="pointer-events-none fixed bottom-4 left-0 right-0 z-20 flex justify-center px-3"
      >
        <div className="pointer-events-auto flex items-center gap-1 overflow-x-auto max-w-full rounded-full glass p-1.5">
          {UNIVERSE_ZONES.map((zone) => {
            const isActive = activeZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onTeleport(zone.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-glow to-cyan-glow text-ink-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {zone.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
