import { NextRequest, NextResponse } from "next/server";
import { careerApplicationSchema } from "@/lib/schemas";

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

  const parsed = careerApplicationSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted application fields.",
        errors: parsed.error.flatten().fieldErrors,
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
        "Demo application validated locally. No external recruiting destination is configured, so nothing was transmitted.",
    },
    { status: 200 }
  );
}
