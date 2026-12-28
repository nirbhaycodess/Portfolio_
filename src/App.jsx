import React, { useCallback, useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate, useParams } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import ScrollProgress from "./Components/ScrollProgress";
import CaseStudyDrawer from "./Components/CaseStudyDrawer";
import CommandPalette from "./Components/CommandPalette";
import InquiryDrawer from "./Components/InquiryDrawer";
import DsaSystemsLog from "./Components/DsaSystemsLog";
import Home from "./Pages/Home";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import { flagshipCaseStudies } from "./Details";
import { applyDefaultSeo } from "./utils/seo";
import { usePortfolioSync } from "./hooks/usePortfolioSync";

function PortfolioShell() {
  const navigate = useNavigate();
  const { slug } = useParams();

  // Dark-first editorial default
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return true;
    } catch {
      return true;
    }
  });

  // Respect prefers-reduced-motion for WebGL canvas & animations
  const [motionEnabled, setMotionEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem("motion");
      if (stored !== null) return stored === "on";
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return true;
    }
  });

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState("internship");
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);
  const { github, leetcode } = usePortfolioSync();

  const activeStudy = slug
    ? flagshipCaseStudies.find((s) => s.slug === slug) || null
    : null;

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore
      }
    } else {
      root.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore
      }
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    if (motionEnabled) {
      root.classList.remove("reduce-motion");
      try {
        localStorage.setItem("motion", "on");
      } catch {
        // ignore
      }
    } else {
      root.classList.add("reduce-motion");
      try {
        localStorage.setItem("motion", "off");
      } catch {
        // ignore
      }
    }
  }, [motionEnabled]);

  useEffect(() => {
    if (!activeStudy) {
      applyDefaultSeo();
    }
  }, [activeStudy]);

  // Global Cmd/Ctrl+K command palette shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleMotion = useCallback(() => {
    const next = !motionEnabled;
    setMotionEnabled(next);
    showToast(next ? "3D & motion enabled" : "3D & motion paused");
  }, [motionEnabled, showToast]);

  const handleSelectCaseStudy = useCallback(
    (study) => {
      if (!study) return;
      navigate(`/projects/${study.slug}`);
    },
    [navigate]
  );

  const handleCloseCaseStudy = useCallback(() => {
    navigate("/", { replace: true });
    applyDefaultSeo();
  }, [navigate]);

  const handleOpenInquiry = useCallback((preset = "internship") => {
    setInquiryPreset(preset);
    setInquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#F8F9FA] text-[#111318] dark:bg-[#0A0B0D] dark:text-[#F3F4F6] transition-colors duration-200">
      <ScrollProgress />

      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        motionEnabled={motionEnabled}
        onToggleMotion={handleToggleMotion}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="w-full max-w-full overflow-x-hidden">
        <Home
          isDark={isDark}
          motionEnabled={motionEnabled}
          onToggleMotion={handleToggleMotion}
          onOpenInquiry={handleOpenInquiry}
          onOpenPalette={() => setPaletteOpen(true)}
          onNotify={showToast}
        />
        <Projects onSelectCaseStudy={handleSelectCaseStudy} github={github} />
        <Technologies />
        <DsaSystemsLog leetcode={leetcode} />
        <About />
        <Contact onOpenInquiry={handleOpenInquiry} onNotify={showToast} />
      </main>

      <Footer />

      {/* Interactive Case Study Drawer (synced with /projects/:slug) */}
      <CaseStudyDrawer
        project={activeStudy}
        onClose={handleCloseCaseStudy}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Lightweight Cmd/Ctrl+K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectCaseStudy={handleSelectCaseStudy}
        motionEnabled={motionEnabled}
        onToggleMotion={handleToggleMotion}
        onOpenInquiry={handleOpenInquiry}
        onNotify={showToast}
      />

      {/* Recruiter / Client Inquiry Drawer */}
      <InquiryDrawer
        open={inquiryOpen}
        initialPreset={inquiryPreset}
        onClose={() => setInquiryOpen(false)}
        onNotify={showToast}
      />

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-100 shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioShell />} />
        <Route path="/projects/:slug" element={<PortfolioShell />} />
        <Route path="*" element={<PortfolioShell />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
