import type { Metadata } from "next";
import CheckoutView from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order — contact details, delivery method and payment.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold text-honey-brown sm:text-5xl">
        Checkout
      </h1>
      <div className="mt-10">
        <CheckoutView />
      </div>
    </div>
  );
}
