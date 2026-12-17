"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { WHATSAPP_CONFIG } from "@/constants/site";

const SERVICE_OPTIONS = [
  "Next.js / Web Development",
  "Mobile App Development",
  "Figma UI/UX Design",
  "AI & Workflow Automation",
  "E-commerce Development",
  "QA Engineering",
];

const BUDGET_OPTIONS = [
  "Under $2k",
  "$2k – $5k",
  "$5k – $15k",
  "$15k+",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Next.js / Web Development",
  ]);
  const [budget, setBudget] = useState("$2k – $5k");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      `Hi Codex Universe! New project inquiry:`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Services: ${selectedServices.join(", ") || "General Inquiry"}`,
      `Budget: ${budget}`,
      `Project Brief: ${details}`,
    ].join("\n");

    const cleanPhone = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "");
    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(summary)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-brand-blue/40 bg-brand-blue/10 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-brand-blue" />
        <h3 className="mt-4 text-2xl font-bold text-white">
          Inquiry Ready on WhatsApp!
        </h3>
        <p className="mt-2 max-w-md text-[15px] text-white/75">
          We&apos;ve opened WhatsApp with your project brief pre-filled so our
          team can reply within minutes.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-white/10 bg-[#151513] p-6 sm:p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-white/80"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ali Raza"
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-white/80"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Services */}
      <div>
        <p className="text-sm font-medium text-white/80">
          What are we building?
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {SERVICE_OPTIONS.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer sm:text-sm ${
                  active
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget */}
      <div>
        <p className="text-sm font-medium text-white/80">Estimated Budget</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {BUDGET_OPTIONS.map((item) => {
            const active = budget === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setBudget(item)}
                className={`rounded-xl border py-2.5 text-xs font-medium transition-all cursor-pointer sm:text-sm ${
                  active
                    ? "border-brand-blue bg-brand-blue/20 text-white"
                    : "border-white/15 bg-white/[0.03] text-white/70 hover:border-white/35 hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brief */}
      <div>
        <label
          htmlFor="contact-brief"
          className="block text-sm font-medium text-white/80"
        >
          Project Details *
        </label>
        <textarea
          id="contact-brief"
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us about your idea, timeline, or goals..."
          className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-brand-blue focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(22,119,255,0.4)] transition-all hover:bg-brand-blue/90 active:scale-[0.99] cursor-pointer sm:w-auto sm:px-8"
      >
        <span>Send Project Inquiry via WhatsApp</span>
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
