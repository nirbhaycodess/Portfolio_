import React from "react";
import { ExternalLink } from "lucide-react";
import { SiCplusplus, SiLeetcode } from "react-icons/si";
import { dsaStats } from "../data/dsaStats.ts";

function DsaSystemsLog({ leetcode }) {
  const isSynced = leetcode?.status === "synced" && leetcode?.totalSolved !== null;
  const problemsSolved = isSynced ? String(leetcode.totalSolved) : dsaStats.problemsSolved;
  const difficulty = isSynced ? leetcode.difficulty : null;

  // Prefer live accepted submission if non-empty; fall back to manual override (#1365) in dsaStats.ts
  const latestSolved =
    isSynced && leetcode?.latestSolved?.title
      ? {
          number: "Latest AC",
          title: leetcode.latestSolved.title,
          url: leetcode.latestSolved.url || dsaStats.latestSolved.url,
        }
      : dsaStats.latestSolved;

  const { challengeLabel, leetcodeUrl, conceptsCleared } = dsaStats;

  return (
    <section
      id="dsa-log"
      className="w-full max-w-full overflow-x-hidden border-b border-slate-200/80 dark:border-[#222630]"
    >
      <div className="max-width py-10 md:py-14">
        <div className="rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-5">
          {/* Compact header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#222630] pb-3">
            <div className="flex items-center gap-2.5">
              <h2 className="font-primary text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
                DSA &amp; Systems Snapshot
              </h2>
              <span
                title={
                  isSynced
                    ? "Live stats synced from LeetCode API"
                    : "Using local fallback from src/data/dsaStats.ts"
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  isSynced
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-slate-200 dark:border-[#262B36] bg-slate-50 dark:bg-[#14171D] text-slate-500 dark:text-[#A1A7B3]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSynced ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                  aria-hidden="true"
                />
                {isSynced ? "Synced" : "Fallback"}
              </span>
            </div>

            <a
              href={leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open LeetCode profile"
              title="LeetCode Profile"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-3 font-mono text-xs text-slate-600 dark:text-[#A1A7B3] hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              <SiLeetcode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>LeetCode</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* 3 Clean Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* 1. Problems Solved */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-100 dark:border-[#1E222B] bg-slate-50/70 dark:bg-[#0D0F14] p-4 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
                Problems Solved
              </span>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-primary text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
                  {problemsSolved}
                </span>
                <span className="text-xs text-slate-600 dark:text-[#A1A7B3]">
                  {challengeLabel}
                </span>
              </div>
              {difficulty && (
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px] text-slate-500 dark:text-[#A1A7B3]">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    E {difficulty.easy}
                  </span>
                  <span className="text-amber-600 dark:text-amber-400">
                    M {difficulty.medium}
                  </span>
                  <span className="text-rose-600 dark:text-rose-400">
                    H {difficulty.hard}
                  </span>
                </div>
              )}
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-[#A1A7B3]">
                <SiCplusplus
                  className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <a
                  href={leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
                >
                  <SiLeetcode
                    className="h-3.5 w-3.5 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px]">@nirbhaycodeess</span>
                </a>
              </div>
            </div>

            {/* 2. Concepts Cleared */}
            <div className="rounded-lg border border-slate-100 dark:border-[#1E222B] bg-slate-50/70 dark:bg-[#0D0F14] p-4 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
                Concepts Cleared
              </span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {conceptsCleared.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#14171D] px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-[#D1D5DB]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Latest Solved */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-100 dark:border-[#1E222B] bg-slate-50/70 dark:bg-[#0D0F14] p-4 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
                Latest Solved
              </span>
              <a
                href={latestSolved.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex min-h-11 items-start justify-between gap-2 rounded-md p-1 -m-1 text-slate-900 dark:text-[#F3F4F6] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <span className="text-sm font-medium leading-snug break-words">
                  <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 mr-1">
                    {latestSolved.number}
                  </span>
                  — {latestSolved.title}
                </span>
                <ExternalLink
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-500 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DsaSystemsLog;
