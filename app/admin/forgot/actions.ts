"use server";

import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";

export type ForgotState = { sent?: boolean; error?: string } | null;

/** Emails a password-reset link. Always reports success, so it never reveals which emails have accounts. */
export async function requestReset(_prev: ForgotState, formData: FormData): Promise<ForgotState> {
  if (!supabaseConfigured()) return { error: "Sign-in isn’t set up for this site yet." };
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };

  const hdrs = await headers();
  const origin = hdrs.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/admin/reset/callback` });
  // Too many requests is the one error worth surfacing; everything else looks like success.
  if (error?.status === 429) return { error: "Too many attempts. Please wait a few minutes and try again." };
  return { sent: true };
}
