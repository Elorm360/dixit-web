import type { SupabaseClient } from "@supabase/supabase-js";

export type ReferralCode = {
  id: string;
  code: string;
  influencer_name: string;
  contact: string | null;
  payout_ghs: number;
  active: boolean;
  created_at: string;
};

export type ReferralEarning = {
  id: string;
  code_id: string;
  enquiry_id: string | null;
  client_name: string;
  order_note: string | null;
  amount_ghs: number;
  ordered_on: string;
  paid_out_at: string | null;
  created_at: string;
};

/** Today's date in Accra (UTC+0), for date inputs. */
export function todayInAccra() {
  return new Date().toISOString().slice(0, 10);
}

/** Codes and earnings; ok=false when the referral migration hasn't been applied yet. */
export async function loadReferrals(supabase: SupabaseClient) {
  const [codes, earnings] = await Promise.all([
    supabase.from("referral_codes").select("id, code, influencer_name, contact, payout_ghs, active, created_at").order("created_at", { ascending: false }),
    supabase.from("referral_earnings").select("id, code_id, enquiry_id, client_name, order_note, amount_ghs, ordered_on, paid_out_at, created_at").order("ordered_on", { ascending: false }).order("created_at", { ascending: false }),
  ]);
  const ok = !codes.error && !earnings.error;
  const num = <T extends { payout_ghs?: number; amount_ghs?: number }>(r: T) => ({
    ...r,
    ...(r.payout_ghs !== undefined && { payout_ghs: Number(r.payout_ghs) }),
    ...(r.amount_ghs !== undefined && { amount_ghs: Number(r.amount_ghs) }),
  });
  return {
    ok,
    codes: ((codes.data ?? []) as ReferralCode[]).map(num),
    earnings: ((earnings.data ?? []) as ReferralEarning[]).map(num),
  };
}
