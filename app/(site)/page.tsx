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
import { getAllPieces, getFeaturedPieces, getPieces } from "@/lib/pieces";
import { HeroSlideshow } from "@/components/home/hero-slideshow";
import { heroExtras, spotlight } from "@/data/spotlight";
import { pieceHref } from "@/data/collections";

export default async function Home() {
  const menswear = categoriesIn("menswear");
  const [featured, { homepage }, testimonials, categoryPieces, otherCounts, money, allPieces] = await Promise.all([
    getFeaturedPieces(8),
    getSiteContent(),
    getTestimonials(),
    Promise.all(menswear.map((c) => getPieces(c.slug))),
    Promise.all(collectionGroups.filter((g) => g.slug !== "menswear").map(async (g) => ({ ...g, count: (await Promise.all(categoriesIn(g.slug).map((c) => getPieces(c.slug)))).flat().length }))),
    getVisitorMoney(),
    getAllPieces(),
  ]);
  const spotlightPiece = allPieces.find((p) => p.slug === spotlight.pieceSlug && p.images[0]);

  return (
    <main>
      {/* Shorter than a full screen so the shop starts just below. */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-kd-black text-kd-white">
        <HeroSlideshow slides={[{ src: homepage.heroImage, alt: "DIXIT menswear" }, ...heroExtras]} />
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

      {spotlightPiece && (
        <section className="overflow-hidden bg-kd-black text-kd-white" aria-labelledby="spotlight">
          <div className="grid md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            <Reveal className="kd-reveal-zoom relative aspect-[4/5] md:aspect-auto md:min-h-[38rem]">
              <Image src={spotlight.image} alt={spotlight.imageAlt} fill sizes="(min-width: 768px) 38vw, 100vw" className="object-cover object-[50%_30%]" />
            </Reveal>
            <Reveal delay={200} className="relative z-10 flex flex-col items-center justify-center px-6 py-14 text-center md:w-[22rem] md:px-8">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.34em] text-kd-gold">{spotlight.eyebrow}</p>
              <h2 id="spotlight" className="font-display mt-5 text-5xl font-medium leading-[0.9] tracking-[-0.03em] md:text-6xl">{spotlight.headline} <span className="block italic text-kd-gold">{spotlight.headlineAccent}</span></h2>
              <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">{spotlight.copy}</p>
              <Link href={pieceHref(spotlightPiece.collection, spotlightPiece.slug)} className="mt-8 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-kd-gold hover:text-kd-white">
                See the {spotlightPiece.name} →
              </Link>
            </Reveal>
            <Reveal delay={350} className="kd-reveal-zoom">
              <Link href={pieceHref(spotlightPiece.collection, spotlightPiece.slug)} className="group relative block aspect-[4/5] overflow-hidden md:aspect-auto md:h-full md:min-h-[38rem]">
                <Image src={spotlightPiece.images[0]} alt={spotlightPiece.name} fill sizes="(min-width: 768px) 38vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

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

      <section className="relative isolate overflow-hidden bg-kd-black py-16 text-kd-white md:py-24">
        <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-1/2"><Image src="/photos/sewing-machine.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_40%] opacity-50" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-kd-black via-kd-black/85 to-kd-black/20" />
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
