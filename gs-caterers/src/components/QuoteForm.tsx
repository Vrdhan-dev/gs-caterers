"use client";

import { useState, type FormEvent } from "react";
import { eventTypes, site, whatsappLink, type EventType } from "@/data/site";
import { validateEnquiry, type EnquiryField, type FieldErrors } from "@/lib/validation";

type Status = "idle" | "sending" | "sent" | "error";

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function QuoteForm({ defaultEvent = "" }: { defaultEvent?: EventType | "" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState({ name: "", phone: "", email: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const checked = validateEnquiry(data, localToday());
    if (!checked.ok) {
      setErrors(checked.errors);
      const first = Object.keys(checked.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json: { error?: string; field?: EnquiryField } = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.field) setErrors({ [json.field]: json.error });
        setStatus("error");
        setMessage(json.error || `We could not send your enquiry. Please call ${site.phone}.`);
        return;
      }
      setSent({ name: data.name, phone: data.phone, email: data.email });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`We could not send your enquiry. Check your connection or call ${site.phone}.`);
    }
  }

  if (status === "sent") {
    return (
      <div id="quote" role="status" className="rounded-md border-t-4 border-marigold bg-white p-6 text-ink">
        <svg className="pop-in h-14 w-14 text-beet" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <circle cx="26" cy="26" r="24" stroke="currentColor" strokeWidth="2.5" />
          <path className="tick" d="M15 27l8 8 14-16" stroke="#F4A300" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 className="mt-3 text-2xl text-beet">Enquiry received</h2>
        <p className="mt-3 text-lg">Thank you, {sent.name}. We will call you on {sent.phone} to discuss your event.</p>
        {sent.email && <p className="mt-2 text-mute">We have also sent a confirmation to {sent.email}.</p>}
        <p className="mt-3 text-mute">Need an answer sooner? Message us on WhatsApp.</p>
        <a href={whatsappLink("Hello, I just sent an enquiry on your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-beet mt-4">
          Message on WhatsApp
        </a>
      </div>
    );
  }

  const err = (n: EnquiryField) => errors[n] && <span id={`${n}-err`} className="mt-1 block text-sm text-red-700">{errors[n]}</span>;
  const aria = (n: EnquiryField) => ({ "aria-invalid": errors[n] ? true : undefined, "aria-describedby": errors[n] ? `${n}-err` : undefined });

  return (
    <form id="quote" onSubmit={onSubmit} className="rounded-md border-t-4 border-marigold bg-white p-6 text-ink" noValidate>
      <h2 className="text-2xl text-beet">Get a quote</h2>
      <p className="mt-1 text-mute">Fill in the details and we will call you back.</p>

      <div className="hidden" aria-hidden="true">
        <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="mt-4 block text-sm font-medium">Your name
        <input className="field" name="name" type="text" maxLength={80} autoComplete="name" {...aria("name")} />{err("name")}
      </label>
      <label className="mt-3 block text-sm font-medium">Phone number
        <input className="field" name="phone" type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="10-digit mobile number" {...aria("phone")} />{err("phone")}
      </label>
      <label className="mt-3 block text-sm font-medium">Email (optional)
        <input className="field" name="email" type="email" maxLength={120} autoComplete="email" placeholder="We will send you a confirmation" {...aria("email")} />{err("email")}
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium">Type of event
          <select className="field" name="eventType" defaultValue={defaultEvent} {...aria("eventType")}>
            <option value="" disabled>Choose one</option>
            {eventTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err("eventType")}
        </label>
        <label className="block text-sm font-medium">Event date
          <input className="field" name="eventDate" type="date" min={localToday()} suppressHydrationWarning {...aria("eventDate")} />{err("eventDate")}
        </label>
      </div>
      <label className="mt-3 block text-sm font-medium">Number of guests
        <input className="field" name="guests" type="number" min="1" max="5000" inputMode="numeric" placeholder="For example 150" {...aria("guests")} />{err("guests")}
      </label>
      <label className="mt-3 block text-sm font-medium">Anything else we should know
        <textarea className="field" name="message" rows={3} maxLength={1000} />
      </label>

      {status === "error" && <p role="alert" className="mt-3 rounded-md bg-rose-tint p-3 text-sm text-beet-deep">{message}</p>}

      <button type="submit" disabled={status === "sending"} className="btn btn-beet mt-5 w-full disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="mt-3 text-xs text-mute">
        We use these details only to reply to your enquiry. See our <a href="/privacy" className="underline">privacy policy</a>.
      </p>
    </form>
  );
}
