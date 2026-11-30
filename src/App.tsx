import { Suspense, lazy, useState } from 'react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Achievements } from '@/sections/Achievements';
import { Education } from '@/sections/Education';
import { Contact } from '@/sections/Contact';

// Code-split the heavy 3D experiences so the portfolio shell stays light.
const CinematicIntro = lazy(() =>
  import('@/components/CinematicIntro').then((m) => ({ default: m.CinematicIntro }))
);
const UniverseExperience = lazy(() =>
  import('@/components/universe/UniverseExperience').then((m) => ({
    default: m.UniverseExperience,
  }))
);

function Loader({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-ink-950">
      <div className="flex flex-col items-center gap-4">
        <span className="font-display text-2xl font-bold text-gradient animate-pulse">
          Asma Shajahan
        </span>
        <span className="text-sm text-slate-500">{label}</span>
        <span className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-1/2 animate-[scanLine_1.2s_linear_infinite] bg-gradient-to-r from-violet-glow to-cyan-glow" />
        </span>
      </div>
    </div>
  );
}

type View = 'intro' | 'universe' | 'classic';

export default function App() {
  const [view, setView] = useState<View>('intro');

  return (
    <div className="relative min-h-screen">
      {view === 'intro' && (
        <Suspense fallback={<Loader label="Loading the universe…" />}>
          <CinematicIntro onEnter={() => setView('universe')} />
        </Suspense>
      )}

      {view === 'universe' && (
        <Suspense fallback={<Loader label="Entering ASMA Island…" />}>
          <UniverseExperience onSwitchClassic={() => setView('classic')} />
        </Suspense>
      )}

      {/* Classic 2D portfolio fallback */}
      <div className={view === 'classic' ? 'block' : 'hidden'}>
        <AnimatedBackground />
        <Navbar onOpenDesk={() => setView('universe')} />
        <main>
          <Hero onOpenDesk={() => setView('universe')} />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
