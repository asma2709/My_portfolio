import { PERSONAL } from '@/data/portfolio';

export function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/10 px-6 md:px-10 py-12">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-glow to-cyan-glow font-display text-sm font-bold text-ink-950">
            A
          </span>
          <div>
            <p className="font-display font-semibold text-white text-sm">
              {PERSONAL.shortName}
            </p>
            <p className="text-xs text-slate-500">{PERSONAL.tagline}</p>
          </div>
        </div>

        <button
          onClick={() => scrollTo('hero')}
          className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400 hover:text-cyan-glow transition-colors"
        >
          Back to top ↑
        </button>

        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} {PERSONAL.name}. Crafted with vision.
        </p>
      </div>
    </footer>
  );
}
