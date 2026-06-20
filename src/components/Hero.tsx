import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -right-24 top-32 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        {/* Copy */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <Star className="h-3.5 w-3.5 fill-current" />
            Trusted by 2,000+ happy pet parents
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
            <span className="text-brand-600">.</span>
          </h1>

          <p className="mt-5 max-w-lg text-lg text-slate-500">
            From premium food to cozy beds and fun toys — {siteConfig.name} has
            quality supplies for dogs, cats, birds, fish, and small pets, all in
            one friendly shop.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">
              Shop products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Visit our store
            </Link>
          </div>
        </div>

        {/* Visual */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto grid max-w-md grid-cols-2 gap-4">
            {[
              { emoji: "🐶", label: "Dogs" },
              { emoji: "🐱", label: "Cats" },
              { emoji: "🦜", label: "Birds" },
              { emoji: "🐠", label: "Fish" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm ${
                  i % 2 === 1 ? "translate-y-6" : ""
                }`}
              >
                <span className="text-5xl">{item.emoji}</span>
                <span className="mt-3 text-sm font-semibold text-slate-600">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
