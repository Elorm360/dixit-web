import Image from "next/image";
import type { ReactNode } from "react";

/** The plain centred layout used by the sign-in and password pages. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-kd-cream px-5 py-16 text-kd-black">
      <div className="w-full max-w-sm">
        <div className="mb-10 flex items-center gap-3">
          <Image src="/brand/dixit-mark.svg" alt="" width={44} height={44} />
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.14em]">DIXIT</p>
            <p className="text-[0.6rem] uppercase tracking-[0.25em] text-kd-gray">Studio dashboard</p>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
