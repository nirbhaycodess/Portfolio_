import React from "react";
import { Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import TechBadge from "./TechBadge";

function Project({ title, image, description, techstack, previewLink, githubLink }) {
  const techs = techstack ? techstack.split(",").map((t) => t.trim()) : [];
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] transition-colors hover:border-slate-300 dark:hover:border-slate-600">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#14171D]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-primary text-lg font-semibold text-slate-900 dark:text-[#F3F4F6]">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {techs.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-[#222630] pt-4 text-sm">
          {previewLink && (
            <a
              href={previewLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live app for ${title}`}
              title="Live Demo"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-3 text-xs font-medium text-slate-800 dark:text-[#F3F4F6] hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} source code on GitHub`}
            title="Source Code on GitHub"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-3 text-xs font-medium text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
          >
            <FaGithub className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default Project;
