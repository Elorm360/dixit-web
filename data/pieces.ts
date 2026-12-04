/**
 * Piece details and pricing for photos in public/photos/<category>/.
 *
 * Photos are picked up automatically. A photo with no entry here still
 * appears, named from its filename and marked "Price on request".
 *
 * To name and price a piece, add an entry keyed by "<category>/<filename>":
 *
 *   "casual/gold-textured-jacket.jpg": {
 *     name: "Gold Textured Jacket",
 *     description: "Textured jacket with a mandarin collar.",
 *     details: ["Made to measure available"],
 *     price: 400,        // in US dollars — the site converts it for each visitor — or null
 *   },
 *
 * Extra photos of the same piece: name them with a "--2", "--3" suffix,
 * e.g. gold-textured-jacket--2.jpg. A leading number (01-, 02-…) sets the order.
 */
export type PieceInfo = {
  name?: string;
  description?: string;
  details?: string[];
  /** US dollars. */
  price?: number | null;
};

// Names and descriptions describe what the photos show; refine with the founder's own wording.
export const pieces: Record<string, PieceInfo> = {
  "kaftans/01-black-jacquard-kaftan.jpg": {
    name: "Black Jacquard Kaftan",
    description: "Black kaftan with a tonal floral jacquard panel framed in gold cross-stitch, front and back, finished with the gold DIXIT plate.",
    details: ["Shown with matching trousers"],
    price: 400,
  },
  "kaftans/02-burgundy-bib-kaftan.jpg": {
    name: "Burgundy Bib Kaftan",
    description: "Burgundy kaftan with a structured bib panel, a gold horsebit detail at the front and a pleated panel across the back.",
    details: ["Side pocket", "Shown with matching trousers"],
    price: 400,
  },
  "kaftans/03-white-songbird-kaftan.jpg": {
    name: "White Songbird Kaftan",
    description: "Crisp white kaftan with a hidden placket and a gold-and-black songbird embroidered at the chest.",
    details: ["Shown with matching trousers"],
    price: 400,
  },
  "kaftans/04-navy-petal-pocket-kaftan.jpg": {
    name: "Navy Petal Pocket Kaftan",
    description: "Textured navy kaftan with a burgundy petal-shaped chest pocket and the gold DIXIT plate at the placket.",
    details: ["Shown with matching trousers"],
    price: 400,
  },
  "kaftans/05-chocolate-woven-panel-kaftan.jpg": {
    name: "Chocolate Woven Panel Kaftan",
    description: "Chocolate-brown button-front kaftan with woven striped flap pockets and long fringed panels at the hem.",
    details: ["Shown with matching trousers"],
    price: 400,
  },
};
