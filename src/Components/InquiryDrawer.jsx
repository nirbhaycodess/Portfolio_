import React, { useEffect, useState } from "react";
import { contactDetails, inquiryPresets } from "../Details";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaewgerb";

function InquiryDrawer({ open, initialPreset = "internship", onClose, onNotify }) {
  const [presetId, setPresetId] = useState(initialPreset);
  const [form, setForm] = useState({ name: "", email: "", message: "", honey: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      const next = inquiryPresets.find((p) => p.id === initialPreset) || inquiryPresets[0];
      setPresetId(next.id);
      setForm((s) => ({ ...s, message: s.message || next.template }));
      setStatus("idle");
      setError("");
    }
  }, [open, initialPreset]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activePreset = inquiryPresets.find((p) => p.id === presetId) || inquiryPresets[0];

  const selectPreset = (preset) => {
    setPresetId(preset.id);
    setForm((s) => ({ ...s, message: preset.template }));
  };

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`${label} copied`);
    } catch {
      onNotify(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.honey) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activePreset.label,
          _subject: activePreset.subject,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "", honey: "" });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong");
        setStatus("error");
      }
    } catch (err) {
      setError(err.message || "Network error");
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
    >
      <button
        type="button"
        aria-label="Close inquiry drawer"
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-default"
      />

      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-200 dark:border-[#222630] bg-white dark:bg-[#0A0B0D] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#222630] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Fast Response
            </p>
            <h2
              id="inquiry-drawer-title"
              className="font-primary text-lg font-bold text-slate-900 dark:text-[#F3F4F6]"
            >
              Start an Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-[#222630] text-slate-600 dark:text-[#A1A7B3] hover:bg-slate-100 dark:hover:bg-[#14171D]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Instant copy contact details */}
          <div className="rounded-xl border border-slate-200 dark:border-[#222630] bg-slate-50 dark:bg-[#111318] p-4 space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
              Direct Contact
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <a
                href={`mailto:${contactDetails.email}`}
                className="truncate font-mono text-xs text-slate-800 dark:text-[#E5E7EB] hover:underline"
              >
                {contactDetails.email}
              </a>
              <button
                type="button"
                onClick={() => copyText(contactDetails.email, "Email")}
                className="shrink-0 rounded border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#14171D] px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
              >
                Copy
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <a
                href={`tel:${contactDetails.phone}`}
                className="font-mono text-xs text-slate-800 dark:text-[#E5E7EB] hover:underline"
              >
                {contactDetails.phone}
              </a>
              <button
                type="button"
                onClick={() => copyText(contactDetails.phone, "Phone")}
                className="shrink-0 rounded border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#14171D] px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
              >
                Copy
              </button>
            </div>
          </div>

          {/* Project-type presets */}
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#6B7280]">
              Project Type Preset
            </div>
            <div className="flex flex-wrap gap-2">
              {inquiryPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectPreset(preset)}
                  className={`min-h-[38px] rounded-md px-3 text-xs font-medium transition-colors ${
                    presetId === preset.id
                      ? "bg-slate-900 text-white dark:bg-[#F3F4F6] dark:text-[#0A0B0D]"
                      : "border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="honey"
              value={form.honey}
              onChange={(e) => setForm((s) => ({ ...s, honey: e.target.value }))}
              className="hidden"
              autoComplete="off"
              tabIndex={-1}
            />

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">Name</span>
              <input
                required
                name="name"
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                placeholder="Recruiter or client name"
                className="mt-1.5 h-11 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#111318] px-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">Email</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                placeholder="you@company.com"
                className="mt-1.5 h-11 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#111318] px-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">
                Message
              </span>
              <textarea
                required
                rows={5}
                name="message"
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                className="mt-1.5 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#111318] p-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full min-h-[44px] rounded-md bg-slate-900 dark:bg-[#F3F4F6] text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {status === "sending" ? "Sending..." : `Send ${activePreset.label} Inquiry`}
            </button>

            {status === "success" && (
              <p className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                Inquiry sent — thank you! I will reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                Error: {error}
              </p>
            )}
          </form>
        </div>
      </aside>
    </div>
  );
}

export default InquiryDrawer;

