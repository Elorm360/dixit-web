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

// The five kaftans moved to the dashboard on 2026-12-05 (Dashboard → Pieces). Add file-based pieces here only if needed.
export const pieces: Record<string, PieceInfo> = {};
