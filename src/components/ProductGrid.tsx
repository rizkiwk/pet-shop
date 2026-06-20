"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, products, type Category } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Filter = "All" | Category;

/** Products page grid with instant category filtering (no page reload). */
export function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const filters: Filter[] = ["All", ...CATEGORIES];

  const visible = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-brand-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-400 hover:text-brand-700"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Result count */}
      <p className="mt-6 text-center text-sm text-slate-400">
        Showing {visible.length} {visible.length === 1 ? "product" : "products"}
        {filter !== "All" ? ` in ${filter}` : ""}
      </p>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-slate-500">
          No products in this category yet — check back soon!
        </p>
      )}
    </div>
  );
}
