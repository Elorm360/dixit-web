import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { categoriesIn, categoryHref } from "@/data/collections";
import { getSiteContent } from "@/lib/content";

export const metadata = {
  title: "The House",
  description: "DIXIT is an Afrocentric luxury menswear house in Accra, founded by Koffi Dodzi Kuvodu. Every piece is made to measure.",
};

// Drawn from the founder's story (data/founder.ts).
const pillars = [
  ["01", "A family craft", "Three generations of tailoring and design, carried forward in Accra."],
  ["02", "African fabrics", "Fabrics and detail chosen to celebrate our culture."],
  ["03", "Cut for you", "Private consulting and made-to-measure, so each piece is yours and no one else’s."],
];

export default async function OurStoryPage() {
  const { founder } = await getSiteContent();
  const menswear = categoriesIn("menswear");

  return (
    <main>
      <section className="bg-kd-black pb-16 pt-16 text-kd-white md:pb-24 md:pt-24">
        <Container className="kd-hero-in">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">The House</p>
          <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Style is a <span className="italic text-kd-gold">statement.</span></h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-white/70 md:text-lg">DIXIT is an Afrocentric luxury menswear house from Accra, built on one idea: what you wear should say who you are.</p>
        </Container>
      </section>

      <section className="bg-kd-cream py-20 text-kd-black md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.4fr_1.6fr]">
          <Reveal><p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Our point of view</p></Reveal>
          <div>
            <Reveal>
              <p className="font-display max-w-4xl text-3xl leading-[1.15] md:text-5xl">We make clothes for real moments — the office, the weekend, the wedding, the gym — and cut them to fit the person wearing them.</p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-xl text-base leading-8 text-kd-gray">Every piece is made to measure, from your own measurements. The goal is simple: you should feel like yourself, only sharper.</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-kd-warm-gold py-16 text-kd-black md:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <Reveal className="kd-reveal-zoom relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden bg-kd-cream md:max-w-none">
            <Image src="/brand/craft/cord-detail.jpg" alt="Red and navy cord being coiled into a round detail on grey fabric, with loose threads beside it" fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover" />
          </Reveal>
          <Reveal delay={150}>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">In the making</p>
            <h2 className="font-display mt-4 text-4xl leading-none md:text-6xl">Every detail <span className="block italic text-kd-gold-dark">starts as thread.</span></h2>
            <p className="mt-6 max-w-md text-base leading-8 text-kd-charcoal/80">From the first stitch to the final press, the small details are where a DIXIT piece shows its character.</p>
            <Button href="/bespoke" variant="outline" className="mt-8">How bespoke works</Button>
          </Reveal>
        </Container>
      </section>

      <Marquee words={pillars.map(([, title]) => title)} speed={35} />

      <section className="bg-kd-black py-20 text-kd-white md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.75fr_2fr] lg:items-stretch">
          <Reveal className="kd-reveal-zoom relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden lg:mx-0 lg:aspect-auto lg:max-w-none">
            <Image src="/photos/sewing-machine.webp" alt="An engraved antique sewing machine, threaded and ready" fill sizes="(min-width: 1024px) 25vw, 80vw" className="object-cover object-[50%_30%]" />
          </Reveal>
          <ul className="grid gap-px bg-white/10 md:grid-cols-3">
            {pillars.map(([n, title, copy], i) => (
              <li key={n} className="bg-kd-black">
                <Reveal delay={i * 150} className="p-7 md:p-10">
                  <span className="text-xs tracking-[0.2em] text-kd-gold">{n}</span>
                  <h2 className="font-display mt-6 text-3xl md:text-4xl">{title}</h2>
                  <p className="mt-4 max-w-xs text-sm leading-7 text-white/60">{copy}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-kd-cream py-16 text-kd-black md:py-20">
        <Container>
          <Reveal><p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">What we make</p></Reveal>
          <ul className="mt-6 border-t border-kd-black/15">
            {menswear.map((c, i) => (
              <li key={c.slug}>
                <Reveal delay={i * 90}>
                  <Link href={categoryHref(c.slug)} className="group flex items-center justify-between border-b border-kd-black/15 py-5 md:py-6">
                    <span className="font-display text-3xl transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">{c.name}</span>
                    <span className="text-xl text-kd-gold-dark transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-kd-gray">Womenswear &amp; accessories — coming soon</p>
        </Container>
      </section>

      {founder.story.length > 0 && (
        <section className="bg-kd-warm-gold py-16 text-kd-black md:py-24">
          <Container className={`grid gap-10 ${founder.photo ? "md:grid-cols-[0.8fr_1.2fr] md:gap-16" : ""}`}>
            {founder.photo && (
              <Reveal className="kd-reveal-zoom relative aspect-[4/5] overflow-hidden bg-kd-cream">
                <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
              </Reveal>
            )}
            <Reveal delay={150} className="md:self-center">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">{founder.role}</p>
              <h2 className="font-display mt-3 text-4xl md:text-6xl">{founder.name}</h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-8 text-kd-charcoal/80">
                {founder.story.map((p) => <p key={p}>{p}</p>)}
              </div>
              {founder.quote && <blockquote className="mt-8 border-l border-kd-gold-dark pl-6 font-display text-2xl italic leading-snug md:text-3xl">“{founder.quote}”</blockquote>}
            </Reveal>
          </Container>
        </section>
      )}

      <section className="bg-kd-black py-16 text-kd-white md:py-20">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-4xl leading-none md:text-6xl">Find your fit. <span className="block italic text-kd-gold">Define your style.</span></h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/explore">Explore</Button>
              <Button href="/consultation" variant="outline">Book a consultation</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
