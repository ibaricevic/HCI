import type { Metadata } from "next";
import OrderConfirmationView from "@/components/checkout/OrderConfirmationView";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Honey Heaven order has been placed.",
};

export default function OrderConfirmationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <OrderConfirmationView />
    </div>
  );
}
