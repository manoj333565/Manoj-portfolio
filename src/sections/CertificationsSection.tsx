import { Award, BadgeCheck, Code2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { certificationsAndAwards } from '../data/experience';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications & Achievements"
            title="Verified Credentials &"
            highlight="Recognition"
            subtitle="Industry certifications and competitive coding milestones documented on my resume."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsAndAwards.map((item, idx) => {
            const Icon =
              item.category === 'Award'
                ? Award
                : item.category === 'Coding'
                  ? Code2
                  : BadgeCheck;

            const badgeColor =
              item.category === 'Award'
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                : item.category === 'Coding'
                  ? 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                  : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300';

            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <TiltCard intensity={6} className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-500 dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${badgeColor}`}
                      >
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                      {item.issuer}
                      {item.period ? ` • ${item.period}` : ''}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.focus}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
