import { Briefcase, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { education, experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience & Education"
            title="Academic Foundation &"
            highlight="Industry Experience"
            subtitle="Verified professional internship and Computer Science engineering qualification."
          />
        </Reveal>

        <div className="relative ml-3 border-l-2 border-cyan-500/25 pl-6 sm:ml-6 sm:pl-10">
          {/* Experience Entries */}
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08} className="relative mb-10">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#050814] shadow-[0_0_16px_rgba(34,211,238,0.8)] sm:-left-[49px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              <TiltCard intensity={4} className="p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      <Briefcase className="h-3 w-3" />
                      {exp.status}
                    </div>
                    <h3 className="font-display mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-cyan-600 dark:text-cyan-400">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-500/20 bg-slate-500/5 px-3 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.duration}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {exp.summary}
                </p>

                {exp.responsibilities.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {exp.achievements.length > 0 ? (
                  <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Key Achievements
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {exp.achievements.map((ach) => (
                        <li key={ach}>&bull; {ach}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {exp.tools.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                ) : null}
              </TiltCard>
            </Reveal>
          ))}

          {/* Education Entries */}
          {education.map((edu, idx) => (
            <Reveal key={edu.degree} delay={(experiences.length + idx) * 0.08} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#050814] shadow-[0_0_16px_rgba(139,92,246,0.8)] sm:-left-[49px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>

              <TiltCard intensity={4} className="p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-violet-700 dark:text-violet-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </div>
                    <h3 className="font-display mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-violet-600 dark:text-violet-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-500/20 bg-slate-500/5 px-3 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-violet-400" />
                      {edu.graduationYear}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 text-violet-400" />
                  <span>{edu.location}</span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
