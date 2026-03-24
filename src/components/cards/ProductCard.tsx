import Image from "next/image";
import type { ProductCategory } from "@/types";

interface ProductCardProps {
  product: ProductCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      id={product.slug}
      className="group scroll-mt-24 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition-all hover:border-amber-500/50"
    >
      <div>
        <div className="relative aspect-[3/2] overflow-hidden bg-slate-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-white group-hover:text-amber-400">{product.name}</h3>
          <p className="mt-2 text-sm text-slate-400">{product.description}</p>
          {product.items && product.items.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-slate-500">
              {product.items.slice(0, 3).map((item) => (
                <li key={item}>• {item}</li>
              ))}
              {product.items.length > 3 && (
                <li className="text-amber-400/80">+{product.items.length - 3} more</li>
              )}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
