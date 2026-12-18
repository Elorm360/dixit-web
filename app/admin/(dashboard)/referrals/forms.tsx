"use client";

import { useActionState, useEffect, useRef } from "react";
import { adminButtonOutline, adminButtonPrimary } from "@/components/admin/ui";
import { DEFAULT_PAYOUT_GHS } from "@/lib/referral";
import { createReferralCode, recordReferralOrder, setEnquiryReferral, type ReferralFormState } from "./actions";

function Message({ state }: { state: ReferralFormState }) {
  if (state?.error) return <p className="text-sm text-red-700" role="alert">{state.error}</p>;
  if (state?.ok) return <p className="text-sm text-emerald-800" role="status">{state.ok}</p>;
  return null;
}

function useResetOnSuccess(state: ReferralFormState) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) form.current?.reset();
  }, [state]);
  return form;
}

export function AddCodeForm() {
  const [state, action, pending] = useActionState(createReferralCode, null);
  const form = useResetOnSuccess(state);
  return (
    <form ref={form} action={action} className="space-y-4">
      <label className="block">
        <span className="kd-label">Influencer’s name</span>
        <input name="influencer_name" required maxLength={120} className="kd-input" placeholder="Ama Mensah" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="kd-label">Code</span>
          <input name="code" required maxLength={20} className="kd-input uppercase" placeholder="AMA" autoComplete="off" spellCheck={false} />
        </label>
        <label className="block">
          <span className="kd-label">Pays per paid order (GH₵)</span>
          <input name="payout_ghs" required inputMode="decimal" defaultValue={DEFAULT_PAYOUT_GHS} className="kd-input" />
        </label>
      </div>
      <label className="block">
        <span className="kd-label">Contact (optional)</span>
        <input name="contact" maxLength={200} className="kd-input" placeholder="Phone, Instagram or MoMo number" />
      </label>
      <button type="submit" disabled={pending} className={adminButtonPrimary}>{pending ? "Saving…" : "Add code"}</button>
      <Message state={state} />
    </form>
  );
}

type CodeOption = { id: string; code: string; influencer_name: string };

/** Records a paid order for a referred client. On an enquiry the code and client are filled in. */
export function RecordOrderForm({ codes, codeId, enquiryId, clientName, today }: { codes: CodeOption[]; codeId?: string; enquiryId?: string; clientName?: string; today: string }) {
  const [state, action, pending] = useActionState(recordReferralOrder, null);
  const form = useResetOnSuccess(state);
  return (
    <form ref={form} action={action} className="space-y-4">
      {enquiryId && <input type="hidden" name="enquiry_id" value={enquiryId} />}
      {codeId ? (
        <input type="hidden" name="code_id" value={codeId} />
      ) : (
        <label className="block">
          <span className="kd-label">Influencer code</span>
          <select name="code_id" required defaultValue="" className="kd-input">
            <option value="" disabled>Choose…</option>
            {codes.map((c) => <option key={c.id} value={c.id}>{c.code} · {c.influencer_name}</option>)}
          </select>
        </label>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="kd-label">Client</span>
          <input name="client_name" required maxLength={120} defaultValue={clientName} className="kd-input" />
        </label>
        <label className="block">
          <span className="kd-label">Date paid</span>
          <input name="ordered_on" type="date" required defaultValue={today} max={today} className="kd-input" />
        </label>
      </div>
      <label className="block">
        <span className="kd-label">What they bought (optional)</span>
        <input name="order_note" maxLength={300} className="kd-input" placeholder="e.g. Scars on Black kaftan" />
      </label>
      <button type="submit" disabled={pending} className={adminButtonPrimary}>{pending ? "Saving…" : "Record paid order"}</button>
      <Message state={state} />
    </form>
  );
}

/** Link or unlink an enquiry to a code, e.g. when the client gave the code on WhatsApp. */
export function EnquiryReferralForm({ enquiryId, current }: { enquiryId: string; current: string }) {
  const [state, action, pending] = useActionState(setEnquiryReferral.bind(null, enquiryId), null);
  return (
    <form action={action} className="space-y-3">
      <div className="flex gap-2">
        <input name="referral_code" defaultValue={current} maxLength={20} className="kd-input uppercase" placeholder="Code" autoComplete="off" spellCheck={false} aria-label="Referral code" />
        <button type="submit" disabled={pending} className={adminButtonOutline}>{pending ? "Saving…" : current ? "Change" : "Link"}</button>
      </div>
      <Message state={state} />
    </form>
  );
}
