import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  interest?: string;
  message?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const location = (body.location ?? "").trim();
  const interest = (body.interest ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !phone) {
    return NextResponse.json(
      { error: "Name and phone / WhatsApp number are required." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || gmailUser;

  if (!gmailUser || !gmailAppPassword || !to) {
    console.error(
      "[api/contact] Missing GMAIL_USER / GMAIL_APP_PASSWORD / CONTACT_TO_EMAIL env vars."
    );
    return NextResponse.json(
      { error: "Email is not configured on the server yet." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailAppPassword },
  });

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone / WhatsApp", phone],
    ["Email", email || "—"],
    ["Currently in", location || "—"],
    ["Interested in", interest || "—"],
  ];

  const textBody = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message || "—",
  ].join("\n");

  const htmlBody = `
    <div style="font-family: sans-serif; font-size: 15px; color: #154724; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New consultation request — Good Work</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding: 4px 12px 4px 0; color: #686969; white-space: nowrap;">${escapeHtml(
              label
            )}</td>
            <td style="padding: 4px 0;">${escapeHtml(value)}</td>
          </tr>`
          )
          .join("")}
      </table>
      <p style="margin: 16px 0 4px; color: #686969;">Message</p>
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message || "—")}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Good Work website" <${gmailUser}>`,
      to,
      replyTo: email || undefined,
      subject: `New consultation request from ${name}`,
      text: textBody,
      html: htmlBody,
    });
  } catch (err) {
    console.error("[api/contact] Failed to send email:", err);
    return NextResponse.json(
      { error: "Could not send your message right now. Please try again shortly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
