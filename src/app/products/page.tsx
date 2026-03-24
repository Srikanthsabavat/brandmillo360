import type { Metadata } from "next";
import { productCategories } from "@/lib/data/products";
import { ProductCard } from "@/components/cards/ProductCard";

export const metadata: Metadata = {
  title: "Products",
  description: "Channel letters, back-lit signs, directional signage, non-illuminated letters, and graphics.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <p className="text-sm font-medium text-amber-400">What we make</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Products</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          From illuminated channel letters and lightboxes to directional and safety signs — we design and fabricate signage for every application.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {productCategories.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
