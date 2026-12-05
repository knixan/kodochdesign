import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_LIMITS } from "@/lib/contact-limits";

// Enkel kontroll: något@något.något utan blanksteg. Exakt validering av e-post går inte med regex.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GENERIC_ERROR = "Meddelandet kunde inte skickas.";

// Escapar tecken som annars tolkas som HTML i mejlet.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type ContactInput = { name: string; email: string; message: string };

// Returnerar rensade fält, eller null om något fält saknas eller är ogiltigt.
function parseContact(body: unknown): ContactInput | null {
  if (typeof body !== "object" || body === null) return null;
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return null;
  }

  // Radbrytningar tas bort ur namnet eftersom det hamnar i ämnesraden.
  const cleanName = name.replace(/[\r\n]+/g, " ").trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (cleanName.length === 0 || cleanName.length > CONTACT_LIMITS.name) return null;
  if (cleanEmail.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(cleanEmail)) return null;
  if (cleanMessage.length === 0 || cleanMessage.length > CONTACT_LIMITS.message) return null;

  return { name: cleanName, email: cleanEmail, message: cleanMessage };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 400 });
  }

  const input = parseContact(body);
  if (!input) {
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 400 });
  }

  const { name, email, message } = input;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Kod & Design" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Nytt meddelande från ${name} via kodochdesign.se`,
      text: `Namn: ${name}\nE-post: ${email}\n\nMeddelande:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px;">
          <h2 style="color: #a855f7;">Nytt kontaktformulär</h2>
          <p><strong>Namn:</strong> ${escapeHtml(name)}</p>
          <p><strong>E-post:</strong> ${escapeHtml(email)}</p>
          <p><strong>Meddelande:</strong></p>
          <p style="white-space: pre-line; background: #f5f5f5; padding: 16px; border-radius: 8px;">${escapeHtml(message)}</p>
        </div>
      `,
    });
  } catch (err) {
    // Detaljerna loggas bara på servern, aldrig till besökaren.
    console.error("Kontaktformuläret: kunde inte skicka mejl", err);
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
