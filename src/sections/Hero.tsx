import { ArrowDown, MapPin, Sparkles, Monitor } from 'lucide-react';
import { PERSONAL } from '@/data/portfolio';

export function Hero({ onOpenDesk }: { onOpenDesk?: () => void }) {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Rotating orbit rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[560px] w-[560px] rounded-full border border-violet-glow/15 animate-spin-slow" />
        <div className="absolute inset-0 m-auto h-[760px] w-[760px] rounded-full border border-cyan-glow/10 animate-spin-rev" />
        <div className="absolute inset-0 m-auto h-[960px] w-[960px] rounded-full border border-white/5 animate-spin-slow" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-2 animate-fade-up">
          <Sparkles size={14} className="text-cyan-glow" />
          <span className="font-mono text-xs tracking-[0.25em] text-slate-300">
            {PERSONAL.role.toUpperCase()}
          </span>
        </div>

        {/* Brand name */}
        <h1
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] text-white animate-fade-up"
          style={{ animationDelay: '0.1s' }}
        >
          Asma Shajahan
          <br />
          <span className="text-gradient">DIGITAL UNIVERSE</span>
        </h1>

        {/* Tagline */}
        <p
          className="mt-8 font-mono text-sm sm:text-base tracking-[0.2em] text-slate-400 animate-fade-up"
          style={{ animationDelay: '0.25s' }}
        >
          {PERSONAL.tagline}
        </p>

        {/* Meta */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400 animate-fade-up"
          style={{ animationDelay: '0.4s' }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={15} className="text-cyan-glow" />
            {PERSONAL.location}
          </span>
          <span className="text-white/20">|</span>
          <span>{PERSONAL.college}</span>
        </div>

        {/* CTAs */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.55s' }}
        >
          <button
            onClick={() => scrollTo('projects')}
            className="group relative inline-flex items-center rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-7 py-3.5 font-medium text-ink-950 transition-transform hover:scale-105"
          >
            Explore My Universe
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
          </button>
          {onOpenDesk && (
            <button
              onClick={onOpenDesk}
              className="group inline-flex items-center gap-2 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-7 py-3.5 font-medium text-white transition-all hover:bg-cyan-glow/20 hover:border-cyan-glow/70"
            >
              <Monitor size={18} className="text-cyan-glow" />
              Enter Digital Desk
            </button>
          )}
          <button
            onClick={() => scrollTo('contact')}
            className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white transition-colors hover:border-violet-glow/50 hover:bg-white/5"
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-glow transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown size={18} className="animate-float" />
      </button>
    </section>
  );
}
