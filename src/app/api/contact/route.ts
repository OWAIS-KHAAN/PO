import { NextRequest, NextResponse } from "next/server";
import { appendContactSubmission } from "@/lib/google-sheets";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { contactSchema, sanitizePlainText } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const limit = checkContactRateLimit(address);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Please wait before sending another message." }, {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter) },
    });
  }

  let incoming: unknown;
  try {
    incoming = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send a valid form submission." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(incoming);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check your name, email, subject, and message, then try again." }, { status: 400 });
  }

  const payload = parsed.data;
  if (payload.website) return NextResponse.json({ error: "Invalid submission." }, { status: 400 });

  const cleaned = {
    fullName: sanitizePlainText(payload.fullName),
    email: sanitizePlainText(payload.email),
    subject: sanitizePlainText(payload.subject),
    company: sanitizePlainText(payload.company || ""),
    message: sanitizePlainText(payload.message),
  };
  const cleanedValidation = contactSchema.safeParse({ ...cleaned, website: "" });
  if (!cleanedValidation.success) {
    return NextResponse.json({ error: "Some fields are empty after sanitization. Please revise and try again." }, { status: 400 });
  }

  try {
    await appendContactSubmission({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      ...cleaned,
      status: "New",
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact submission could not be saved to Google Sheets.", error);
    return NextResponse.json({ error: "The message could not be saved right now." }, { status: 503 });
  }
}
