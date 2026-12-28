import React from "react";
import { Mail, Copy } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { contactDetails, socialMediaUrl } from "../Details";

function SocialBar({ onNotify, compact = false, showLabels = false, className = "" }) {
  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      onNotify?.("Email copied to clipboard");
    } catch {
      onNotify?.(contactDetails.email);
    }
  };

  const links = [
    {
      label: "GitHub",
      title: "GitHub (@nirbhaycodess)",
      href: socialMediaUrl.github,
      Icon: FaGithub,
      hoverClass: "hover:text-slate-900 dark:hover:text-white",
    },
    {
      label: "LinkedIn",
      title: "LinkedIn — Nirbhay Yadav",
      href: socialMediaUrl.linkedin,
      Icon: FaLinkedin,
      hoverClass: "hover:text-sky-600 dark:hover:text-sky-400",
    },
    {
      label: "Instagram",
      title: "Instagram (@nirbhay.yadav_)",
      href: socialMediaUrl.instagram,
      Icon: FaInstagram,
      hoverClass: "hover:text-pink-600 dark:hover:text-pink-400",
    },
    {
      label: "LeetCode",
      title: "LeetCode (@nirbhaycodeess)",
      href: socialMediaUrl.leetcode,
      Icon: SiLeetcode,
      hoverClass: "hover:text-amber-600 dark:hover:text-amber-400",
    },
  ];

  const baseBtn =
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] transition-colors hover:border-slate-300 dark:hover:border-slate-600";

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      aria-label="Social and contact links"
    >
      {links.map(({ label, title, href, Icon, hoverClass }) => (
        <a
          key={title}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={title}
          title={title}
          className={`${baseBtn} ${hoverClass} ${showLabels || !compact ? "px-3 text-xs font-medium" : "px-2"}`}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {showLabels && <span>{label}</span>}
        </a>
      ))}

      <a
        href={`mailto:${contactDetails.email}`}
        aria-label={`Email ${contactDetails.email}`}
        title={`Send email to ${contactDetails.email}`}
        className={`${baseBtn} hover:text-emerald-600 dark:hover:text-emerald-400 ${showLabels ? "px-3 text-xs font-medium" : "px-2"}`}
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        {showLabels && <span>Email</span>}
      </a>

      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label="Copy email address"
        title="Copy email to clipboard"
        className={`${baseBtn} hover:text-sky-600 dark:hover:text-sky-400 px-3 text-xs font-mono`}
      >
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Copy Email</span>
      </button>
    </div>
  );
}

export default SocialBar;

