import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { PROJECTS, type Project } from '@/data/portfolio';

const ACCENT: Record<Project['accent'], { ring: string; glow: string; chip: string }> = {
  violet: {
    ring: 'from-violet-glow/20 to-violet-glow/5',
    glow: 'group-hover:bg-violet-glow/20',
    chip: 'text-violet-glow',
  },
  cyan: {
    ring: 'from-cyan-glow/20 to-cyan-glow/5',
    glow: 'group-hover:bg-cyan-glow/20',
    chip: 'text-cyan-glow',
  },
  fuchsia: {
    ring: 'from-fuchsia-500/20 to-fuchsia-500/5',
    glow: 'group-hover:bg-fuchsia-500/20',
    chip: 'text-fuchsia-400',
  },
};

export function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="03 — Projects"
          title="Featured"
          highlight="builds"
          description="A selection of projects exploring the intersection of artificial intelligence and real-world problem solving."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => {
            const accent = ACCENT[project.accent];
            return (
              <Reveal key={project.title} delay={(i % 2) * 140}>
                <article className="group glass glass-hover rounded-3xl p-7 h-full relative overflow-hidden cursor-default">
                  {/* glow on hover */}
                  <div
                    className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 ${accent.glow}`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${accent.ring} border border-white/10`}
                    >
                      <project.icon size={26} className={accent.chip} />
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-slate-600 transition-all group-hover:text-white group-hover:rotate-12"
                    />
                  </div>

                  <p className={`mt-6 font-mono text-xs uppercase tracking-[0.2em] ${accent.chip}`}>
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
