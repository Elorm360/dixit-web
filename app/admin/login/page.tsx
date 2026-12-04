import Link from "next/link";
import { AuthShell } from "../auth-shell";
import { LoginForm } from "./login-form";

export const metadata = { title: "Staff sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <AuthShell>
      <LoginForm initialError={error === "not-staff" ? "This account doesn’t have dashboard access." : undefined} />
      <Link href="/admin/forgot" className="mt-6 block text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gray hover:text-kd-black">Forgot password?</Link>
    </AuthShell>
  );
}
