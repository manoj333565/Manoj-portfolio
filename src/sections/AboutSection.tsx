import { Cpu, Database, LineChart, Terminal } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { profile } from '../data/profile';

const highlightIcons = [Cpu, Database, Terminal, LineChart];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Bridging Analytical Rigor with"
            highlight="Applied AI"
            subtitle="Grounded in Computer Science fundamentals, structured data analysis, and explainable machine learning systems."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="glass-card space-y-5 rounded-3xl p-6 sm:p-8">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-slate-700 sm:text-[17px] dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  'Data Analytics & BI',
                  'Python Engineering',
                  'Explainable AI (SHAP)',
                  'Computer Vision',
                  'Generative AI (OCI)',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {profile.aboutHighlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <Reveal key={item.label} delay={idx * 0.06}>
                  <TiltCard intensity={6} className="h-full p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan-500 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-4 font-mono text-xs tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {item.label}
                    </div>
                    <div className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                      {item.value}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
