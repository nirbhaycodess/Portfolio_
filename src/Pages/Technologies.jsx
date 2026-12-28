import React, { useState } from "react";
import { resolveTechIcon } from "../Components/TechBadge";
import { stackMatrixGroups } from "../Details";

function Technologies() {
  const [activeGroup, setActiveGroup] = useState("all");

  const visibleGroups =
    activeGroup === "all"
      ? stackMatrixGroups
      : stackMatrixGroups.filter((g) => g.id === activeGroup);

  return (
    <section
      id="stack"
      className="w-full max-w-full overflow-x-hidden border-b border-slate-200/80 dark:border-[#222630]"
    >
      {/* Keep legacy anchor #technologies working seamlessly */}
      <span id="technologies" className="block -mt-16 pt-16" aria-hidden="true" />

      <div className="max-width section">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Engineering Capabilities
            </p>
            <h2 className="mt-2 font-primary text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
              Stack Matrix
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-[#A1A7B3]">
            Grouped by practical engineering context with official icons — no arbitrary skill
            percentage bars.
          </p>
        </div>

        {/* Filter Tabs — 44px touch targets */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter stack matrix by domain"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "all"}
            onClick={() => setActiveGroup("all")}
            className={`min-h-11 rounded-md px-3.5 text-xs font-mono transition-colors ${
              activeGroup === "all"
                ? "bg-slate-900 text-white dark:bg-[#F3F4F6] dark:text-[#0A0B0D]"
                : "border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
            }`}
          >
            All Domains
          </button>
          {stackMatrixGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.id}
              onClick={() => setActiveGroup(group.id)}
              className={`min-h-11 rounded-md px-3.5 text-xs font-mono transition-colors ${
                activeGroup === group.id
                  ? "bg-slate-900 text-white dark:bg-[#F3F4F6] dark:text-[#0A0B0D]"
                  : "border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Matrix Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 dark:border-[#222630] pb-3">
                <h3 className="font-primary text-lg font-semibold text-slate-900 dark:text-[#F3F4F6]">
                  {group.label}
                </h3>
                <span className="font-mono text-[11px] text-slate-400 dark:text-[#6B7280] shrink-0">
                  {group.items.length} items
                </span>
              </div>
              <p className="mt-2.5 text-xs text-slate-500 dark:text-[#A1A7B3]">
                {group.summary}
              </p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.items.map((item) => {
                  const { Icon, color } = resolveTechIcon(item.name);
                  return (
                    <li
                      key={item.name}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-100 dark:border-[#1E222B] bg-slate-50/70 dark:bg-[#14171D] p-3"
                    >
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-[#262B36] bg-white dark:bg-[#0D0F14]">
                        <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-sm font-medium text-slate-900 dark:text-[#F3F4F6]">
                            {item.name}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-[#A1A7B3]">
                          {item.context}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Technologies;
