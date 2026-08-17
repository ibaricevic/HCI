import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the items in your cart before checking out.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
        Your Cart
      </h1>
      <div className="mt-10">
        <CartView />
      </div>
    </div>
  );
}
