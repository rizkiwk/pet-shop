import Link from "next/link";
import { Truck, ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { ProductCard } from "@/components/ProductCard";
import { featuredProducts } from "@/data/products";

const features = [
  {
    icon: Truck,
    title: "Fast local delivery",
    description:
      "Order online and get your pet supplies delivered to your door within 24 hours across town.",
  },
  {
    icon: ShieldCheck,
    title: "Vet-approved quality",
    description:
      "Every product on our shelves is hand-picked and approved by certified veterinarians.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly expert advice",
    description:
      "Not sure what your pet needs? Our caring team is always happy to help you choose.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Features */}
      <section className="container-x py-16">
        <SectionHeading
          eyebrow="Why pet parents love us"
          title="Care you can count on"
          subtitle="We make shopping for your pet simple, trustworthy, and friendly."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Popular picks"
              title="Our customers' favorites"
              subtitle="A few of the products flying off our shelves right now."
            />
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View all products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-14 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white blur-2xl" />
            <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-accent-400 blur-2xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to spoil your best friend?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-50">
              Browse our full range of food, toys, and accessories — or drop by the
              store and say hello. We&apos;d love to meet your pet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                Browse products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
