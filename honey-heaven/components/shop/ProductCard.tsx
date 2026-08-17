"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/context/CartContext";
import type { Product, ProductBadge } from "@/lib/types";

const BADGE_STYLES: Record<ProductBadge, string> = {
  "Best Seller": "bg-honey-indigo text-white",
  "Limited Batch": "bg-honey-brown text-white",
  "Organic Certified": "bg-honey-teal-dark text-white",
  "New Harvest": "bg-honey-amber text-honey-brown",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, 1);
    toast.success(`${product.name} added to cart`, {
      description: `€${product.price.toFixed(2)} · ${product.weight}`,
    });
  }

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-honey-brown/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Stretched link: makes the whole card clickable while keeping the
          Add to Cart button (below) an independent, valid, clickable control. */}
      <Link
        href={`/shop/${product.slug}`}
        className="absolute inset-0 z-10"
        aria-label={product.name}
      />

      <div className="relative aspect-square w-full overflow-hidden bg-honey-cream-dark">
        <Image
          src={product.images[0]}
          alt={`Jar of ${product.name}${product.origin ? `, ${product.origin.toLowerCase()}` : ""}`}
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 78vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badges && product.badges.length > 0 && (
          <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
            {product.badges.map((badge) => (
              <Badge key={badge} className={BADGE_STYLES[badge]}>
                {badge}
              </Badge>
            ))}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-honey-brown">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="batch-stamp text-[11px] uppercase tracking-wide text-honey-brown-light/85">
          {product.weight}
        </p>
        <h3 className="font-display text-lg font-semibold leading-snug text-honey-brown">
          {product.name}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-honey-brown-light/90">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="tabular-nums font-display text-lg font-semibold text-honey-brown">
            €{product.price.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="relative z-20 flex items-center gap-1 rounded-full bg-honey-indigo px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-honey-indigo/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
