/**
 * Founder story for The House page, in the founder's own words.
 *
 * The founder section stays hidden if `story` is empty. Text saved from the
 * dashboard (Website content) overrides these defaults.
 * For a photo, place it at public/founder/ (e.g. public/founder/founder.jpg)
 * and set `photo: "/founder/founder.jpg"`.
 */
export const founder = {
  name: "Koffi Dodzi Kuvodu",
  role: "Founder",
  photo: "",
  /** One string per paragraph. */
  story: [
    "I grew up surrounded by thread, fabric and the sound of a sewing machine. My grandmother was a tailor. My aunt is a fashion designer. My mother still sews in her free time. In my family, clothes were never just clothes. They were craft, pride and a way to tell people who you are.",
    "I started DIXIT in Accra to carry that legacy forward. We make Afrocentric luxury menswear for the man who has taste and ambition: the man who knows where he comes from and where he is going.",
    "Every piece is made with care, using African fabrics and detail that celebrate our culture. Through private consulting and made-to-measure service, each piece is cut for you and no one else.",
  ] as string[],
  /** Optional short quote shown beside the story. */
  quote: "DIXIT is not just what you wear. It is how you show up.",
};
