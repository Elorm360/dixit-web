import { AuthShell } from "../auth-shell";
import { ForgotForm } from "./forgot-form";

export const metadata = { title: "Reset password", robots: { index: false } };

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ expired?: string }> }) {
  const { expired } = await searchParams;
  return (
    <AuthShell>
      {expired && (
        <p className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
          That reset link has expired or was opened on a different device. Request a new one below.
        </p>
      )}
      <ForgotForm />
    </AuthShell>
  );
}
