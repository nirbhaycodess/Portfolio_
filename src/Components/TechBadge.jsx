import React from "react";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpo,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRender,
  SiSocketdotio,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  Box,
  Brain,
  Code2,
  Cpu,
  Gamepad2,
  Layers,
  ScanText,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

const TECH_ICON_MAP = [
  { match: ["react native", "expo"], Icon: SiExpo, color: "text-slate-800 dark:text-slate-200" },
  { match: ["react"], Icon: SiReact, color: "text-sky-500 dark:text-sky-400" },
  { match: ["typescript"], Icon: SiTypescript, color: "text-blue-600 dark:text-blue-400" },
  { match: ["javascript", "es6"], Icon: SiJavascript, color: "text-amber-500 dark:text-yellow-400" },
  { match: ["tailwind"], Icon: SiTailwindcss, color: "text-cyan-500 dark:text-cyan-400" },
  { match: ["three.js", "threejs"], Icon: SiThreedotjs, color: "text-slate-900 dark:text-white" },
  { match: ["html5", "html"], Icon: SiHtml5, color: "text-orange-600 dark:text-orange-400" },
  { match: ["css3", "css"], Icon: SiCss, color: "text-blue-500 dark:text-blue-400" },
  { match: ["node.js", "nodejs", "node"], Icon: SiNodedotjs, color: "text-emerald-600 dark:text-emerald-400" },
  { match: ["express"], Icon: SiExpress, color: "text-slate-800 dark:text-slate-200" },
  { match: ["mongodb", "mern"], Icon: SiMongodb, color: "text-emerald-600 dark:text-emerald-400" },
  { match: ["socket.io", "websocket"], Icon: SiSocketdotio, color: "text-slate-800 dark:text-slate-200" },
  { match: ["c++"], Icon: SiCplusplus, color: "text-blue-600 dark:text-blue-400" },
  { match: ["python"], Icon: SiPython, color: "text-sky-600 dark:text-sky-400" },
  { match: ["github"], Icon: SiGithub, color: "text-slate-900 dark:text-white" },
  { match: ["git"], Icon: SiGit, color: "text-orange-600 dark:text-orange-400" },
  { match: ["vercel"], Icon: SiVercel, color: "text-slate-900 dark:text-white" },
  { match: ["render"], Icon: SiRender, color: "text-indigo-500 dark:text-indigo-400" },
  { match: ["docker"], Icon: SiDocker, color: "text-sky-500 dark:text-sky-400" },
  { match: ["webgl", "glb", "gltf"], Icon: Box, color: "text-sky-500 dark:text-sky-400" },
  { match: ["touch", "pointer", "joystick"], Icon: Gamepad2, color: "text-emerald-600 dark:text-emerald-400" },
  { match: ["ocr"], Icon: ScanText, color: "text-cyan-600 dark:text-cyan-400" },
  { match: ["oauth", "rbac"], Icon: ShieldCheck, color: "text-emerald-600 dark:text-emerald-400" },
  { match: ["ai", "ml", "hybrid"], Icon: Brain, color: "text-sky-500 dark:text-sky-400" },
  { match: ["pipeline", "workflow", "inspection"], Icon: Workflow, color: "text-cyan-500 dark:text-cyan-400" },
  { match: ["system design", "decision", "explainable"], Icon: Layers, color: "text-slate-500 dark:text-slate-300" },
  { match: ["data structures", "dsa", "algorithms"], Icon: Cpu, color: "text-emerald-600 dark:text-emerald-400" },
  { match: ["gpu", "motion"], Icon: Sparkles, color: "text-amber-500 dark:text-amber-400" },
];

export function resolveTechIcon(name = "") {
  const normalized = name.trim().toLowerCase();
  // Exact match for single-letter "c" so it doesn't match "css", "ocr", etc.
  if (normalized === "c") {
    return { Icon: SiC, color: "text-blue-600 dark:text-blue-400" };
  }
  const found = TECH_ICON_MAP.find((entry) =>
    entry.match.some((m) => normalized.includes(m))
  );
  return found || { Icon: Code2, color: "text-slate-500 dark:text-slate-400" };
}

function TechBadge({ name, className = "" }) {
  const { Icon, color } = resolveTechIcon(name);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#14171D] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-[#D1D5DB] ${className}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${color}`} aria-hidden="true" />
      <span className="truncate">{name}</span>
    </span>
  );
}

export default TechBadge;

