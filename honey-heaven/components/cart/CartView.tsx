"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";

export default function CartView() {
  const { items, subtotal, isHydrated } = useCart();

  // Avoid flashing an "empty cart" state before localStorage has hydrated.
  if (!isHydrated) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-honey-brown/15 py-24 text-center">
        <div className="clip-hex flex h-16 w-16 items-center justify-center bg-honey-amber/15">
          <ShoppingBag className="h-7 w-7 text-honey-brown" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-honey-brown">
            Your cart is empty
          </p>
          <p className="mt-1 text-sm text-honey-brown-light/85">
            Looks like you haven&apos;t added any honey yet.
          </p>
        </div>
        <Link
          href="/shop"
          className="rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Browse the Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
      <div className="rounded-2xl border border-honey-brown/10 bg-white px-6 lg:col-span-2">
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <CartSummary subtotal={subtotal} />
      </div>
    </div>
  );
}
