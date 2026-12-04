import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/shop/product-grid";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { categoriesIn, categoryCover, categoryHref, collectionGroups } from "@/data/collections";
import { getSiteContent, getTestimonials } from "@/lib/content";
import { getVisitorMoney } from "@/lib/currency";
import { getFeaturedPieces, getPieces } from "@/lib/pieces";

export default async function Home() {
  const menswear = categoriesIn("menswear");
  const [featured, { homepage }, testimonials, categoryPieces, otherCounts, money] = await Promise.all([
    getFeaturedPieces(8),
    getSiteContent(),
    getTestimonials(),
    Promise.all(menswear.map((c) => getPieces(c.slug))),
    Promise.all(collectionGroups.filter((g) => g.slug !== "menswear").map(async (g) => ({ ...g, count: (await Promise.all(categoriesIn(g.slug).map((c) => getPieces(c.slug)))).flat().length }))),
    getVisitorMoney(),
  ]);

  return (
    <main>
      {/* Shorter than a full screen so the shop starts just below. */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-kd-black text-kd-white">
        <Image src={homepage.heroImage} alt="" fill priority sizes="100vw" className="absolute inset-0 -z-30 object-cover object-top md:scale-110 md:object-center md:blur-2xl md:brightness-50" />
        <div className="absolute inset-y-0 right-0 -z-20 hidden aspect-[583/904] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] md:block lg:right-[6%]">
          <Image src={homepage.heroImage} alt="DIXIT menswear" fill priority sizes="(min-width: 768px) 55vh, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[65%] bg-gradient-to-t from-kd-black via-kd-black/80 to-transparent md:h-1/2 md:via-black/30" />
        <Container className="pb-12 pt-24 md:pb-20">
          <div className="kd-hero-in max-w-3xl">
            <p className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.34em] text-kd-gold">{homepage.eyebrow}</p>
            <h1 className="font-display text-[clamp(3.25rem,8vw,7.5rem)] font-medium leading-[0.8] tracking-[-0.05em]">{homepage.headline} <span className="block italic text-kd-gold">{homepage.headlineAccent}</span></h1>
            {homepage.intro && <p className="mt-6 max-w-md text-sm leading-7 text-white/80 md:text-base">{homepage.intro}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/explore">Explore</Button>
              <Button href="/our-story" variant="outline">Discover DIXIT</Button>
            </div>
          </div>
        </Container>
      </section>

      <Marquee words={[...menswear.map((c) => c.name), "Made to measure", "Accra"]} speed={45} />

      <section className="bg-kd-cream py-12 text-kd-black md:py-16" aria-labelledby="shop-menswear">
        <Container>
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="shop-menswear" className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Shop menswear</h2>
            <Link href="/explore/menswear" className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark hover:text-kd-black">View all →</Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {menswear.map((c, i) => {
              const cover = categoryCover(c.slug, categoryPieces[i][0]?.images[0]);
              return (
                <li key={c.slug}>
                  <Reveal delay={i * 110}>
                  <Link href={categoryHref(c.slug)} className="group relative block aspect-[4/5] overflow-hidden bg-kd-charcoal">
                    {cover ? (
                      <Image src={cover} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-kd-charcoal to-kd-black" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="font-display absolute bottom-4 left-4 text-2xl text-kd-white transition-transform duration-500 group-hover:-translate-y-1 md:bottom-5 md:left-5 md:text-3xl">{c.name}</span>
                  </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-5">
            {otherCounts.map((g) => (
              <Link key={g.slug} href={`/explore/${g.slug}`} className="flex flex-col gap-1 border border-kd-black/10 bg-kd-white px-4 py-4 transition-colors hover:border-kd-black/40 sm:flex-row sm:items-center sm:justify-between md:px-6 md:py-5">
                <span className="font-display text-xl md:text-2xl">{g.name}</span>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark">{g.count ? "Shop →" : "Coming soon"}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="overflow-hidden bg-kd-black py-20 text-kd-white md:py-28" aria-labelledby="discover">
        <Container className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <h2 id="discover" className="font-display text-[clamp(2.5rem,5.2vw,5rem)] font-medium leading-[0.95] tracking-[-0.03em] [text-wrap:balance]">
            <Reveal><span className="block">Clothing is what you wear.</span></Reveal>
            <Reveal delay={180}><span className="block italic text-kd-gold">Style is what you say.</span></Reveal>
          </h2>
          <Reveal delay={320}>
            <p className="max-w-sm text-sm leading-7 text-white/65 md:text-base">DIXIT is a menswear house from Accra — pieces to wear every day, and pieces made for the days you’ll remember.</p>
            <div className="mt-7"><Button href="/our-story" variant="outline">Discover DIXIT</Button></div>
          </Reveal>
        </Container>
      </section>

      {featured.length > 0 && (
        <section className="bg-kd-cream py-16 text-kd-black md:py-24" aria-labelledby="new-in">
          <Container>
            <Reveal>
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 id="new-in" className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">New in</h2>
                <Link href="/explore/menswear" className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark hover:text-kd-black">Shop all →</Link>
              </div>
              <ProductGrid pieces={featured} money={money} priorityCount={0} />
            </Reveal>
          </Container>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="bg-kd-white py-16 text-kd-black md:py-20">
          <Container className={`grid gap-10 ${testimonials.length > 1 ? "md:grid-cols-2" : ""}`}>
            {testimonials.slice(0, 2).map((t) => (
              <figure key={t.name}>
                <blockquote className="font-display text-2xl leading-snug md:text-3xl">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gray">{t.name}{t.detail && ` · ${t.detail}`}</figcaption>
              </figure>
            ))}
          </Container>
        </section>
      )}

      <Marquee words={["Your style", "Your statement", "Made to measure", "Your fit, your way"]} direction="right" speed={50} tone="gold" size="lg" />

      <section className="bg-kd-black py-12 text-kd-white md:py-16">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-3xl md:text-4xl">Something made for you?</p>
              <p className="mt-2 text-sm text-white/60">Tell us the occasion — we’ll take it from there.</p>
            </div>
            <Button href="/consultation">Book a consultation</Button>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
