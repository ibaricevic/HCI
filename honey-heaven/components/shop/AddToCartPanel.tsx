"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/context/CartContext";
import type { Product } from "@/lib/types";

export default function AddToCartPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, quantity);
    toast.success(`${product.name} added to cart`, {
      description: `Qty ${quantity} · €${(product.price * quantity).toFixed(2)}`,
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-full border border-honey-brown/15">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="flex h-11 w-11 items-center justify-center text-honey-brown transition-colors hover:bg-honey-cream disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center text-sm font-semibold text-honey-brown" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
          disabled={quantity >= 20}
          aria-label="Increase quantity"
          className="flex h-11 w-11 items-center justify-center text-honey-brown transition-colors hover:bg-honey-cream disabled:opacity-40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className="flex-1 rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-honey-indigo/90 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
