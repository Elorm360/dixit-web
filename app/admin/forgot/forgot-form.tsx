"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestReset } from "./actions";

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestReset, null);

  if (state?.sent) {
    return (
      <div className="space-y-4" role="status">
        <p className="font-display text-2xl">Check your email</p>
        <p className="text-sm leading-6 text-kd-gray">If that address belongs to a DIXIT team account, a link to set a new password is on its way. Open it on this device. It may take a minute — check spam too.</p>
        <Link href="/admin/login" className="inline-block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark hover:text-kd-black">← Back to sign in</Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <p className="text-sm leading-6 text-kd-gray">Enter your work email and we’ll send you a link to set a new password.</p>
      <label className="block">
        <span className="kd-label">Email</span>
        <input className="kd-input" type="email" name="email" autoComplete="email" required />
      </label>
      {state?.error && <p className="text-sm text-red-700" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center bg-kd-black px-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-kd-white transition-colors hover:bg-kd-charcoal disabled:opacity-60">
        {pending ? "Sending…" : "Send reset link"}
      </button>
      <Link href="/admin/login" className="block text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gray hover:text-kd-black">← Back to sign in</Link>
    </form>
  );
}
