import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Compass } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { SkillCategory, skillCategories, skills } from '../data/skills';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const proficientCount = filteredSkills.filter((s) => s.proficiency === 'proficient').length;
  const learningCount = filteredSkills.filter((s) => s.proficiency === 'learning').length;

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Verified Stack &"
            highlight="Capabilities"
            subtitle="Skills strictly grounded in my resume, distinguishing hands-on project proficiency from foundational and expanding areas."
          />
        </Reveal>

        {/* Controls & Legend */}
        <Reveal className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {skillCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-md shadow-cyan-500/20'
                      : 'border border-slate-500/20 bg-white/60 text-slate-700 hover:border-cyan-400/50 dark:bg-white/[0.04] dark:text-slate-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Proficient ({proficientCount})
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <Compass className="h-3.5 w-3.5 text-violet-400" />
              Expanding / Certified ({learningCount})
            </span>
          </div>
        </Reveal>

        {/* Skills Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const isProficient = skill.proficiency === 'proficient';
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <TiltCard intensity={5} className="h-full p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] tracking-wider text-cyan-600 uppercase dark:text-cyan-400">
                          {skill.category}
                        </span>
                        <h3 className="font-display mt-1 text-base font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </h3>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          isProficient
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {isProficient ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" />
                            Proficient
                          </>
                        ) : (
                          <>
                            <Compass className="h-3 w-3" />
                            Expanding
                          </>
                        )}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.evidence}
                    </p>

                    {/* Qualitative readiness indicator bar (no invented numeric %) */}
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-500/15">
                      <div
                        className={`h-full rounded-full ${
                          isProficient
                            ? 'w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400'
                            : 'w-2/3 bg-gradient-to-r from-violet-400 to-cyan-400'
                        }`}
                      />
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
