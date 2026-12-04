import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { CategoryTabs, ComingSoon, ProductGrid } from "@/components/shop/product-grid";
import { categoriesIn, categoryHref, collectionCategories, collectionGroups, getCollectionCategory, getGroup } from "@/data/collections";
import { getVisitorMoney } from "@/lib/currency";
import { getPieces } from "@/lib/pieces";

type Props = { params: Promise<{ slug: string }> };

/** A slug is either a group (menswear → all its categories) or a single category (kaftans). */
function resolve(slug: string) {
  const group = getGroup(slug);
  if (group) return { group, category: undefined };
  const category = getCollectionCategory(slug);
  return category ? { group: getGroup(category.group)!, category } : null;
}

export function generateStaticParams() {
  const slugs = new Set<string>([...collectionGroups.map((g) => g.slug), ...collectionCategories.map((c) => c.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const found = resolve((await params).slug);
  if (!found) return {};
  const title = found.category && found.category.name !== found.group.name ? `${found.category.name} · ${found.group.name}` : found.group.name;
  return { title, description: `Shop DIXIT ${title.toLowerCase()}.` };
}

export default async function ExploreCategoryPage({ params }: Props) {
  const found = resolve((await params).slug);
  if (!found) notFound();
  const { group, category } = found;

  const categories = categoriesIn(group.slug);
  const shown = category ? [category] : categories;
  const [pieces, money] = await Promise.all([Promise.all(shown.map((c) => getPieces(c.slug))).then((p) => p.flat()), getVisitorMoney()]);
  const groupHasPieces = category ? (await Promise.all(categories.map((c) => getPieces(c.slug)))).some((p) => p.length) : pieces.length > 0;

  const title = category && category.name !== group.name ? category.name : group.name;
  const tabs = categories.length > 1
    ? [{ key: group.slug, label: "All", href: categoryHref(group.slug) }, ...categories.map((c) => ({ key: c.slug, label: c.name, href: categoryHref(c.slug) }))]
    : [];

  return (
    <main className="min-h-[60vh] bg-kd-cream text-kd-black">
      <Container className="pb-20 pt-10 md:pb-28 md:pt-14">
        {!groupHasPieces && categories.length === 1 ? (
          <ComingSoon name={group.name} />
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                {category && category.name !== group.name && <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gray">{group.name}</p>}
                <h1 className="font-display mt-1 text-5xl md:text-7xl">{title}</h1>
              </div>
              {pieces.length > 0 && <p className="text-sm text-kd-gray">{pieces.length} {pieces.length === 1 ? "piece" : "pieces"}</p>}
            </div>
            {tabs.length > 0 && <div className="mt-8"><CategoryTabs tabs={tabs} active={category?.slug ?? group.slug} /></div>}
            <div className="mt-8">
              {pieces.length > 0 ? (
                <ProductGrid pieces={pieces} money={money} />
              ) : (
                <p className="py-20 text-center font-display text-3xl text-kd-gray md:text-4xl">Coming soon</p>
              )}
            </div>
          </>
        )}
      </Container>
    </main>
  );
}
