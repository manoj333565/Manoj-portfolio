import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers, Sparkles, Target, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-500/25 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-slate-500/25 bg-slate-900/60 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 h-56 w-full overflow-hidden rounded-2xl border border-white/10">
              <ProjectVisual project={project} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-600 dark:text-cyan-300">
                {project.metricBadge}
              </span>
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-slate-500/20 bg-slate-500/10 px-3 py-1 text-xs text-slate-600 dark:text-slate-300"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h3
              id="project-modal-title"
              className="font-display mt-4 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
              {project.subtitle}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-500/15 bg-slate-500/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Target className="h-4 w-4 text-cyan-400" />
                  Problem Being Solved
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.problemSolved}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-500/15 bg-slate-500/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  Documented Results
                </div>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Layers className="h-4 w-4 text-blue-400" />
                Key Features &amp; Architecture
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <div className="mb-2 text-xs font-mono tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-500/15 pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/5 px-4 py-2.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Github className="h-4 w-4" />
                  GitHub URL configurable in src/data/projects.ts
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
