"use server";

import { revalidatePath } from "next/cache";
import { requireStaff, requireSuperAdmin } from "@/lib/admin";
import { normalizeReferralCode } from "@/lib/referral";

export type ReferralFormState = { error?: string; ok?: string } | null;

const UUID = /^[0-9a-f-]{36}$/i;

function money(value: FormDataEntryValue | null) {
  const n = Number(String(value ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n >= 0 && n <= 1_000_000 ? Math.round(n * 100) / 100 : null;
}

function refresh() {
  revalidatePath("/admin/referrals");
  revalidatePath("/admin/enquiries", "layout");
}

/** Super admin: add an influencer and their code. */
export async function createReferralCode(_prev: ReferralFormState, formData: FormData): Promise<ReferralFormState> {
  const { supabase } = await requireSuperAdmin();
  const code = normalizeReferralCode(formData.get("code"));
  const influencer = String(formData.get("influencer_name") ?? "").trim().slice(0, 120);
  const contact = String(formData.get("contact") ?? "").trim().slice(0, 200);
  const payout = money(formData.get("payout_ghs"));
  if (!influencer) return { error: "Enter the influencer’s name." };
  if (!code) return { error: "Codes are 3 to 20 letters or numbers, no spaces (for example AMA or KOJO10)." };
  if (payout === null) return { error: "Enter the payout per paid order in cedis." };

  const { error } = await supabase.from("referral_codes").insert({ code, influencer_name: influencer, contact: contact || null, payout_ghs: payout });
  if (error) return { error: error.code === "23505" ? `The code ${code} is already taken. Pick another.` : "Could not save the code. Please try again." };
  refresh();
  return { ok: `${code} is ready. Share the link dixitgh.com/?code=${code} with ${influencer}.` };
}

/** Super admin: switch a code on or off. Old earnings stay. */
export async function setReferralCodeActive(id: string, active: boolean) {
  const { supabase } = await requireSuperAdmin();
  if (!UUID.test(id)) return;
  await supabase.from("referral_codes").update({ active }).eq("id", id);
  refresh();
}

/** Staff: record that a referred client paid for an order. Earns the code's payout. */
export async function recordReferralOrder(_prev: ReferralFormState, formData: FormData): Promise<ReferralFormState> {
  const { supabase } = await requireStaff();
  const codeId = String(formData.get("code_id") ?? "");
  const enquiryId = String(formData.get("enquiry_id") ?? "");
  const clientName = String(formData.get("client_name") ?? "").trim().slice(0, 120);
  const note = String(formData.get("order_note") ?? "").trim().slice(0, 300);
  const orderedOn = String(formData.get("ordered_on") ?? "");
  if (!UUID.test(codeId)) return { error: "Choose the influencer’s code." };
  if (!clientName) return { error: "Enter the client’s name." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(orderedOn)) return { error: "Enter the date the client paid." };

  const { data: code } = await supabase.from("referral_codes").select("payout_ghs").eq("id", codeId).maybeSingle();
  if (!code) return { error: "That code no longer exists." };

  const { error } = await supabase.from("referral_earnings").insert({
    code_id: codeId,
    enquiry_id: UUID.test(enquiryId) ? enquiryId : null,
    client_name: clientName,
    order_note: note || null,
    ordered_on: orderedOn,
    amount_ghs: Number(code.payout_ghs),
  });
  if (error) return { error: "Could not record the order. Please try again." };
  refresh();
  return { ok: "Paid order recorded." };
}

/** Super admin: mark an influencer's earning as paid out (or undo). */
export async function setEarningPaid(id: string, paid: boolean) {
  const { supabase } = await requireSuperAdmin();
  if (!UUID.test(id)) return;
  await supabase.from("referral_earnings").update({ paid_out_at: paid ? new Date().toISOString() : null }).eq("id", id);
  refresh();
}

/** Super admin: pay out everything owed to one code in one go. */
export async function payOutCode(codeId: string) {
  const { supabase } = await requireSuperAdmin();
  if (!UUID.test(codeId)) return;
  await supabase.from("referral_earnings").update({ paid_out_at: new Date().toISOString() }).eq("code_id", codeId).is("paid_out_at", null);
  refresh();
}

/** Super admin: remove an order recorded by mistake. */
export async function deleteEarning(id: string) {
  const { supabase } = await requireSuperAdmin();
  if (!UUID.test(id)) return;
  await supabase.from("referral_earnings").delete().eq("id", id);
  refresh();
}

/** Staff: attach a code to an enquiry by hand, e.g. a client who gave it on WhatsApp. Empty clears it. */
export async function setEnquiryReferral(enquiryId: string, _prev: ReferralFormState, formData: FormData): Promise<ReferralFormState> {
  const { supabase } = await requireStaff();
  if (!UUID.test(enquiryId)) return { error: "Unknown enquiry." };
  const raw = String(formData.get("referral_code") ?? "").trim();
  const code = raw ? normalizeReferralCode(raw) : null;
  if (raw && !code) return { error: "That isn’t a valid code." };
  if (code) {
    const { data } = await supabase.from("referral_codes").select("id").eq("code", code).maybeSingle();
    if (!data) return { error: `There’s no code ${code}. Add it on the Referrals page first.` };
  }
  const { error } = await supabase.from("consultation_requests").update({ referral_code: code }).eq("id", enquiryId);
  if (error) return { error: "Could not save. Please try again." };
  refresh();
  return { ok: code ? `Linked to ${code}.` : "Referral code removed." };
}
