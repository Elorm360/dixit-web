import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/shop/product-grid";
import { categoriesIn, categoryCover, categoryHref, collectionGroups } from "@/data/collections";
import { getVisitorMoney } from "@/lib/currency";
import { getPieces } from "@/lib/pieces";

export const metadata = {
  title: "Explore",
  description: "Shop DIXIT menswear: kaftans, casual, suits and gym wear.",
};

export default async function ExplorePage() {
  const groups = await Promise.all(
    collectionGroups.map(async (g) => {
      const categories = await Promise.all(categoriesIn(g.slug).map(async (c) => ({ ...c, pieces: await getPieces(c.slug) })));
      return { ...g, categories, count: categories.reduce((n, c) => n + c.pieces.length, 0) };
    }),
  );
  const money = await getVisitorMoney();
  const menswear = groups.find((g) => g.slug === "menswear")!;
  const latest = menswear.categories.flatMap((c) => c.pieces).slice(0, 8);
  const others = groups.filter((g) => g.slug !== "menswear");

  return (
    <main className="bg-kd-cream text-kd-black">
      <Container className="pb-20 pt-10 md:pb-28 md:pt-14">
        <h1 className="font-display text-5xl md:text-7xl">Explore</h1>

        <section className="mt-10" aria-labelledby="menswear">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="menswear" className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Menswear</h2>
            <Link href="/explore/menswear" className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark hover:text-kd-black">Shop all →</Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {menswear.categories.map((c, i) => {
              const cover = categoryCover(c.slug, c.pieces[0]?.images[0]);
              return (
                <li key={c.slug}>
                  <Link href={categoryHref(c.slug)} className="group relative block aspect-[3/4] overflow-hidden bg-kd-charcoal">
                    {cover ? (
                      <Image src={cover} alt="" fill priority={i < 4} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-kd-charcoal to-kd-black" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-kd-white md:p-5">
                      <span className="font-display text-2xl md:text-3xl">{c.name}</span>
                      <span className="text-xs text-white/70">{c.pieces.length || "Soon"}</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-5" aria-label="More from DIXIT">
          {others.map((g) => (
            <Link key={g.slug} href={`/explore/${g.slug}`} className="group flex min-h-28 flex-col justify-between border border-kd-black/10 bg-kd-white p-4 transition-colors hover:border-kd-black/40 md:min-h-36 md:p-6">
              <span className="font-display text-2xl md:text-4xl">{g.name}</span>
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-kd-gold-dark">{g.count ? `${g.count} pieces →` : "Coming soon"}</span>
            </Link>
          ))}
        </section>

        {latest.length > 0 && (
          <section className="mt-16 md:mt-20" aria-labelledby="new-in">
            <h2 id="new-in" className="mb-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em]">New in</h2>
            <ProductGrid pieces={latest} money={money} priorityCount={0} />
          </section>
        )}
      </Container>
    </main>
  );
}
