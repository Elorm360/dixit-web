"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

export type HeroSlide = { src: string; alt: string };

const INTERVAL_MS = 6500;
const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The homepage hero photos, cross-fading in turn. Phones show each photo full-bleed;
 * wider screens show it sharp on the right over a blurred copy of itself.
 * With reduced motion it stays on the first photo unless a visitor picks another.
 */
export function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  // Off on the server and with reduced motion; on in the browser otherwise.
  const motionOk = useSyncExternalStore(subscribeMotion, () => !window.matchMedia(REDUCE).matches, () => false);
  const auto = motionOk && slides.length > 1;

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [auto, slides.length, active]);

  return (
    <>
      {slides.map((s, i) => {
        const on = i === active;
        return (
          <div key={s.src} aria-hidden={!on} className={`absolute inset-0 -z-20 transition-opacity duration-[1600ms] ease-out ${on ? "opacity-100" : "opacity-0"}`}>
            <div className={`absolute inset-0 ${on && auto ? "kd-kenburns" : ""}`}>
              <Image src={s.src} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-top md:scale-110 md:object-center md:blur-2xl md:brightness-50" />
            </div>
            <div className="absolute inset-y-0 right-0 hidden aspect-[583/904] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] md:block lg:right-[6%]">
              <div className={`absolute inset-0 ${on && auto ? "kd-kenburns" : ""}`}>
                <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="(min-width: 768px) 55vh, 1px" className="object-cover" />
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className="absolute bottom-10 right-[var(--page-padding)] z-10 hidden gap-2 md:flex">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === active}
              className="group flex h-6 items-center"
            >
              <span className="relative block h-px w-8 overflow-hidden bg-white/30 md:w-12">
                <span
                  key={`${i}-${active}`}
                  className={`absolute inset-y-0 left-0 bg-kd-gold ${i === active ? (auto ? "kd-hero-progress" : "w-full") : "w-0"}`}
                  style={auto ? { animationDuration: `${INTERVAL_MS}ms` } : undefined}
                />
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
