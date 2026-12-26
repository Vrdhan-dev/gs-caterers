import { eventTypes } from "@/data/site";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message: string;
};
export type EnquiryField = keyof EnquiryInput;
export type FieldErrors = Partial<Record<EnquiryField, string>>;
export type ValidationResult = { ok: true; value: EnquiryInput } | { ok: false; errors: FieldErrors };

const oneLine = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the form (in the browser) and the API route (on the server). `today` is a YYYY-MM-DD date. */
export function validateEnquiry(raw: Record<string, unknown>, today: string): ValidationResult {
  const value: EnquiryInput = {
    name: oneLine(raw.name, 80),
    phone: oneLine(raw.phone, 20),
    email: oneLine(raw.email, 120),
    eventType: oneLine(raw.eventType, 40),
    eventDate: oneLine(raw.eventDate, 10),
    guests: oneLine(raw.guests, 5),
    message: String(raw.message ?? "").trim().slice(0, 1000),
  };
  const errors: FieldErrors = {};
  const digits = value.phone.replace(/\D/g, "");

  if (value.name.length < 2) errors.name = "Enter your name.";
  if (digits.length < 10 || digits.length > 13) errors.phone = "Enter a valid phone number with 10 digits.";
  if (value.email && !EMAIL.test(value.email)) errors.email = "Enter a valid email address or leave it empty.";
  if (!(eventTypes as readonly string[]).includes(value.eventType)) errors.eventType = "Choose the type of event.";
  if (value.eventDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.eventDate)) errors.eventDate = "Enter a valid event date.";
    else if (value.eventDate < today) errors.eventDate = "Choose a date that has not passed.";
  }
  if (value.guests) {
    const n = Number(value.guests);
    if (!/^\d{1,4}$/.test(value.guests) || n < 1 || n > 5000) errors.guests = "Enter a number between 1 and 5000.";
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
