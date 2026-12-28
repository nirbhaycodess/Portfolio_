import React from "react";
import { BookOpen, ExternalLink, Smartphone } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Project from "../Components/Project";
import TechBadge from "../Components/TechBadge";
import { flagshipCaseStudies, projectDetails } from "../Details";

function Projects({ onSelectCaseStudy, github }) {
  const isGithubSynced = github?.status === "synced" && github?.profile;
  return (
    <section
      id="projects"
      className="w-full max-w-full overflow-x-hidden border-b border-slate-200/80 dark:border-[#222630]"
    >
      <div className="max-width section">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Selected Engineering Work
            </p>
            <h2 className="mt-2 font-primary text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
              Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-[#A1A7B3]">
            Click any flagship build to inspect its architecture diagram, key trade-offs, and
            real failure modes fixed.
          </p>
        </div>

        {/* Flagship Case Studies */}
        <div className="mt-10 space-y-4">
          {flagshipCaseStudies.map((study) => (
            <article
              key={study.slug}
              className="group rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-5 sm:p-8 transition-colors hover:border-slate-300 dark:hover:border-slate-600"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500 dark:text-[#6B7280]">
                    <span className="text-sky-600 dark:text-sky-400">{study.index}</span>
                    <span>{study.category}</span>
                    <span>·</span>
                    <span>{study.year}</span>
                    {study.mobileSupported && (
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-700 dark:text-emerald-300">
                        <Smartphone className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{study.mobileLabel || "Mobile Ready"}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-primary text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6] break-words">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#D1D5DB]">
                    {study.subtitle}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
                    {study.summary}
                  </p>

                  {/* Tech Badges with Official Brand Icons */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.techstack.map((tech) => (
                      <TechBadge key={tech} name={tech} />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 lg:pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-slate-900 dark:bg-[#F3F4F6] px-5 text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 transition-opacity"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Read Case Study</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={study.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${study.title} source code on GitHub`}
                      title="Source Code on GitHub"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-3 text-xs font-medium text-slate-700 dark:text-[#D1D5DB] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                    >
                      <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                    {study.previewLink && (
                      <a
                        href={study.previewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${study.title}`}
                        title="Live Demo"
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-3 text-xs font-medium text-slate-700 dark:text-[#D1D5DB] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}
                    {study.mobileSupported && (
                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(study)}
                        aria-label={`Preview mobile details for ${study.title}`}
                        title={study.mobileLabel || "Mobile Preview"}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] text-slate-700 dark:text-[#D1D5DB] hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting Shipped Web Projects */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#222630] pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-primary text-xl font-semibold text-slate-900 dark:text-[#F3F4F6]">
                More Shipped Projects
              </h3>
              <span
                title={
                  isGithubSynced
                    ? "Live public repo count synced from GitHub API"
                    : "Using curated fallback project list"
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  isGithubSynced
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-slate-200 dark:border-[#262B36] bg-slate-50 dark:bg-[#14171D] text-slate-500 dark:text-[#A1A7B3]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isGithubSynced ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                  aria-hidden="true"
                />
                {isGithubSynced ? `Synced · ${github.profile.publicRepos} repos` : "Fallback"}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-[#6B7280]">
              Live deployments on Vercel
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectDetails.map((p) => (
              <Project
                key={p.slug}
                title={p.title}
                image={p.image}
                description={p.description}
                techstack={p.techstack}
                previewLink={p.previewLink}
                githubLink={p.githubLink}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
