"use server";

import { cookies } from "next/headers";
import { CURRENCY_COOKIE, isCurrencyCode } from "@/lib/money";

/** Remembers the visitor's chosen currency for a year (this device only). */
export async function setCurrency(code: string) {
  if (!isCurrencyCode(code)) return;
  (await cookies()).set(CURRENCY_COOKIE, code, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
}
