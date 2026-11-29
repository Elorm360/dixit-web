/**
 * A band of words scrolling sideways. Decorative, so hidden from screen readers.
 * Pauses on hover; stands still for visitors who prefer reduced motion.
 */
export function Marquee({
  words,
  direction = "left",
  speed = 40,
  tone = "dark",
  size = "md",
}: {
  words: string[];
  direction?: "left" | "right";
  speed?: number;
  tone?: "dark" | "light" | "gold";
  size?: "md" | "lg";
}) {
  const tones = {
    dark: "border-kd-gold/30 bg-kd-black text-kd-gold",
    light: "border-kd-black/10 bg-kd-cream text-kd-black",
    gold: "border-kd-black/10 bg-kd-warm-gold text-kd-black",
  };
  const sizes = { md: "py-5 text-2xl md:text-3xl", lg: "py-7 text-4xl md:text-6xl" };
  // Repeat short lists so one copy is always wider than the screen — otherwise the loop shows a gap.
  const minItems = size === "lg" ? 6 : 10;
  const items = Array.from({ length: Math.max(1, Math.ceil(minItems / words.length)) }, () => words).flat();

  return (
    <div className={`kd-marquee-wrap overflow-hidden border-y ${tones[tone]} ${sizes[size]}`} aria-hidden="true">
      <div
        className="kd-marquee flex w-max whitespace-nowrap font-display italic"
        data-direction={direction}
        style={{ "--kd-marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((w, i) => (
              <span key={`${w}-${i}`} className="flex items-center">
                <span className="px-6 md:px-10">{w}</span>
                <span className={`text-sm not-italic ${tone === "dark" ? "text-white/30" : "text-kd-gold-dark/60"}`}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
