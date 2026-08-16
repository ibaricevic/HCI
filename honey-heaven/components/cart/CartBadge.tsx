"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";

/** Cart icon + item-count badge, meant for the navbar. Links to /cart. */
export default function CartBadge({ className = "" }: { className?: string }) {
  const { itemCount, isHydrated } = useCart();
  const count = isHydrated ? itemCount : 0;

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      className={`relative inline-flex items-center justify-center text-white hover:text-honey-dark transition-colors ${className}`}
    >
      <ShoppingBag className="h-6 w-6" aria-hidden="true" />
      {count > 0 && (
        <span
          className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-honey-indigo px-1 text-[10px] font-bold leading-none text-white"
          aria-hidden="true"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
