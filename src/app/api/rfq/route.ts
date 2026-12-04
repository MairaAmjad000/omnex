import { NextResponse } from "next/server";

/**
 * Reference enquiry endpoint. Replace the body with a call to the CMS inbox / email service.
 * Accepts multipart form data from every enquiry form (`formName` identifies the source).
 */
export async function POST(req: Request) {
  const data = await req.formData();
  if (data.get("website")) return NextResponse.json({ ok: true }); // honeypot

  const email = String(data.get("email") ?? "");
  const name = String(data.get("name") ?? "");
  if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required." }, { status: 422 });
  }

  const payload: Record<string, string> = {};
  data.forEach((v, k) => {
    if (typeof v === "string") payload[k] = v;
  });
  console.info("[enquiry]", JSON.stringify(payload));
  return NextResponse.json({ ok: true });
}
