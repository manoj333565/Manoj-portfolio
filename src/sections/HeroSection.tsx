import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import profileWebp from '../assets/profile.webp';
import profileJpg from '../assets/profile.jpg';
import { profile } from '../data/profile';
import { TiltCard } from '../components/TiltCard';
import { useReducedMotionPreference } from '../hooks/useReducedMotion';

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % profile.rotatingTitles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: 'github' | 'linkedin'
  ) => {
    const item = profile.social[platform];
    if (!item.configured || !item.url) {
      e.preventDefault();
      setSocialNotice(item.placeholderNote ?? `${item.label} link can be set in src/data/profile.ts`);
      window.setTimeout(() => setSocialNotice(null), 3500);
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Data Analyst &amp; AI/ML Opportunities</span>
            <span className="hidden text-cyan-500/60 sm:inline">|</span>
            <span className="hidden items-center gap-1 text-slate-600 sm:inline-flex dark:text-slate-300">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {profile.location}
            </span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m{' '}
            <span className="text-gradient block sm:inline">{profile.name}</span>
          </h1>

          {/* Rotating Title */}
          <div className="mt-3 flex min-h-[2.5rem] items-center gap-2.5 py-0.5 text-xl font-semibold sm:mt-4 sm:text-2xl">
            <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">&gt;_</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={profile.rotatingTitles[titleIndex]}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="font-display leading-snug bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-violet-300"
              >
                {profile.rotatingTitles[titleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-3 max-w-2xl text-base font-medium text-slate-800 sm:mt-4 sm:text-lg dark:text-slate-100">
            {profile.headline}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {profile.heroSummary}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:px-6 sm:py-3.5"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={profile.resumeUrl}
              download={profile.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-400/35 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-900 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-600 sm:px-5 sm:py-3.5 dark:border-white/20 dark:bg-white/[0.08] dark:text-white dark:hover:text-cyan-300"
            >
              <Download className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/40 bg-violet-500/15 px-4 py-3 text-sm font-semibold text-violet-700 transition hover:-translate-y-0.5 hover:border-violet-400/70 hover:bg-violet-500/25 sm:px-5 sm:py-3.5 dark:text-violet-200"
            >
              <Mail className="h-4 w-4" />
              Let&apos;s Connect
            </a>
          </div>

          {/* Social Links & Secondary Positioning */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <a
                href={profile.social.github.url || '#contact'}
                target={profile.social.github.configured ? '_blank' : undefined}
                rel={profile.social.github.configured ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, 'github')}
                aria-label="GitHub profile"
                title={
                  profile.social.github.configured
                    ? 'Visit GitHub'
                    : 'GitHub link configurable in src/data/profile.ts'
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/30 bg-white/75 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-500 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={profile.social.linkedin.url || '#contact'}
                target={profile.social.linkedin.configured ? '_blank' : undefined}
                rel={profile.social.linkedin.configured ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, 'linkedin')}
                aria-label="LinkedIn profile"
                title={
                  profile.social.linkedin.configured
                    ? 'Visit LinkedIn'
                    : 'LinkedIn link configurable in src/data/profile.ts'
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/30 bg-white/75 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-500 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <span className="hidden h-5 w-px bg-slate-500/30 sm:inline-block" />

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-mono text-slate-500 dark:text-slate-400">Focus:</span>
              {profile.secondaryRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-slate-400/25 bg-slate-500/10 px-2.5 py-1 text-slate-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {socialNotice ? (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300"
              >
                {socialNotice}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Right Column: Portrait Card */}
        <div className="order-1 flex min-w-0 justify-center lg:order-2 lg:col-span-5">
          <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="animate-pulse-glow absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-500/25 via-blue-500/20 to-violet-500/25 blur-2xl"
            />

            <TiltCard intensity={8} className="p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
                <picture>
                  <source srcSet={profileWebp} type="image/webp" />
                  <img
                    src={profileJpg}
                    alt={`${profile.name} - ${profile.primaryRole}`}
                    width={712}
                    height={712}
                    className="aspect-square w-full object-cover object-top"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2 backdrop-blur-md">
                  <div>
                    <div className="text-xs font-semibold text-white">{profile.name}</div>
                    <div className="font-mono text-[11px] text-cyan-300">
                      B.Tech (Hons.) CSE &bull; 8.01 CGPA
                    </div>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Verified Quick Telemetry Strip */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-slate-500/15 bg-slate-500/5 px-2.5 py-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-slate-900 sm:text-xs dark:text-white">
                      96% Accuracy
                    </div>
                    <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                      Random Forest
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-500/15 bg-slate-500/5 px-2.5 py-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-slate-900 sm:text-xs dark:text-white">
                      OCI GenAI
                    </div>
                    <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                      Oracle Certified
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
