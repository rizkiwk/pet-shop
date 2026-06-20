import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";
import { validateContact, type ContactInput } from "@/lib/validateContact";

/**
 * ============================================================================
 *  CONTACT FORM API (Node.js / Next.js Route Handler)
 * ============================================================================
 *  Receives the contact form submission, validates it server-side, and emails
 *  it to the store.
 *
 *  - If SMTP credentials are set in the environment (see .env.example), the
 *    message is delivered by email via Nodemailer.
 *  - If no SMTP is configured, the message is logged to the server console so
 *    the project still runs with zero setup.
 */

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: ContactInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Server-side validation using the SAME rules as the client form.
  const { valid, errors, data } = validateContact(body);
  if (!valid) {
    return NextResponse.json({ error: Object.values(errors).join(" ") }, { status: 400 });
  }

  try {
    await deliverMessage(data);
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Message received. Thank you!" });
}

type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/**
 * Build a Nodemailer transport from environment variables.
 * Returns null when SMTP isn't configured, so the caller can fall back to logging.
 */
function getTransport() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;

  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465 (SSL), false for 587 (STARTTLS)
    auth: user ? { user, pass } : undefined,
  });
}

/**
 * Deliver a contact message. Sends a real email when SMTP is configured,
 * otherwise logs it to the server console.
 */
async function deliverMessage(data: ContactMessage) {
  const transport = getTransport();

  if (!transport) {
    console.log("📨 New contact message (no SMTP configured — logging only):", {
      name: data.name,
      email: data.email,
      subject: data.subject || "(no subject)",
      message: data.message,
    });
    return;
  }

  const to = process.env.CONTACT_TO || siteConfig.contact.email;
  const from =
    process.env.CONTACT_FROM || `"${siteConfig.name}" <no-reply@pawsomepets.com>`;
  const subjectLine = data.subject
    ? `[Contact] ${data.subject} — from ${data.name}`
    : `[Contact] New message from ${data.name}`;

  await transport.sendMail({
    from,
    to,
    replyTo: `"${data.name}" <${data.email}>`, // hitting "reply" answers the customer
    subject: subjectLine,
    text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${
      data.subject || "(none)"
    }\n\n${data.message}`,
    html: `
      <h2>New contact message</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject || "(none)")}</p>
      <hr/>
      <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
    `,
  });
}

/** Minimal HTML-escaping so user input can't inject markup into the email. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
