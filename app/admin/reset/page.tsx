import { redirect } from "next/navigation";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import { AuthShell } from "../auth-shell";
import { ResetForm } from "./reset-form";

export const metadata = { title: "Set a new password", robots: { index: false } };

/** Reached from the reset email (via /admin/reset/callback), which signs the person in first. */
export default async function ResetPage() {
  if (!supabaseConfigured()) redirect("/admin/login");
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/forgot?expired=1");

  return (
    <AuthShell>
      <ResetForm email={(data.claims.email as string | undefined) ?? ""} />
    </AuthShell>
  );
}
