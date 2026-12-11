/** Homepage hero photos, shown in turn. The dashboard hero photo always goes first. */
export const heroExtras = [
  { src: "/photos/leopard.webp", alt: "A leopard resting on a branch against a black background" },
  { src: "/photos/sewing-machine.webp", alt: "An engraved antique sewing machine, threaded and ready" },
];

/**
 * The "spirit" pairing on the homepage: a photo set beside one DIXIT piece.
 * Change pieceSlug to the piece the founder picks; the section hides itself if that piece is not published.
 */
export const spotlight = {
  image: "/photos/leopard.webp",
  imageAlt: "A leopard looking straight ahead, its paws resting on a branch",
  pieceSlug: "chocolate-woven-panel-kaftan",
  eyebrow: "The DIXIT spirit",
  headline: "Born wild.",
  headlineAccent: "Made to measure.",
  copy: "Calm, certain, impossible to ignore. The same presence goes into every piece we cut.",
};
