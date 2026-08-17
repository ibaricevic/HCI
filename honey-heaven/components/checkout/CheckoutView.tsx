"use client";

import Link from "next/link";
import { useCart } from "@/lib/context/CartContext";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export default function CheckoutView() {
  const { items, isHydrated } = useCart();

  if (!isHydrated) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-honey-brown/10 py-24 text-center">
        <p className="font-display text-xl font-semibold text-honey-brown">
          Your cart is empty
        </p>
        <p className="text-sm text-honey-brown-light/85">
          Add something to your cart before checking out.
        </p>
        <Link
          href="/shop"
          className="rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Browse the Shop
        </Link>
      </div>
    );
  }

  return <CheckoutForm />;
}
