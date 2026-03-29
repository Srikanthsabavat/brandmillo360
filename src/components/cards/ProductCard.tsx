import Image from "next/image";
import type { ProductCategory } from "@/types";

interface ProductCardProps {
  product: ProductCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const remote = product.image.startsWith("http");

  return (
    <article
      id={product.slug}
      className="group scroll-mt-24 flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/5 transition-all hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-500/10"
    >
      <div className="flex h-full flex-col">
        <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-slate-100">
          <Image
            src={product.image}
            alt={`Signage product: ${product.name}`}
            fill
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={remote}
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-amber-800">{product.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{product.description}</p>
          {product.items && product.items.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-slate-500">
              {product.items.slice(0, 3).map((item) => (
                <li key={item}>• {item}</li>
              ))}
              {product.items.length > 3 && (
                <li className="font-medium text-amber-700">+{product.items.length - 3} more</li>
              )}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
