import { PackageSearch } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/lib/types";

export default function ProductGrid({
  products,
  className = "",
}: {
  products: Product[];
  className?: string;
}) {
  if (products.length === 0) {
    return (
      <div className={`flex flex-col items-center gap-3 rounded-2xl border border-dashed border-honey-cream-dark py-20 text-center ${className}`}>
        <PackageSearch className="h-10 w-10 text-honey-brown-light/40" aria-hidden="true" />
        <p className="font-serif text-lg font-semibold text-honey-brown">No products found</p>
        <p className="max-w-xs text-sm text-honey-brown-light/70">
          Try a different search term or clear your filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
