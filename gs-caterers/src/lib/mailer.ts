import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { getSheetWebhook, getSmtpConfig } from "./env";
import type { EnquiryInput } from "./validation";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

function ownerMail(d: EnquiryInput) {
  const rows: [string, string][] = [
    ["Name", d.name], ["Phone", d.phone], ["Email", d.email || "not given"], ["Event", d.eventType],
    ["Date", d.eventDate || "not given"], ["Guests", d.guests || "not given"], ["Message", d.message || "(no message)"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nCall back: ${d.phone}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#5A1428;margin:0 0 12px">New enquiry from the website</h2>
<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 10px;border-bottom:1px solid #eee;color:#6B5A5F;width:110px">${k}</td><td style="padding:6px 10px;border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin-top:16px"><a href="tel:${esc(d.phone.replace(/[^\d+]/g, ""))}" style="background:#5A1428;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Call ${esc(d.name)}</a></p></div>`;
  return { text, html };
}

function customerMail(d: EnquiryInput) {
  const when = d.eventDate ? ` on ${d.eventDate}` : "";
  const text = `Hello ${d.name},\n\nThank you for contacting ${site.name}. We have received your enquiry for a ${d.eventType.toLowerCase()}${when} and will call you on ${d.phone}.\n\nYou can also reach us on ${site.phone}.\n\n${site.name}\n${site.address.line1}, ${site.address.city}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="color:#5A1428">Thank you, ${esc(d.name)}</h2>
<p>We have received your enquiry for a ${esc(d.eventType.toLowerCase())}${esc(when)}. We will call you on ${esc(d.phone)} to discuss the menu.</p>
<p>You can also reach us on <a href="${site.phoneHref}">${esc(site.phone)}</a>.</p><p style="color:#6B5A5F">${esc(site.name)}<br>${esc(site.address.line1)}, ${esc(site.address.city)}</p></div>`;
  return { text, html };
}

export type DeliveryResult = "sent" | "skipped";

export async function sendEmails(d: EnquiryInput): Promise<DeliveryResult> {
  const cfg = getSmtpConfig();
  if (!cfg) return "skipped";
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    auth: { user: cfg.user, pass: cfg.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const o = ownerMail(d);
  await transport.sendMail({
    from: cfg.from, to: cfg.to, replyTo: d.email || undefined,
    subject: `New enquiry: ${d.eventType} from ${d.name}`, text: o.text, html: o.html,
  });
  // The confirmation to the customer must never block the enquiry itself.
  if (d.email && cfg.autoReply) {
    const c = customerMail(d);
    transport
      .sendMail({ from: cfg.from, to: d.email, replyTo: cfg.to, subject: `We received your enquiry | ${site.name}`, text: c.text, html: c.html })
      .catch((e: Error) => console.error("Confirmation email failed:", e.message));
  }
  return "sent";
}

export async function saveToSheet(d: EnquiryInput): Promise<DeliveryResult> {
  const url = getSheetWebhook();
  if (!url) return "skipped";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...d, receivedAt: new Date().toISOString() }),
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Sheet webhook returned ${res.status}`);
  return "sent";
}
