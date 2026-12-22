import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/schemas";

const rateWindow = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (rateWindow.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= 10) return true;
  recent.push(now);
  rateWindow.set(key, recent);
  return false;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many test submissions. Wait a moment and retry." },
      { status: 429 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({
      ok: true,
      mode: "development",
      message: "Submission ignored (honeypot triggered).",
    });
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "development",
      referenceId: `DEV-${Date.now().toString(36).toUpperCase()}`,
      message:
        "Validated in local development mode. External email delivery is not configured, so no email was sent.",
    },
    { status: 200 }
  );
}
