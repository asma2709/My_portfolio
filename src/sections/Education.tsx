import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { EDUCATION } from '@/data/portfolio';

export function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="05 — Education"
          title="Academic"
          highlight="journey"
          description="The foundation powering my pursuit of artificial intelligence and machine learning."
        />

        <div className="relative max-w-3xl">
          {/* timeline line */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-glow via-cyan-glow to-transparent" />

          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.institution} delay={i * 150}>
              <div className="relative flex gap-6 pb-8">
                {/* node */}
                <div className="relative z-10 shrink-0">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-glow to-cyan-glow text-ink-950 glow-ring">
                    <edu.icon size={26} />
                  </div>
                </div>

                <div className="glass glass-hover rounded-3xl p-7 flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-glow/15 px-3 py-1 text-xs font-medium text-violet-glow">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-cyan-glow font-medium">{edu.degree}</p>
                  <p className="mt-3 text-slate-400 leading-relaxed">{edu.detail}</p>

                  <div className="mt-5 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={14} className="text-cyan-glow" />
                    {edu.location}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Future node */}
          <Reveal delay={300}>
            <div className="relative flex gap-6">
              <div className="relative z-10 shrink-0">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-dashed border-white/20 text-slate-500">
                  <GraduationCap size={26} />
                </div>
              </div>
              <div className="flex-1 rounded-3xl border border-dashed border-white/10 p-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                  The road ahead
                </p>
                <p className="mt-2 text-slate-400 leading-relaxed">
                  Continuously learning, building, and reaching toward the frontier of AI.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
