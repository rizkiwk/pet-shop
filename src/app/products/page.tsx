import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductGrid } from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse food, toys, beds, and supplies for dogs, cats, birds, fish, and small pets.",
};

export default function ProductsPage() {
  return (
    <div className="container-x py-16">
      <SectionHeading
        eyebrow="Our shop"
        title="Everything for your pet"
        subtitle="Quality supplies for every kind of companion. Use the filters to find exactly what you need."
      />

      <div className="mt-12">
        <ProductGrid />
      </div>
    </div>
  );
}
