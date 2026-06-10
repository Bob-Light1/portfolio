import { NextResponse } from "next/server";
import { z } from "zod";
import { profile } from "@/content/profile";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  subject: z.string().min(2).max(160),
  message: z.string().min(10).max(5000),
  // Honeypot: must stay empty (bots fill it).
  company: z.string().optional(),
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed" }, { status: 422 });
  }

  const { name, email, subject, message, company } = parsed.data;

  // Spam trap — pretend success so bots don't retry.
  if (company && company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const text = `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
  const html = `
    <h2>New message from your portfolio</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  // 1) Resend (set RESEND_API_KEY + CONTACT_FROM_EMAIL on a verified domain).
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL ?? profile.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend send failed:", err);
      return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
    }
  }

  // 2) Formspree (set FORMSPREE_ENDPOINT, e.g. https://formspree.io/f/xxxx).
  if (process.env.FORMSPREE_ENDPOINT) {
    try {
      const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message, _replyto: email }),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Formspree send failed:", err);
      return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
    }
  }

  // 3) Nothing configured → tell the client to use the mailto fallback.
  return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
