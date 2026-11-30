import { useState } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import { NAV_LINKS, PERSONAL } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';

export function Navbar({ onOpenDesk }: { onOpenDesk?: () => void }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  const handleClick = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Logo */}
        <button
          onClick={() => handleClick('hero')}
          className="group flex items-center gap-2.5"
          aria-label="Home"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-glow to-cyan-glow font-display text-sm font-bold text-ink-950">
            A
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-violet-glow to-cyan-glow blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
          </span>
          <span className="font-display text-sm font-semibold tracking-widest text-white">
            {PERSONAL.shortName}
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-violet-glow to-cyan-glow" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Desk + CTA */}
        <div className="hidden lg:flex items-center gap-2">
          {onOpenDesk && (
            <button
              onClick={onOpenDesk}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-cyan-glow/20 hover:border-cyan-glow/70"
            >
              <Compass size={15} />
              3D Universe
            </button>
          )}
          <button
            onClick={() => handleClick('contact')}
            className="inline-flex items-center rounded-full border border-violet-glow/40 bg-violet-glow/10 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-violet-glow/20 hover:border-violet-glow/70"
          >
            Get in touch
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden grid h-10 w-10 place-items-center rounded-lg text-slate-200 hover:bg-white/5"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="mx-4 mt-3 glass rounded-2xl p-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`w-full text-left rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  active === link.id
                    ? 'bg-violet-glow/15 text-white'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
          {onOpenDesk && (
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenDesk();
                }}
                className="w-full text-left rounded-lg bg-cyan-glow/10 px-4 py-3 text-sm font-medium text-cyan-glow"
              >
                Enter 3D Universe →
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
