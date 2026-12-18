"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { WhatsAppLink } from "@/lib/content";
import { useReferral } from "@/components/referral/use-referral";
import { withReferral } from "@/lib/referral";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kd-gold";
const buttonStyles = {
  gold: "bg-kd-gold text-kd-black hover:bg-kd-warm-gold",
  light: "bg-kd-cream text-kd-black hover:bg-kd-white",
  outline: "border border-current bg-transparent hover:border-kd-gold hover:text-kd-gold",
};

export function WhatsAppIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43M20.08 3.9A11.25 11.25 0 0 0 12.05.6C5.8.6.7 5.7.7 11.95c0 2 .52 3.95 1.52 5.67L.6 23.4l5.92-1.55a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/**
 * WhatsApp call-to-action. One number: a plain link. Several: a button that
 * opens a short menu so the visitor picks which number to message.
 * "fab" is the floating round button; "button" matches the site's Button.
 */
export function WhatsAppMenu({
  links: rawLinks,
  variant = "button",
  label = "WhatsApp",
  tone = "gold",
  fullWidth = false,
  className = "",
}: {
  links: WhatsAppLink[];
  variant?: "fab" | "button";
  label?: string;
  tone?: keyof typeof buttonStyles;
  /** Stretch the button (and its menu) to the container width. */
  fullWidth?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  // A referral code from an influencer's link rides along in the WhatsApp message.
  const referral = useReferral();
  const links = rawLinks.map((l) => ({ ...l, href: withReferral(l.href, referral) }));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!links.length) return null;

  const fab = variant === "fab";
  const triggerClass = fab
    ? "flex h-14 w-14 items-center justify-center rounded-full bg-kd-gold text-kd-black shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kd-gold"
    : `${buttonBase} ${buttonStyles[tone]} ${fullWidth ? "w-full" : ""}`;
  const wrapperClass = fab
    ? `fixed bottom-5 right-5 z-40 md:bottom-8 md:right-8 ${className}`
    : `relative ${fullWidth ? "flex" : "inline-flex"} ${className}`;
  const content = fab ? <WhatsAppIcon /> : label;
  const aria = fab ? "Chat with DIXIT on WhatsApp" : undefined;

  if (links.length === 1) {
    return (
      <div className={wrapperClass}>
        <a href={links[0].href} target="_blank" rel="noopener noreferrer" aria-label={aria} className={triggerClass}>{content}</a>
      </div>
    );
  }

  return (
    <div ref={ref} className={wrapperClass}>
      <button type="button" aria-label={aria} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((o) => !o)} className={triggerClass}>
        {content}
        {!fab && (
          <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        )}
      </button>
      {open && (
        <div
          id={menuId}
          className={`absolute z-50 ${fullWidth ? "w-full" : "w-64"} border border-kd-black/10 bg-kd-white text-kd-black shadow-xl ${fab ? "bottom-[calc(100%+0.75rem)] right-0" : "left-0 top-[calc(100%+0.5rem)]"}`}
        >
          <p className="border-b border-kd-black/10 px-4 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-kd-gray">Message us on WhatsApp</p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center justify-between gap-4 px-4 py-3 text-sm transition-colors hover:bg-kd-cream">
                  <span className="font-medium">{l.label}</span>
                  <span className="text-kd-gray">{l.number}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
