/** Influencer referral codes: shared rules for the website, the enquiry API and the dashboard. */

export const REFERRAL_STORAGE_KEY = "dixit_referral";
/** How long a code from a link is remembered on the visitor's device. */
export const REFERRAL_TTL_DAYS = 30;
/** What a referred client gets: faster making. Shown on the site and in the dashboard. */
export const REFERRAL_PERK = "Your order is made in 1 week instead of 1½.";
export const STANDARD_LEAD = "1½ weeks";
export const REFERRED_LEAD = "1 week";
/** Default influencer payout per paid order, in cedis. */
export const DEFAULT_PAYOUT_GHS = 400;

/** "ama 10 " → "AMA10"; anything that can't be a code → null. */
export function normalizeReferralCode(value: unknown) {
  if (typeof value !== "string") return null;
  const code = value.replace(/\s+/g, "").toUpperCase();
  return /^[A-Z0-9]{3,20}$/.test(code) ? code : null;
}

export function formatCedis(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

type Stored = { code: string; at: number };

/** The code remembered on this device, if it hasn't expired. Browser only. */
export function readStoredReferral(): string | null {
  try {
    const raw = window.localStorage.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return null;
    const { code, at } = JSON.parse(raw) as Stored;
    if (!normalizeReferralCode(code) || Date.now() - at > REFERRAL_TTL_DAYS * 864e5) {
      window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }
    return code;
  } catch {
    return null;
  }
}

export function storeReferral(code: string) {
  try {
    window.localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify({ code, at: Date.now() } satisfies Stored));
    window.dispatchEvent(new Event("dixit-referral"));
  } catch {
    // Private browsing or storage full: the code still works if typed into the form.
  }
}

export function clearReferral() {
  try {
    window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
    window.dispatchEvent(new Event("dixit-referral"));
  } catch {}
}

/** Adds the code to a WhatsApp link's prefilled message, so WhatsApp clients are credited too. */
export function withReferral(href: string, code: string | null) {
  if (!code) return href;
  try {
    const url = new URL(href);
    const text = url.searchParams.get("text") ?? "";
    // Same encoding as whatsappHref (%20 for spaces), which every WhatsApp app reads.
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}${text ? "\n" : ""}Referral code: ${code}`)}`;
  } catch {
    return href;
  }
}
