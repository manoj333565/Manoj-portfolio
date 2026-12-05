import { ArrowLeft, Terminal } from 'lucide-react';

export function NotFoundPage({ onGoHome }: { onGoHome: () => void }) {
  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="glass-card max-w-lg rounded-3xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
          <Terminal className="h-7 w-7" />
        </div>
        <div className="mt-5 font-mono text-sm tracking-widest text-cyan-500 uppercase">
          Error 404 &bull; Route Not Found
        </div>
        <h1 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          This endpoint doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page you requested could not be located. Return to Manoj Kumar Mandal&apos;s
          portfolio to explore projects, skills, and experience.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>
      </div>
    </main>
  );
}
