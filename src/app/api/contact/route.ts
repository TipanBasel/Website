import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Contact form endpoint.
 * Ready for backend integration — plug in your email provider, CRM or
 * database where indicated below (e.g. Resend, Formspree, Supabase).
 */
export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Silently accept bot submissions caught by the honeypot
  if (body.company) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: send the inquiry somewhere, for example:
  // await resend.emails.send({ from, to: site.email, subject: `New inquiry from ${body.name}`, text: ... })
  console.info("[contact] New inquiry", { name: body.name, service: body.service, budget: body.budget });

  return NextResponse.json({ ok: true });
}
