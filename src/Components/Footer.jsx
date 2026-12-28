import React from "react";
import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { contactDetails, personalDetails, socialMediaUrl } from "../Details";

function Footer() {
  return (
    <footer className="w-full max-w-full overflow-x-hidden border-t border-slate-200 dark:border-[#222630] bg-[#F8F9FA] dark:bg-[#0A0B0D]">
      <div className="max-width py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-center sm:text-left text-slate-500 dark:text-[#6B7280]">
          © {new Date().getFullYear()} {personalDetails.name} · {personalDetails.location}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <a
            href={socialMediaUrl.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (@nirbhaycodess)"
            title="GitHub"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={socialMediaUrl.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <FaLinkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={socialMediaUrl.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (@nirbhay.yadav_)"
            title="Instagram (@nirbhay.yadav_)"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
          >
            <FaInstagram className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={socialMediaUrl.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            title="LeetCode"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <SiLeetcode className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${contactDetails.email}`}
            aria-label="Email Nirbhay Yadav"
            title={contactDetails.email}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-slate-500 dark:text-[#A1A7B3] hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
