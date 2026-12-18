/** Is this referral code active? Asks the database through a public function that reveals nothing else. */
export async function isReferralCodeActive(code: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return false;
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/referral_code_active`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_code: code }),
    cache: "no-store",
  });
  if (!res.ok) return false;
  return (await res.json()) === true;
}
