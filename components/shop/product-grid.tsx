import Image from "next/image";
import Link from "next/link";
import { type Money, formatMoney } from "@/lib/money";
import { pieceHref } from "@/data/collections";
import type { Piece } from "@/lib/pieces";

/** Product-first grid: photo, name, price. 2 columns on phones, up to 4 on desktop. */
export function ProductGrid({ pieces, money, priorityCount = 4 }: { pieces: Piece[]; money: Money; priorityCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {pieces.map((piece, i) => (
        <li key={`${piece.collection}/${piece.slug}`}>
          <Link href={pieceHref(piece.collection, piece.slug)} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-kd-warm-gold">
              <Image
                src={piece.images[0]}
                alt={piece.name}
                fill
                priority={i < priorityCount}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {piece.images[1] && (
                <Image src={piece.images[1]} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              )}
            </div>
            <p className="mt-3 truncate text-sm font-medium md:text-base">{piece.name}</p>
            <p className="mt-0.5 text-sm text-kd-gray">{formatMoney(piece.price, money)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Pill links to switch between categories. */
export function CategoryTabs({ tabs, active }: { tabs: { href: string; label: string; key: string }[]; active: string }) {
  return (
    <nav className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden" aria-label="Categories">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={t.href}
          aria-current={t.key === active ? "page" : undefined}
          className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${t.key === active ? "border-kd-black bg-kd-black text-kd-white" : "border-kd-black/15 text-kd-black hover:border-kd-black"}`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

export function ComingSoon({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center py-24 text-center md:py-32">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Coming soon</p>
      <h2 className="font-display mt-5 text-5xl md:text-7xl">{name}</h2>
      <Link href="/explore/menswear" className="mt-10 border-b border-kd-black pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] hover:border-kd-gold-dark hover:text-kd-gold-dark">Shop menswear</Link>
    </div>
  );
}
