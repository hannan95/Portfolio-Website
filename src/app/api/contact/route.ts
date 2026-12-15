import { Resend } from "resend";
import { contactSchema, getFieldErrors } from "@/lib/contact-schema";

const DEFAULT_TO_EMAIL = "its.hannan.abdullah@gmail.com";
const DEFAULT_FROM_EMAIL = "Hannan Portfolio <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function errorResponse(
  message: string,
  status: number,
  fieldErrors?: Record<string, string>,
) {
  return Response.json(
    { ok: false, message, ...(fieldErrors ? { fieldErrors } : {}) },
    { status },
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return errorResponse("Invalid request. Please try again.", 400);
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return errorResponse(
      "Please check the highlighted fields and try again.",
      400,
      getFieldErrors(parsed.error),
    );
  }

  const { name, email, projectType, message, website } = parsed.data;

  // Honeypot was filled: pretend everything worked and send nothing.
  if (website && website.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Contact form is not configured: RESEND_API_KEY is missing.");
    return errorResponse("The contact form is not connected yet.", 503);
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const safeName = name.replace(/[\r\n]+/g, " ");
  const subject = `New project enquiry: ${projectType} from ${safeName}`;

  const text = [
    "New project enquiry from your portfolio",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${projectType}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #101210; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 22px;">New project enquiry</h2>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 6px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 18px;"><strong>Project type:</strong> ${escapeHtml(projectType)}</p>
      <div style="border-top: 1px solid #e5e0d5; padding-top: 16px;">
        <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Resend could not send the contact email:", error);
      return errorResponse("I could not send your message right now.", 502);
    }
  } catch (error) {
    console.error("Contact form failed while sending email:", error);
    return errorResponse(
      "Something went wrong while sending your message.",
      500,
    );
  }

  return Response.json({ ok: true });
}
