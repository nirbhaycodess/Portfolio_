import React, { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { personalDetails, socialMediaUrl } from "../Details";

const NAV_ITEMS = [
  { href: "#projects", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#dsa-log", label: "DSA Log" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Header({
  isDark,
  onToggleTheme,
  motionEnabled,
  onToggleMotion,
  onOpenPalette,
  onOpenInquiry,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full max-w-full border-b border-slate-200/80 dark:border-[#222630]/80 bg-[#F8F9FA]/90 dark:bg-[#0A0B0D]/90 backdrop-blur-md">
      <div className="max-width flex h-16 items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2 font-primary text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F3F4F6] shrink-0"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>nirbhay.dev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={personalDetails.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
          >
            Resume ↗
          </a>
        </nav>

        {/* Actions — guaranteed 44x44px minimum touch targets */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Desktop quick social icons */}
          <div className="hidden lg:flex items-center gap-1 mr-1">
            <a
              href={socialMediaUrl.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (@nirbhaycodess)"
              title="GitHub (@nirbhaycodess)"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={socialMediaUrl.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
            >
              <FaLinkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={socialMediaUrl.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (@nirbhay.yadav_)"
              title="Instagram (@nirbhay.yadav_)"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-pink-600 dark:hover:text-pink-400 hover:bg-slate-100 dark:hover:bg-[#14171D] transition-colors"
            >
              <FaInstagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Command Palette (Cmd/Ctrl+K)"
            className="hidden sm:inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] px-2.5 text-xs font-mono text-slate-500 dark:text-[#A1A7B3] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionEnabled ? "Disable motion and 3D canvas" : "Enable motion and 3D canvas"}
            title={motionEnabled ? "3D & Motion: On" : "3D & Motion: Off"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
          >
            <span className="text-[11px] font-mono font-semibold">
              {motionEnabled ? "3D" : "2D"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6] transition-colors"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry("internship")}
            className="hidden sm:inline-flex min-h-11 items-center rounded-md bg-slate-900 dark:bg-[#F3F4F6] px-4 text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 transition-opacity"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex md:hidden min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-700 dark:text-[#F3F4F6]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer / Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 dark:border-[#222630] bg-[#F8F9FA] dark:bg-[#0A0B0D] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base text-slate-700 dark:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={personalDetails.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center rounded-md px-3 text-base text-slate-700 dark:text-[#F3F4F6] hover:bg-slate-100 dark:hover:bg-[#14171D]"
          >
            Resume ↗
          </a>

          <div className="pt-3 flex items-center gap-2 border-t border-slate-200 dark:border-[#222630]">
            <a
              href={socialMediaUrl.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-700 dark:text-[#F3F4F6]"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={socialMediaUrl.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-700 dark:text-[#F3F4F6]"
            >
              <FaLinkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={socialMediaUrl.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-700 dark:text-[#F3F4F6]"
            >
              <FaInstagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={socialMediaUrl.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-700 dark:text-[#F3F4F6]"
            >
              <SiLeetcode className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenInquiry("internship");
              }}
              className="flex-1 min-h-11 rounded-md bg-slate-900 dark:bg-[#F3F4F6] text-sm font-medium text-white dark:text-[#0A0B0D]"
            >
              Inquire
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="min-h-11 min-w-11 rounded-md border border-slate-200 dark:border-[#222630] px-4 text-sm font-mono text-slate-600 dark:text-[#A1A7B3]"
            >
              ⌘K
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
