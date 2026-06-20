import Image from "next/image";
import { categoryArt, type Product } from "@/data/products";

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-accent-100 text-accent-600",
  New: "bg-brand-100 text-brand-700",
  Sale: "bg-rose-100 text-rose-600",
};

/** Format a number as USD currency. */
function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function ProductCard({ product }: { product: Product }) {
  const { name, category, price, emoji, image, description, badge, inStock } = product;
  // Use the product's own photo if set, otherwise the self-hosted category artwork.
  const art = image ?? categoryArt[category];
  // Our decorative SVG illustrations are tiny vectors — serve them as-is. Real
  // raster photos (jpg/png/webp) still go through Next's image optimizer.
  const isVector = art.endsWith(".svg");

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 to-accent-50">
        <Image
          src={art}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized={isVector}
          className="object-cover transition duration-300 group-hover:scale-105"
        />

        {/* Emoji accent chip */}
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow-sm ring-1 ring-black/5">
          {emoji}
        </span>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex gap-2">
          {badge && (
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                badgeStyles[badge] ?? "bg-slate-100 text-slate-600"
              }`}
            >
              {badge}
            </span>
          )}
          {!inStock && (
            <span className="rounded-full bg-slate-800/80 px-2.5 py-1 text-xs font-bold text-white">
              Out of stock
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {category}
        </p>
        <h3 className="mt-1 text-base font-bold leading-snug text-slate-900">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-500">{description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-extrabold text-slate-900">{formatPrice(price)}</span>
          {/* Catalog only — show availability instead of an ordering button. */}
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              inStock ? "text-brand-700" : "text-slate-400"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${inStock ? "bg-brand-500" : "bg-slate-300"}`}
            />
            {inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </article>
  );
}
