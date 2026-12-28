import React, { useEffect } from "react";
import { ExternalLink, Smartphone, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import TechBadge from "./TechBadge";
import { applyProjectSeo } from "../utils/seo";

function ArchitectureDiagram({ architecture }) {
  if (!architecture) return null;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#0D0F14] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
          Architecture Diagram
        </span>
        <span className="text-xs text-slate-500 dark:text-[#A1A7B3] text-right">
          {architecture.caption}
        </span>
      </div>
      <div className="space-y-3">
        {architecture.lanes.map((lane, laneIdx) => (
          <div key={lane.label} className="relative">
            <div className="mb-1.5 font-mono text-[11px] font-medium text-sky-600 dark:text-sky-400">
              {lane.label}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {lane.nodes.map((node) => (
                <div
                  key={node.title}
                  className="rounded-lg border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#14171D] px-3.5 py-2.5"
                >
                  <div className="text-sm font-medium text-slate-900 dark:text-[#F3F4F6]">
                    {node.title}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-[#A1A7B3]">
                    {node.detail}
                  </div>
                </div>
              ))}
            </div>
            {laneIdx < architecture.lanes.length - 1 && (
              <div
                aria-hidden="true"
                className="flex justify-center py-1 text-slate-400 dark:text-slate-600 text-xs font-mono"
              >
                ↓
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseStudyDrawer({ project, onClose, onOpenInquiry }) {
  useEffect(() => {
    if (!project) return undefined;
    applyProjectSeo(project);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study drawer"
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-default"
      />

      {/* Drawer panel */}
      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-slate-200 dark:border-[#222630] bg-white dark:bg-[#0A0B0D] shadow-2xl">
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-[#222630] bg-white/95 dark:bg-[#0A0B0D]/95 px-5 sm:px-8 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
              <span>Case Study {project.index}</span>
              <span>·</span>
              <span>{project.category}</span>
            </div>
            <h2
              id="case-study-title"
              className="truncate font-primary text-xl font-bold text-slate-900 dark:text-[#F3F4F6]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-600 dark:text-[#A1A7B3] hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-8">
          {/* Summary */}
          <div>
            <p className="text-lg font-medium text-slate-800 dark:text-[#E5E7EB]">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
              {project.summary}
            </p>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 border-y border-slate-200 dark:border-[#222630] py-4 text-xs">
              <div>
                <div className="font-mono uppercase text-slate-400 dark:text-[#6B7280]">Role</div>
                <div className="mt-1 font-medium text-slate-800 dark:text-[#F3F4F6]">
                  {project.role}
                </div>
              </div>
              <div>
                <div className="font-mono uppercase text-slate-400 dark:text-[#6B7280]">Timeline</div>
                <div className="mt-1 font-medium text-slate-800 dark:text-[#F3F4F6]">
                  {project.year}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono uppercase text-slate-400 dark:text-[#6B7280]">Source</div>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-block font-mono text-sky-600 dark:text-sky-400 hover:underline"
                >
                  {project.repoLabel} ↗
                </a>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.techstack.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
              {project.mobileSupported && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.mobileLabel || "Mobile Supported"}</span>
                </span>
              )}
            </div>
          </div>

          {/* Highlights */}
          <section>
            <h3 className="font-primary text-base font-semibold text-slate-900 dark:text-[#F3F4F6]">
              What I Built
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#A1A7B3]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architecture Diagram */}
          <section>
            <ArchitectureDiagram architecture={project.architecture} />
          </section>

          {/* Trade-offs */}
          <section>
            <h3 className="font-primary text-base font-semibold text-slate-900 dark:text-[#F3F4F6]">
              Architectural Trade-offs
            </h3>
            <div className="mt-3 space-y-3">
              {project.tradeoffs.map((t) => (
                <div
                  key={t.decision}
                  className="rounded-lg border border-slate-200 dark:border-[#222630] bg-slate-50/70 dark:bg-[#111318] p-4"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                    {t.decision}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#A1A7B3]">
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">Why: </span>
                    {t.why}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#A1A7B3]">
                    <span className="font-mono text-amber-600 dark:text-amber-400">Cost: </span>
                    {t.cost}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Failure Modes Fixed */}
          <section>
            <h3 className="font-primary text-base font-semibold text-slate-900 dark:text-[#F3F4F6]">
              Failure Modes &amp; Bugs Fixed
            </h3>
            <div className="mt-3 space-y-3">
              {project.failureModes.map((fm) => (
                <div
                  key={fm.issue}
                  className="rounded-lg border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#14171D] p-4"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                    {fm.issue}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#A1A7B3]">
                    <span className="font-mono text-rose-500 dark:text-rose-400">Root cause: </span>
                    {fm.rootCause}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#A1A7B3]">
                    <span className="font-mono text-sky-600 dark:text-sky-400">Fix: </span>
                    {fm.fix}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Illustrative Code Snippet */}
          {project.codeNote && (
            <section>
              <div className="rounded-xl border border-slate-200 dark:border-[#222630] bg-slate-950 p-4 overflow-x-auto">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {project.codeNote.language} · Representative pattern
                </div>
                <pre className="font-mono text-xs leading-relaxed text-slate-200">
                  <code>{project.codeNote.snippet}</code>
                </pre>
              </div>
            </section>
          )}
        </div>

        {/* Footer actions */}
        <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-[#222630] bg-white dark:bg-[#0A0B0D] px-5 sm:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 dark:border-[#2C3240] px-4 text-sm font-medium text-slate-800 dark:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
            >
              <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            {project.previewLink && (
              <a
                href={project.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 dark:border-[#2C3240] px-4 text-sm font-medium text-slate-800 dark:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenInquiry(project.slug === "escape-room" ? "3d-interactive" : "internship");
            }}
            className="inline-flex min-h-[42px] items-center rounded-md bg-slate-900 dark:bg-[#F3F4F6] px-4 text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 transition-opacity"
          >
            Discuss this build
          </button>
        </div>
      </aside>
    </div>
  );
}

export default CaseStudyDrawer;

