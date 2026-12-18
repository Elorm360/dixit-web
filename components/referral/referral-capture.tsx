"use client";

import { useEffect, useState } from "react";
import { REFERRAL_PERK, clearReferral, normalizeReferralCode, storeReferral } from "@/lib/referral";
import { useReferral } from "./use-referral";

const DISMISS_KEY = "dixit_referral_banner_closed";

function closedThisVisit() {
  try { return window.sessionStorage.getItem(DISMISS_KEY) === "1"; } catch { return false; }
}

/**
 * Picks up ?code=AMA from an influencer's link, checks it is active, remembers it for 30 days
 * and shows a slim banner. Pages stay fully cached: everything here happens in the browser.
 */
export function ReferralCapture() {
  const code = useReferral();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromLink = normalizeReferralCode(params.get("code") ?? params.get("ref"));
    if (fromLink) {
      fetch(`/api/referral?code=${encodeURIComponent(fromLink)}`)
        .then((r) => r.json())
        .then(({ code: active }: { code: string | null }) => {
          if (!active) return;
          try { window.sessionStorage.removeItem(DISMISS_KEY); } catch {}
          storeReferral(active);
        })
        .catch(() => {});
      // Tidy the address bar so shared links don't carry the code on.
      params.delete("code");
      params.delete("ref");
      const rest = params.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${rest ? `?${rest}` : ""}${window.location.hash}`);
    }
  }, []);

  if (!code || closed || closedThisVisit()) return null;

  const close = () => {
    try { window.sessionStorage.setItem(DISMISS_KEY, "1"); } catch {}
    setClosed(true);
  };

  return (
    <div className="relative z-30 bg-kd-gold text-kd-black" role="status">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-[var(--page-padding)] py-2.5 text-xs sm:text-sm">
        <p className="flex-1 leading-snug">
          <span className="font-semibold">Referral code {code} applied.</span> {REFERRAL_PERK}{" "}
          <button type="button" onClick={() => { clearReferral(); close(); }} className="underline underline-offset-2 opacity-70 hover:opacity-100">Remove</button>
        </p>
        <button type="button" onClick={close} aria-label="Close" className="px-1 text-lg leading-none opacity-70 hover:opacity-100">×</button>
      </div>
    </div>
  );
}
