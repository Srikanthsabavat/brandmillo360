import type { Metadata } from "next";
import { productCategories, productsIntro } from "@/lib/data/products";
import { ProductCard } from "@/components/cards/ProductCard";

export const metadata: Metadata = {
  title: "Products",
  description: productsIntro.description,
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="glass-panel mb-10 rounded-3xl p-7 sm:mb-12 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
          {productsIntro.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-5xl">{productsIntro.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {productsIntro.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-9 lg:grid-cols-3 lg:gap-10">
        {productCategories.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
