import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/shop/product-grid";
import { categoryHref, getCollectionCategory, getGroup } from "@/data/collections";
import { WhatsAppMenu } from "@/components/ui/whatsapp-menu";
import { getSiteContent, whatsappLinks } from "@/lib/content";
import { formatMoney, getVisitorMoney } from "@/lib/currency";
import { getAllPieces, getPieces } from "@/lib/pieces";

type Props = { params: Promise<{ slug: string; piece: string }> };

// Pieces added from the dashboard after a deploy are rendered on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  const all = (await getAllPieces()).map((p) => ({ slug: p.collection, piece: p.slug }));
  // Next needs at least one param set for a static route; this placeholder 404s.
  return all.length ? all : [{ slug: "none", piece: "none" }];
}

export async function generateMetadata({ params }: Props) {
  const { slug, piece: pieceSlug } = await params;
  const piece = (await getPieces(slug)).find((p) => p.slug === pieceSlug);
  if (!piece) return {};
  return { title: piece.name, description: piece.description ?? `${piece.name} by DIXIT.`, openGraph: { images: [piece.images[0]] } };
}

export default async function PiecePage({ params }: Props) {
  const { slug, piece: pieceSlug } = await params;
  const category = getCollectionCategory(slug);
  const all = await getPieces(slug);
  const piece = all.find((p) => p.slug === pieceSlug);
  if (!category || !piece) notFound();
  const group = getGroup(category.group)!;
  const more = all.filter((p) => p.slug !== piece.slug).slice(0, 4);

  const money = await getVisitorMoney();
  const price = formatMoney(piece.price, money);
  const interest = `${piece.name} (${category.name})`;
  const whatsapp = whatsappLinks((await getSiteContent()).contact, `Hello DIXIT, I'm interested in the ${interest} — ${price}.`);

  return (
    <main className="bg-kd-cream text-kd-black">
      <Container className="pb-20 pt-6 md:pb-28 md:pt-10">
        <nav className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-kd-gray" aria-label="Breadcrumb">
          <Link href="/explore" className="hover:text-kd-black">Explore</Link>
          {group.name !== category.name && <> / <Link href={categoryHref(group.slug)} className="hover:text-kd-black">{group.name}</Link></>}
          {" / "}<Link href={categoryHref(category.slug)} className="hover:text-kd-black">{category.name}</Link>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Phones: swipe through photos. Desktop: stacked. Each photo shows whole, at its own shape,
              so full-length shots keep the shoes (the collection grid shows the cropped preview). */}
          <div className="-mx-5 flex snap-x snap-mandatory items-start gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {piece.images.map((src, i) => {
              const lone = i === 0 && piece.images.length % 2 === 1;
              return (
                <div key={src} className={`flex w-[85%] shrink-0 snap-center justify-center md:w-auto ${lone ? "md:col-span-2" : ""}`}>
                  <Image
                    src={src}
                    alt={`${piece.name}${i ? ` — view ${i + 1}` : ""}`}
                    width={1200}
                    height={1600}
                    priority={i < 2}
                    sizes={lone ? "(min-width: 1024px) 50vw, 85vw" : "(min-width: 1024px) 30vw, 85vw"}
                    className="block h-auto max-h-[85vh] w-full bg-kd-warm-gold object-contain md:w-auto md:max-w-full"
                  />
                </div>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <h1 className="font-display text-4xl leading-none md:text-5xl">{piece.name}</h1>
            <p className="mt-4 text-xl">{price}</p>
            {piece.price != null && money.code !== "USD" && (
              <p className="mt-1 text-xs text-kd-gray">{formatMoney(piece.price)} · converted at today’s rate</p>
            )}
            {piece.description && <p className="mt-6 text-sm leading-7 text-kd-gray">{piece.description}</p>}
            {piece.details.length > 0 && (
              <ul className="mt-6 space-y-1.5 text-sm text-kd-gray">
                {piece.details.map((d) => <li key={d}>— {d}</li>)}
              </ul>
            )}
            <div className="mt-8 flex flex-col gap-3">
              <WhatsAppMenu links={whatsapp} label="Order on WhatsApp" fullWidth />
              <Button href={`/consultation?interest=${encodeURIComponent(interest)}`} variant={whatsapp.length ? "outline" : "gold"}>Enquire</Button>
            </div>
            <p className="mt-5 text-xs text-kd-gray">Made to your measurements. <Link href="/measurements" className="underline underline-offset-4 hover:text-kd-black">How to measure</Link></p>
          </div>
        </div>

        {more.length > 0 && (
          <section className="mt-20 md:mt-28">
            <div className="mb-6 flex items-baseline justify-between gap-6">
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">More {category.name}</h2>
              <Link href={categoryHref(category.slug)} className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark">View all →</Link>
            </div>
            <ProductGrid pieces={more} money={money} priorityCount={0} />
          </section>
        )}
      </Container>
    </main>
  );
}
