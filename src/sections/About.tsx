import { Sparkles, Rocket, Compass } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { ABOUT_PARAGRAPHS, ABOUT_STATS, PERSONAL } from '@/data/portfolio';

const PILLARS = [
  { icon: Compass, title: 'Curiosity', text: 'Questioning how intelligence works.' },
  { icon: Sparkles, title: 'Creativity', text: 'Designing systems that feel alive.' },
  { icon: Rocket, title: 'Impact', text: 'Building technology that matters.' },
];

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="01 — About"
          title="The mind behind the"
          highlight="universe"
          description="A glimpse into who I am, what drives me, and the future I'm building toward."
        />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Narrative */}
          <div className="space-y-6">
            {ABOUT_PARAGRAPHS.map((para, i) => (
              <Reveal key={i} delay={i * 120}>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={300}>
              <div className="grid grid-cols-3 gap-4 pt-6">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass glass-hover rounded-2xl p-4 text-center"
                  >
                    <div className="font-display text-2xl md:text-3xl font-bold text-gradient">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] md:text-xs text-slate-400 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Pillars card */}
          <Reveal delay={200}>
            <div className="glass rounded-3xl p-8 h-full">
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-glow mb-6">
                What drives me
              </div>
              <div className="space-y-6">
                {PILLARS.map((p) => (
                  <div key={p.title} className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-glow/20 to-cyan-glow/20 border border-white/10">
                      <p.icon size={20} className="text-cyan-glow" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white">{p.title}</h3>
                      <p className="text-sm text-slate-400 mt-0.5">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm text-slate-400">
                  <span className="text-white font-medium">{PERSONAL.degree}</span>
                  {' · '}
                  {PERSONAL.duration}
                </p>
                <p className="text-sm text-slate-500 mt-1">{PERSONAL.college}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
