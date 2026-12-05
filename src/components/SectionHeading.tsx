interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-cyan-600 uppercase dark:text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}{' '}
        {highlight ? <span className="text-gradient">{highlight}</span> : null}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
