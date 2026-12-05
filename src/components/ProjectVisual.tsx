import { ProjectItem } from '../data/projects';

export function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  if (project.visualTheme === 'ml-shap') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#091224] via-[#0d1933] to-[#161238] p-5 text-slate-100">
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300/80">
          <span>edunexora_ai.streamlit</span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-emerald-300">
            96% Accuracy
          </span>
        </div>

        <div className="my-2 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">MODEL</div>
            <div className="mt-0.5 text-xs font-semibold text-white">Random Forest</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">XAI LAYER</div>
            <div className="mt-0.5 text-xs font-semibold text-cyan-300">SHAP Values</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">STORAGE</div>
            <div className="mt-0.5 text-xs font-semibold text-violet-300">SQLite</div>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-white/10 bg-black/25 p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>SHAP Feature Attribution Preview</span>
            <span className="text-cyan-300">Probability Output</span>
          </div>
          {[
            { label: 'Study Engagement', w: 'w-[86%]', color: 'from-cyan-400 to-blue-500' },
            { label: 'Prior Assessments', w: 'w-[72%]', color: 'from-blue-400 to-indigo-500' },
            { label: 'Attendance Pattern', w: 'w-[58%]', color: 'from-violet-400 to-purple-500' },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-300">
                <span>{bar.label}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className={`h-full ${bar.w} rounded-full bg-gradient-to-r ${bar.color}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'analytics-bi') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071522] via-[#0c1d30] to-[#0f172a] p-5 text-slate-100">
        <div className="flex items-center justify-between text-[11px] font-mono text-sky-300/85">
          <span>retail_behavior.pbix</span>
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-sky-300">
            3,900 Records
          </span>
        </div>

        <div className="my-2 flex items-end gap-2 rounded-xl border border-white/10 bg-black/25 px-3 pt-4 pb-2.5">
          {[38, 64, 52, 84, 71, 92, 68].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-t bg-gradient-to-t from-blue-600/80 via-cyan-400/85 to-teal-300/90 transition-all duration-500 group-hover:brightness-110"
                style={{ height: `${Math.round(h * 0.68)}px` }}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5">
            <div className="text-[10px] font-mono text-slate-400">PIPELINE</div>
            <div className="text-[11px] font-semibold text-white">Python EDA</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5">
            <div className="text-[10px] font-mono text-slate-400">WAREHOUSE</div>
            <div className="text-[11px] font-semibold text-cyan-300">PostgreSQL</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5">
            <div className="text-[10px] font-mono text-slate-400">BI LAYER</div>
            <div className="text-[11px] font-semibold text-amber-300">Power BI</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b1024] via-[#131433] to-[#0a1728] p-5 text-slate-100">
      <div className="flex items-center justify-between text-[11px] font-mono text-violet-300/85">
        <span>vision_attendance.py</span>
        <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 text-violet-300">
          OpenCV + LBPH
        </span>
      </div>

      <div className="relative my-2 flex flex-1 items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/30 p-3">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-cyan-400/60 bg-cyan-500/5 sm:h-24 sm:w-24">
          <span className="absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2 border-cyan-400" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2 border-cyan-400" />
          <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-cyan-400" />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-r-2 border-b-2 border-cyan-400" />
          <svg
            viewBox="0 0 48 48"
            className="h-10 w-10 text-cyan-300/85 sm:h-12 sm:w-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="24" cy="18" r="7" />
            <path d="M11 39c2.5-6.5 7.5-9.5 13-9.5s10.5 3 13 9.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="min-w-0 space-y-1.5 font-mono text-[10px]">
          <div className="truncate text-emerald-300">[STREAM] Face Detected</div>
          <div className="truncate text-cyan-300">[LBPH] Identity Matched</div>
          <div className="truncate text-slate-300">[MySQL] Attendance Logged</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>Student Mgmt • Dataset Training</span>
        <span className="text-cyan-300">MySQL Sync</span>
      </div>
    </div>
  );
}
