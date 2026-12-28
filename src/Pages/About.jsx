import React from "react";
import { eduDetails, personalDetails } from "../Details";

function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 dark:border-[#222630]"
    >
      <div className="max-width section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Background */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Background
            </p>
            <h2 className="mt-2 font-primary text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
              About
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
              {personalDetails.about}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
              I care about clear architecture, predictable client state, responsive layouts
              (including desktop, Samsung DeX / tablets, and mobile), and shipping honest,
              maintainable software without inflating claims.
            </p>
          </div>

          {/* Education */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Education
            </p>
            <h3 className="mt-2 font-primary text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
              Academic Track
            </h3>

            <div className="mt-5 space-y-3">
              {eduDetails.map(({ Position, Company, Location, Type, Duration }) => (
                <article
                  key={`${Company}-${Duration}`}
                  className="rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-primary text-base font-semibold text-slate-900 dark:text-[#F3F4F6]">
                        {Position}
                      </h4>
                      <p className="mt-1 text-sm text-slate-600 dark:text-[#A1A7B3]">
                        {Company} · {Location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-[#6B7280]">
                      {Duration.trim()}
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="inline-block rounded border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-[#A1A7B3]">
                      {Type}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
