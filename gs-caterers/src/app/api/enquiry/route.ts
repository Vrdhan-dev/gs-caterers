import { NextRequest, NextResponse } from "next/server";
import { site } from "@/data/site";
import { isRateLimited } from "@/lib/rate-limit";
import { saveToSheet, sendEmails } from "@/lib/mailer";
import { validateEnquiry } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return NextResponse.json({ error: "Too many enquiries. Please call us instead." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ ok: true }); // honeypot: bots fill the hidden field

  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10); // allows for time zones
  const result = validateEnquiry(body, yesterday);
  if (!result.ok) {
    const [field, error] = Object.entries(result.errors)[0];
    return NextResponse.json({ error, field }, { status: 400 });
  }

  const results = await Promise.allSettled([sendEmails(result.value), saveToSheet(result.value)]);
  results.forEach((r) => r.status === "rejected" && console.error("Enquiry delivery failed:", r.reason?.message ?? r.reason));
  if (results.some((r) => r.status === "fulfilled" && r.value === "sent")) return NextResponse.json({ ok: true });

  const nothingConfigured = results.every((r) => r.status === "fulfilled" && r.value === "skipped");
  if (nothingConfigured && process.env.NODE_ENV !== "production") {
    console.log("Enquiry (no email or sheet configured, development only):", result.value);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: `We could not send your enquiry right now. Please call ${site.phone}.` }, { status: 500 });
}
