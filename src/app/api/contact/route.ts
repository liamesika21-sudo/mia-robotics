import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { AREA_LABEL_EN, validateContact, type AreaKey, type ContactInput } from "@/lib/contact";
import { saveLead, storageConfigured, type Lead } from "@/lib/leads";
import { getDict } from "@/content";

/**
 * Demo / datasheet request endpoint.
 * - Server-side validation (same schema as the client)
 * - Honeypot + minimum fill time
 * - Per-IP rate limit (in-memory; swap for a shared store such as Upstash/Vercel KV on multi-instance hosting)
 * - Delivers ONLY to the MIA recipients through the company's own Google Workspace (SMTP with an app password).
 *   No third-party sender and no DNS changes: mail leaves Google with the domain's existing SPF/DKIM.
 *   No email is sent to the visitor.
 * - Any delivery failure returns an error — the client never shows a false success.
 */

// nodemailer needs the Node.js runtime (not Edge).
export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  // Same-origin only.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 415 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Spam traps: filled honeypot or submitted faster than a person could.
  if (clean(body.website, 200) || Number(body.elapsed) < 2500) {
    return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });
  }

  const input: ContactInput = {
    name: clean(body.name, 120),
    organization: clean(body.organization, 160),
    email: clean(body.email, 200),
    area: clean(body.area, 40),
    phone: clean(body.phone, 40),
    message: clean(body.message, 4000),
    datasheet: body.datasheet === true,
    updates: body.updates === true,
    topic: body.topic === "investors" ? "investors" : "demo",
  };
  const fields = validateContact(input);
  if (Object.keys(fields).length) return NextResponse.json({ ok: false, error: "invalid", fields }, { status: 422 });

  const { SMTP_USER, SMTP_PASS } = process.env;
  const fromAddress = process.env.CONTACT_FROM_EMAIL || (SMTP_USER ? `MIA Robotics Website <${SMTP_USER}>` : "");
  const isInvestor = input.topic === "investors";
  // Recipients (client, 29 Nov 2026): demo and general requests to Raz, investor relations to Yaniv.
  // CONTACT_TO_EMAIL / INVESTORS_TO_EMAIL override these without a code change.
  const recipients = (isInvestor
    ? process.env.INVESTORS_TO_EMAIL || "yaniv.h@miadynamics.com"
    : process.env.CONTACT_TO_EMAIL || "raz@miadynamics.com"
  )
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("[contact] Delivery is not configured (SMTP_USER / SMTP_PASS).");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const area = isInvestor ? "Investor relations" : AREA_LABEL_EN[input.area as AreaKey];
  const lang = "en" as const;
  const locale = lang.toUpperCase();
  const now = new Date().toISOString();

  // Keep every request with its consent answer and timestamp (see lib/leads.ts).
  const lead: Lead = {
    id: crypto.randomUUID(),
    receivedAt: now,
    name: input.name,
    organization: input.organization,
    email: input.email,
    phone: input.phone || "",
    area: isInvestor ? "investors" : input.area,
    datasheet: !!input.datasheet,
    message: input.message || "",
    locale: lang,
    updatesConsent: !!input.updates,
    updatesConsentAt: input.updates ? now : null,
    noticeShown: getDict(lang).contact.form.privacy,
  };
  let stored = "Not configured";
  if (storageConfigured()) {
    try {
      await saveLead(lead);
      stored = "Yes";
    } catch (err) {
      console.error("[contact] Lead storage failed", err);
      stored = "FAILED: add this request to the list manually";
    }
  }
  const subject = isInvestor
    ? `Investor enquiry — ${input.organization}`
    : `${input.datasheet ? "Demo + datasheet request" : "Demo request"} — ${input.organization} (${area})`;
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Organization", input.organization],
    ["Email", input.email],
    ["Phone", input.phone || "—"],
    ["Area of use", area],
    ["Datasheet requested", input.datasheet ? "YES — review and send manually" : "No"],
    ["News updates consent", input.updates ? `Yes (given ${now} UTC)` : "No"],
    ["Saved to lead list", stored],
    ["Site language", locale],
    ["Message", input.message || "—"],
  ];
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#667;vertical-align:top"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: fromAddress,
      to: recipients,
      replyTo: input.email,
      subject,
      html,
      text,
    });
  } catch (err) {
    console.error("[contact] SMTP delivery failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405 });
}
