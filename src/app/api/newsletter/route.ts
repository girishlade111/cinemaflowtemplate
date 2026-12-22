import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = newsletterSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
      },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true, mode: "development", message: "Filtered." });
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "development",
      message:
        "Validated in local development mode. No mailing list provider is connected, so your email was not stored or emailed.",
    },
    { status: 200 }
  );
}
