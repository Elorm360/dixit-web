"use client";

import { useSyncExternalStore } from "react";
import { readStoredReferral } from "@/lib/referral";

function subscribe(onChange: () => void) {
  window.addEventListener("dixit-referral", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("dixit-referral", onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The referral code remembered on this device (null on the server and when there is none). */
export function useReferral() {
  return useSyncExternalStore(subscribe, readStoredReferral, () => null);
}
