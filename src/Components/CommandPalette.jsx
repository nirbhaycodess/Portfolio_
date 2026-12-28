import React, { useEffect, useMemo, useRef, useState } from "react";
import { contactDetails, flagshipCaseStudies, socialMediaUrl } from "../Details";

function CommandPalette({
  open,
  onClose,
  onSelectCaseStudy,
  onToggleMotion,
  motionEnabled,
  onOpenInquiry,
  onNotify,
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      ...flagshipCaseStudies.map((study) => ({
        id: `study-${study.slug}`,
        group: "Case Studies",
        label: `${study.title} — ${study.subtitle}`,
        keywords: `${study.title} ${study.category} ${study.techstack.join(" ")}`,
        run: () => onSelectCaseStudy(study),
      })),
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Jump to Case Studies",
        keywords: "projects work portfolio",
        run: () => {
          window.location.hash = "#projects";
        },
      },
      {
        id: "nav-stack",
        group: "Navigate",
        label: "Jump to Stack Matrix",
        keywords: "skills technologies matrix",
        run: () => {
          window.location.hash = "#stack";
        },
      },
      {
        id: "nav-dsa",
        group: "Navigate",
        label: "Jump to DSA & Systems Snapshot",
        keywords: "dsa algorithms leetcode cpp",
        run: () => {
          window.location.hash = "#dsa-log";
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: `Copy Email (${contactDetails.email})`,
        keywords: "email copy contact mail",
        run: async () => {
          try {
            await navigator.clipboard.writeText(contactDetails.email);
            onNotify("Email copied to clipboard");
          } catch {
            onNotify(contactDetails.email);
          }
        },
      },
      {
        id: "action-inquire",
        group: "Actions",
        label: "Open Recruiter / Client Inquiry Drawer",
        keywords: "hire internship freelance contact",
        run: () => onOpenInquiry("internship"),
      },
      {
        id: "action-motion",
        group: "Preferences",
        label: `Toggle 3D & Motion (Currently ${motionEnabled ? "On" : "Off"})`,
        keywords: "motion 3d webgl animation reduced",
        run: () => onToggleMotion(),
      },
      {
        id: "link-github",
        group: "Links",
        label: "Open GitHub (nirbhaycodess)",
        keywords: "github code repos",
        run: () => window.open(socialMediaUrl.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "link-linkedin",
        group: "Links",
        label: "Open LinkedIn",
        keywords: "linkedin profile",
        run: () => window.open(socialMediaUrl.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "link-leetcode",
        group: "Links",
        label: "Open LeetCode",
        keywords: "leetcode dsa profile",
        run: () => window.open(socialMediaUrl.leetcode, "_blank", "noopener,noreferrer"),
      },
    ],
    [motionEnabled, onNotify, onOpenInquiry, onSelectCaseStudy, onToggleMotion]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return undefined;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        aria-label="Close command palette"
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-default"
      />
      <div className="animate-modal-in relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 dark:border-[#2C3240] bg-white dark:bg-[#111318] shadow-2xl">
        <div className="flex items-center border-b border-slate-200 dark:border-[#222630] px-4">
          <span className="font-mono text-xs text-slate-400 mr-3">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to case study, copy email, toggle 3D..."
            className="h-12 w-full bg-transparent text-sm text-slate-900 dark:text-[#F3F4F6] placeholder-slate-400 dark:placeholder-[#6B7280] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-slate-200 dark:border-[#222630] px-1.5 py-0.5 font-mono text-[10px] text-slate-500"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-slate-500 dark:text-[#6B7280]">
              No matching commands.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  item.run();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 dark:text-[#E5E7EB] hover:bg-slate-100 dark:hover:bg-[#1A1E26] transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-[#6B7280]">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;

