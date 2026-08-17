import { PackageSearch } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import Reveal from "@/components/common/Reveal";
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
      <div className={`flex flex-col items-center gap-3 rounded-2xl border border-dashed border-honey-brown/15 py-20 text-center ${className}`}>
        <PackageSearch className="h-10 w-10 text-honey-brown-light/75" aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-honey-brown">No products found</p>
        <p className="max-w-xs text-sm text-honey-brown-light/85">
          Try a different search term or clear your filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}
    >
      {products.map((product, index) => (
        <Reveal key={product.id} delay={(index % 4) * 60}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
