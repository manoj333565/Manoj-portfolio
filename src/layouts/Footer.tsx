import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-500/15 bg-white/60 py-10 backdrop-blur-md dark:bg-[#050814]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {profile.name}
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {profile.primaryRole} &bull; {profile.secondaryRoles.slice(0, 2).join(' & ')}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
            &copy; {year} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Manoj Kumar Mandal"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-500/20 bg-slate-500/5 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            aria-label="Call Manoj Kumar Mandal"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-500/20 bg-slate-500/5 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            <Phone className="h-4 w-4" />
          </a>
          {profile.social.github.configured && profile.social.github.url ? (
            <a
              href={profile.social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-500/20 bg-slate-500/5 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}
          {profile.social.linkedin.configured && profile.social.linkedin.url ? (
            <a
              href={profile.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-500/20 bg-slate-500/5 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
