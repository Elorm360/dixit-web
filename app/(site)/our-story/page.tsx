import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getSiteContent } from "@/lib/content";

export const metadata = {
  title: "The House",
  description: "DIXIT is a menswear house in Accra: kaftans, casual wear, suits and gym wear, made to measure.",
};

export default async function OurStoryPage() {
  const { founder } = await getSiteContent();
  return (
    <main>
      <section className="bg-kd-black py-16 text-kd-white md:py-24">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">The House</p>
          <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Style is a <span className="italic text-kd-gold">statement.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/70 md:text-base">Menswear from Accra. Made with care, made to fit.</p>
        </Container>
      </section>

      {founder.story.length > 0 && (
        <section className="bg-kd-cream py-14 text-kd-black md:py-20">
          <Container className={`grid gap-10 ${founder.photo ? "md:grid-cols-[0.8fr_1.2fr] md:gap-16" : ""}`}>
            {founder.photo && (
              <div className="relative aspect-[4/5] bg-kd-warm-gold">
                <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
              </div>
            )}
            <div className="md:self-center">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">{founder.role}</p>
              <h2 className="font-display mt-3 text-4xl md:text-5xl">{founder.name}</h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-8 text-kd-charcoal/80">
                {founder.story.map((p) => <p key={p}>{p}</p>)}
              </div>
              {founder.quote && <blockquote className="mt-8 border-l border-kd-gold-dark pl-6 font-display text-2xl italic leading-snug md:text-3xl">“{founder.quote}”</blockquote>}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-kd-cream py-12 text-kd-black">
        <Container className="flex flex-col gap-3 sm:flex-row">
          <Button href="/explore">Explore</Button>
          <Button href="/consultation" variant="outline">Book a consultation</Button>
        </Container>
      </section>
    </main>
  );
}
