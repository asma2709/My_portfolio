import { BadgeCheck } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { ACHIEVEMENTS, CERTIFICATIONS } from '@/data/portfolio';

export function Achievements() {
  return (
    <section id="achievements" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="04 — Achievements & Certifications"
          title="What I'm"
          highlight="proud of"
          description="Hackathon milestones, competitive programming progress, and verified certifications."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 120}>
              <div className="group glass glass-hover rounded-3xl p-7 flex items-start gap-5 h-full">
                <div className="relative shrink-0">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-glow/20 to-cyan-glow/20 border border-white/10">
                    <item.icon size={24} className="text-cyan-glow" />
                  </div>
                  <span className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-glow to-cyan-glow opacity-0 blur-md group-hover:opacity-30 transition-opacity" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-glow mb-5">
            Certifications
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={(i % 2) * 100}>
                <div className="glass glass-hover rounded-2xl p-5 flex items-start gap-4 h-full">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-glow/15 border border-white/10">
                    <BadgeCheck size={18} className="text-violet-glow" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold text-white leading-snug">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {cert.issuer} · {cert.year}
                      {cert.score ? ` · ${cert.score}` : ''}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
