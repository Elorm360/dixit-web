import { NextResponse } from "next/server";
import { normalizeReferralCode } from "@/lib/referral";
import { isReferralCodeActive } from "@/lib/referral-server";

/** { code } when the code is active, { code: null } otherwise. The website checks before remembering a code. */
export async function GET(request: Request) {
  const code = normalizeReferralCode(new URL(request.url).searchParams.get("code"));
  const active = code ? await isReferralCodeActive(code).catch(() => false) : false;
  return NextResponse.json({ code: active ? code : null }, { headers: { "Cache-Control": "no-store" } });
}
