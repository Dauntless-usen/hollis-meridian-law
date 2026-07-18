import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema, PRACTICE_AREA_OPTIONS } from "@/lib/validations/contact";
import { firm } from "@/lib/site-config";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "The contact form is not currently available. Please call or email us directly." },
      { status: 503 }
    );
  }

  const { name, email, phone, practiceArea, message } = parsed.data;
  const practiceAreaLabel =
    PRACTICE_AREA_OPTIONS.find((option) => option.value === practiceArea)
      ?.label ?? practiceArea;

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: `${firm.name} Website <onboarding@resend.dev>`,
      to: firm.email,
      replyTo: email,
      subject: `New consultation request from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Practice area: ${practiceAreaLabel}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Failed to send contact form email", error);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again or call us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
