import React, { useState } from "react";
import SocialBar from "../Components/SocialBar";
import { contactDetails, inquiryPresets } from "../Details";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaewgerb";

function Contact({ onOpenInquiry, onNotify }) {
  const { email, phone } = contactDetails;
  const [form, setForm] = useState({ name: "", email: "", message: "", honey: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify?.(`${label} copied`);
    } catch {
      onNotify?.(value);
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
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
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
    <section id="contact" className="max-width section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Contact
          </p>
          <h2 className="mt-2 font-primary text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
            Let&apos;s build something solid.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A1A7B3]">
            Available for paid full-stack, 3D web, and AI/ML internships (including remote US/EU
            teams) as well as scoped freelance builds.
          </p>

          <div className="mt-6">
            <SocialBar showLabels onNotify={onNotify} />
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] px-4 py-2.5">
              <a
                href={`mailto:${email}`}
                className="truncate font-mono text-xs text-slate-800 dark:text-[#E5E7EB] hover:underline"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={() => copyText(email, "Email")}
                className="shrink-0 min-h-11 rounded border border-slate-200 dark:border-[#222630] px-3 font-mono text-[11px] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
              >
                Copy
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] px-4 py-2.5">
              <a
                href={`tel:${phone}`}
                className="font-mono text-xs text-slate-800 dark:text-[#E5E7EB] hover:underline"
              >
                {phone}
              </a>
              <button
                type="button"
                onClick={() => copyText(phone, "Phone")}
                className="shrink-0 min-h-11 rounded border border-slate-200 dark:border-[#222630] px-3 font-mono text-[11px] text-slate-600 dark:text-[#A1A7B3] hover:text-slate-900 dark:hover:text-[#F3F4F6]"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {inquiryPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onOpenInquiry?.(preset.id)}
                className="min-h-[38px] rounded-md border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] px-3 text-xs font-medium text-slate-700 dark:text-[#D1D5DB] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
              >
                {preset.label} preset →
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#222630] bg-white dark:bg-[#111318] p-6 sm:p-7 space-y-4"
        >
          <input
            type="text"
            name="honey"
            value={form.honey}
            onChange={handleChange}
            className="hidden"
            autoComplete="off"
            tabIndex={-1}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="mt-1.5 h-11 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#0D0F14] px-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@company.com"
                className="mt-1.5 h-11 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#0D0F14] px-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-slate-700 dark:text-[#D1D5DB]">Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              required
              placeholder="Role details, project scope, or timeline..."
              className="mt-1.5 w-full rounded-md border border-slate-300 dark:border-[#2C3240] bg-white dark:bg-[#0D0F14] p-3 text-sm text-slate-900 dark:text-[#F3F4F6] focus:border-sky-500 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-slate-900 dark:bg-[#F3F4F6] px-6 text-sm font-medium text-white dark:text-[#0A0B0D] hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            {status === "success" && (
              <span className="text-xs text-emerald-600 dark:text-emerald-400">
                Message sent — thank you!
              </span>
            )}
            {status === "error" && (
              <span className="text-xs text-rose-600 dark:text-rose-400">
                Error: {error}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
