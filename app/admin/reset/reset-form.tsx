"use client";

import { useActionState } from "react";
import { setNewPassword } from "./actions";

export function ResetForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(setNewPassword, null);
  return (
    <form action={action} className="space-y-6">
      <div>
        <p className="font-display text-2xl">Set a new password</p>
        {email && <p className="mt-1 text-sm text-kd-gray">for {email}</p>}
      </div>
      <label className="block">
        <span className="kd-label">New password</span>
        <input className="kd-input" type="password" name="password" autoComplete="new-password" minLength={10} required />
        <span className="mt-1 block text-xs text-kd-gray">At least 10 characters.</span>
      </label>
      <label className="block">
        <span className="kd-label">Confirm new password</span>
        <input className="kd-input" type="password" name="confirm" autoComplete="new-password" minLength={10} required />
      </label>
      {state?.error && <p className="text-sm text-red-700" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center bg-kd-black px-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-kd-white transition-colors hover:bg-kd-charcoal disabled:opacity-60">
        {pending ? "Saving…" : "Save and sign in"}
      </button>
    </form>
  );
}
