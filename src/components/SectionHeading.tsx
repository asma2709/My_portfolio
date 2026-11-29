import { Reveal } from './Reveal';

/**
 * Consistent section heading with eyebrow label, title and accent line.
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-px w-10 bg-gradient-to-r from-violet-glow to-cyan-glow" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-glow">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-slate-400 text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
