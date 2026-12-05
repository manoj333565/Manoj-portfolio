import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { ProjectModal } from '../components/ProjectModal';
import { ProjectVisual } from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import {
  ProjectCategory,
  ProjectItem,
  projectCategories,
  projects,
} from '../data/projects';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Production-Minded Data &"
            highlight="AI Builds"
            subtitle="Verified end-to-end projects spanning predictive machine learning, SQL + Power BI analytics, and real-time computer vision."
          />
        </Reveal>

        {/* Filter Pills */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-md shadow-cyan-500/20'
                    : 'border border-slate-500/20 bg-white/60 text-slate-700 hover:border-cyan-400/50 dark:bg-white/[0.04] dark:text-slate-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </Reveal>

        {/* Project Cards */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.28 }}
                className="group h-full"
              >
                <TiltCard intensity={6} className="flex h-full flex-col p-4 sm:p-5">
                  <div className="h-48 w-full overflow-hidden rounded-xl border border-white/10">
                    <ProjectVisual project={project} />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                        {project.metricBadge}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-3 rounded-xl border border-slate-500/15 bg-slate-500/5 p-3">
                      <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Problem Solved
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.problemSolved}
                      </p>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {project.results.slice(0, 2).map((res) => (
                        <li key={res} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-500/20 bg-slate-500/5 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-500/15 pt-4 mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                      >
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-500/20 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-400 dark:text-slate-300"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-500/20 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-400 dark:text-slate-300"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
