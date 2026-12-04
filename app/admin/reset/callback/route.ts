import { NextResponse, type NextRequest } from "next/server";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";

/** The link in the password-reset email lands here: swap its one-time code for a session, then ask for a new password. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (!code || !supabaseConfigured()) return NextResponse.redirect(new URL("/admin/forgot?expired=1", request.url));

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  // Usually an old link, or one opened on a different device from where it was requested.
  if (error) return NextResponse.redirect(new URL("/admin/forgot?expired=1", request.url));
  return NextResponse.redirect(new URL("/admin/reset", request.url));
}
