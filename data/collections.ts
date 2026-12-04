/**
 * The DIXIT catalogue.
 *
 * Every piece belongs to one category (its `collection` value in the database).
 * Categories are grouped for the Explore menu. A group shows "Coming soon"
 * until at least one of its pieces is live, so new sections appear on their own.
 */

export const collectionGroups = [
  { slug: "menswear", name: "Menswear" },
  { slug: "womenswear", name: "Womenswear" },
  { slug: "accessories", name: "Accessories" },
] as const;

export type GroupSlug = (typeof collectionGroups)[number]["slug"];

export const collectionCategories = [
  { slug: "kaftans", name: "Kaftans", group: "menswear" },
  { slug: "casual", name: "Casual", group: "menswear" },
  { slug: "suits", name: "Suits", group: "menswear" },
  { slug: "gym-wear", name: "Gym Wear", group: "menswear" },
  { slug: "womenswear", name: "Womenswear", group: "womenswear" },
  { slug: "accessories", name: "Accessories", group: "accessories" },
] as const satisfies readonly { slug: string; name: string; group: GroupSlug }[];

export type CollectionCategory = (typeof collectionCategories)[number];

/**
 * Campaign photos for category tiles (files in public/brand/covers/).
 * A category without one uses its first product photo, then a dark placeholder.
 */
const categoryCovers: Partial<Record<CollectionCategory["slug"], string>> = {
  kaftans: "/brand/covers/kaftans.jpg",
  casual: "/brand/covers/casual.jpg",
  // The homepage hero photo until the suit shoot is ready.
  suits: "/brand/dixit-hero.jpg",
};

export function categoryCover(slug: string, firstPiecePhoto?: string) {
  return categoryCovers[slug as CollectionCategory["slug"]] ?? firstPiecePhoto;
}

export function getCollectionCategory(slug: string): CollectionCategory | undefined {
  return collectionCategories.find((c) => c.slug === slug);
}

export function getGroup(slug: string) {
  return collectionGroups.find((g) => g.slug === slug);
}

export function categoriesIn(group: string) {
  return collectionCategories.filter((c) => c.group === group);
}

/** Label for a category in admin lists, e.g. "Menswear · Kaftans". */
export function categoryLabel(c: CollectionCategory) {
  const group = getGroup(c.group)!;
  return group.name === c.name ? c.name : `${group.name} · ${c.name}`;
}

/** Public URL of a category's page. A one-category group (womenswear) uses the group URL. */
export function categoryHref(slug: string) {
  return `/explore/${slug}`;
}

export function pieceHref(category: string, piece: string) {
  return `/explore/${category}/${piece}`;
}
