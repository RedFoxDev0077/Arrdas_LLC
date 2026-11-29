import { NextResponse } from "next/server";
import { site } from "@/lib/site";

// Sends contact-form submissions by email through Resend (https://resend.com).
// Set RESEND_API_KEY (and optionally CONTACT_FROM / CONTACT_TO) in your hosting environment.
export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (data.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const name = (data.name || "").trim().slice(0, 100);
  const email = (data.email || "").trim().slice(0, 150);
  const message = (data.message || "").trim().slice(0, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${data.phone || "-"}`,
    `Company: ${data.company || "-"}`,
    `Service: ${data.service || "-"}`,
    `Budget: ${data.budget || "-"}`,
    "",
    message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY not set; submission logged only:\n" + body);
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || `Arrdas Website <no-reply@arrdasgroup.com>`,
      to: [process.env.CONTACT_TO || site.email],
      reply_to: email,
      subject: `New inquiry from ${name}`,
      text: body,
    }),
  });

  if (!res.ok) {
    console.error("[contact] send failed", res.status, await res.text());
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
