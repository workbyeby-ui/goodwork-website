"use client";

import { useState, type FormEvent } from "react";

const INTERESTS = [
  "Direct recruitment — a job in Poland",
  "Job placement & employer matching",
  "Immigration guidance (visa / permit)",
  "Something else",
];

type Status = "idle" | "submitting" | "submitted" | "error";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  location: "",
  interest: INTERESTS[0],
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (key === "name" || key === "phone") setShowError(false);
    },
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setShowError(true);
      return;
    }
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("submitted");
      setShowError(false);
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong sending your message. Please try again, or email us directly.");
    }
  }

  function reset() {
    setForm(initialForm);
    setStatus("idle");
    setShowError(false);
    setErrorMessage("");
  }

  if (status === "submitted") {
    return (
      <div className="animate-pop px-2.5 py-10 text-center">
        <div className="mb-[18px] text-[36px] font-semibold text-ink sm:text-[44px]">
          Thank you.
        </div>
        <h2 className="mb-3 text-2xl font-semibold sm:text-[26px]">We&apos;ve got it.</h2>
        <p className="mx-auto mb-[26px] max-w-[380px] text-base leading-relaxed text-brown-1">
          Our team will review your details and reply with honest next steps, usually within one
          working day.
        </p>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-border bg-cream px-[22px] py-3 text-[15px] font-semibold text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-1.5 text-2xl font-semibold">Request your free consultation</h2>
      <p className="mb-[26px] text-sm text-brown-4">Fields marked with an asterisk are required.</p>

      <form onSubmit={handleSubmit}>
        <div className="mb-[18px] grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[13.5px] font-semibold">Full name *</span>
            <input
              {...field("name")}
              placeholder="Your name"
              className="w-full rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px]"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[13.5px] font-semibold">Phone / WhatsApp *</span>
            <input
              {...field("phone")}
              placeholder="+971 …"
              className="w-full rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px]"
            />
          </label>
        </div>

        <div className="mb-[18px] grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[13.5px] font-semibold">Email</span>
            <input
              {...field("email")}
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px]"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[13.5px] font-semibold">Currently in</span>
            <input
              {...field("location")}
              placeholder="e.g. Dubai, UAE"
              className="w-full rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px]"
            />
          </label>
        </div>

        <label className="mb-[18px] block">
          <span className="mb-2 block text-[13.5px] font-semibold">I&apos;m interested in *</span>
          <select
            {...field("interest")}
            className="w-full cursor-pointer rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px]"
          >
            {INTERESTS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>

        <label className="mb-2.5 block">
          <span className="mb-2 block text-[13.5px] font-semibold">
            Tell us about your skills &amp; goals
          </span>
          <textarea
            {...field("message")}
            placeholder="Your trade or experience, and what you're hoping for…"
            rows={4}
            className="w-full resize-y rounded-[10px] border-[1.5px] border-border bg-cream-light px-[15px] py-[13px] text-[15px] leading-relaxed"
          />
        </label>

        {showError && (
          <p className="mb-3.5 text-sm font-semibold text-red">
            Please add your name and a phone or WhatsApp number.
          </p>
        )}
        {status === "error" && (
          <p className="mb-3.5 text-sm font-semibold text-red">{errorMessage}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full cursor-pointer rounded-[10px] bg-ink px-4 py-4 text-base font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Book my free consultation"}
        </button>
        <p className="mt-3.5 text-center text-[13px] text-brown-4">
          No obligation. We reply with honest next steps.
        </p>
      </form>
    </div>
  );
}
