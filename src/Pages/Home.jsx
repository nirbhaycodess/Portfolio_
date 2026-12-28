import React, { Suspense, lazy } from "react";
import SocialBar from "../Components/SocialBar";
import { personalDetails } from "../Details";

// Lazy-load Three.js WebGL canvas into a separate chunk
const HeroCanvas = lazy(() => import("../Components/HeroCanvas"));

function Home({ isDark, motionEnabled, onToggleMotion, onOpenInquiry, onOpenPalette, onNotify }) {
  const { name, location, availability, img, resumeUrl } = personalDetails;

  return (
    <section
      id="home"
      className="relative w-full max-w-full overflow-x-hidden border-b border-slate-200/80 dark:border-[#222630] editorial-grid-bg"
    >
      {/* Toggleable subtle Three.js / WebGL depth canvas */}
      {motionEnabled && (
        <Suspense fallback={null}>
          <HeroCanvas isDark={isDark} />
        </Suspense>
      )}

      <div className="relative z-10 max-width py-14 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-8 min-w-0">
            <div className="animate-reveal inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="leading-snug">{availability}</span>
            </div>

            <h1 className="animate-reveal-delay-1 mt-6 font-primary text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-[#F3F4F6] break-words">
              {name}
            </h1>

            <p className="animate-reveal-delay-1 mt-3 font-primary text-lg sm:text-2xl lg:text-[26px] font-medium tracking-tight text-slate-600 dark:text-[#A1A7B3]">
              Building full-stack products, real-time 3D web systems &amp; applied AI workflows.
            </p>

            <p className="animate-reveal-delay-2 mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
              B.Tech Computer Science student at Invertis University ({location}). Focused on
              TypeScript, React, Node.js/Express, React Native (Expo), Three.js/WebGL, and C++
              Data Structures &amp; Algorithms.
            </p>

            {/* Primary Actions — minimum 44px touch targets */}
            <div className="animate-reveal-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-slate-900 dark:bg-[#F3F4F6] px-5 text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 transition-opacity"
              >
                Explore Case Studies
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry("internship")}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 dark:border-[#2C3240] bg-white/80 dark:bg-[#111318]/90 px-5 text-sm font-medium text-slate-900 dark:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#1A1E26] transition-colors"
              >
                Hire / Internship Inquiry
              </button>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-medium text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
              >
                Resume ↗
              </a>
            </div>

            {/* Social Bar with GitHub, LinkedIn, Instagram, @engineerslogic, LeetCode, Email */}
            <div className="animate-reveal-delay-3 mt-8">
              <SocialBar compact onNotify={onNotify} />
            </div>

            {/* Quick preference controls */}
            <div className="animate-reveal-delay-3 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-500 dark:text-[#6B7280]">
              <button
                type="button"
                onClick={onToggleMotion}
                className="min-h-11 inline-flex items-center hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
              >
                3D canvas: {motionEnabled ? "on" : "off"}
              </button>
              <button
                type="button"
                onClick={onOpenPalette}
                className="hidden sm:inline-flex min-h-11 items-center hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
              >
                Press Ctrl/Cmd+K for quick jump
              </button>
            </div>
          </div>

          {/* Anchored Portrait Frame — fixed aspect ratio for zero CLS */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="animate-reveal-delay-2 relative w-44 sm:w-56 lg:w-full max-w-[280px] aspect-square rounded-2xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-2 shadow-sm">
              <div className="w-full h-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#14171D]">
                <img
                  src={img}
                  alt={name}
                  width="280"
                  height="280"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-3 hidden lg:flex items-center justify-between px-1 font-mono text-[11px] text-slate-500 dark:text-[#6B7280]">
                <span>Invertis Univ · B.Tech CS</span>
                <span>2025–2028</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
