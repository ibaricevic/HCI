"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLastOrder } from "@/lib/orders";
import type { Order } from "@/lib/types";

const DELIVERY_LABELS: Record<Order["deliveryMethod"], string> = {
  delivery: "Home Delivery",
  pickup: "Farm Pickup",
};

const PAYMENT_LABELS: Record<Order["paymentMethod"], string> = {
  "cash-on-delivery": "Cash on Delivery",
  "card-demo": "Card (demo)",
};

export default function OrderConfirmationView() {
  const order = useLastOrder();

  if (!order) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-honey-brown/10 py-24 text-center">
        <p className="font-display text-xl font-semibold text-honey-brown">
          No recent order found
        </p>
        <p className="text-sm text-honey-brown-light/85">
          Looks like you haven&apos;t placed an order yet.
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

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="clip-hex flex h-16 w-16 items-center justify-center bg-honey-teal/30">
          <CheckCircle2 className="h-8 w-8 text-honey-teal-dark" aria-hidden="true" />
        </div>
        <h1 className="font-display text-3xl font-bold text-honey-brown sm:text-4xl">
          Thank you, {order.customer.name.split(" ")[0]}!
        </h1>
        <p className="text-honey-brown-light/90">
          Your order has been placed. A confirmation has been &ldquo;sent&rdquo; to{" "}
          {order.customer.email}.
        </p>
        <p className="rounded-full bg-honey-amber/15 px-4 py-1.5 text-sm font-semibold text-honey-brown">
          Order #{order.orderNumber}
        </p>
      </div>

      <div className="rounded-2xl border border-honey-brown/10 bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-honey-brown">Order Summary</h2>
        <ul className="mt-4 flex flex-col gap-3 border-b border-honey-brown/10 pb-4">
          {order.items.map((item) => (
            <li key={item.productId} className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-honey-cream-dark">
                <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium text-honey-brown">{item.name}</p>
                <p className="text-xs text-honey-brown-light/85">Qty {item.quantity}</p>
              </div>
              <span className="tabular-nums text-sm font-semibold text-honey-brown">
                €{(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-honey-brown-light/80">Subtotal</dt>
            <dd className="tabular-nums text-honey-brown">€{order.subtotal.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-honey-brown-light/80">Shipping</dt>
            <dd className="tabular-nums text-honey-brown">
              {order.shipping === 0 ? "Free" : `€${order.shipping.toFixed(2)}`}
            </dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-honey-brown/10 pt-2 font-display text-base font-semibold">
            <dt className="text-honey-brown">Total</dt>
            <dd className="tabular-nums text-honey-brown">€{order.total.toFixed(2)}</dd>
          </div>
        </dl>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-honey-brown/10 bg-white p-6">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-honey-brown-light/85">
            Delivery
          </h3>
          <p className="mt-2 text-sm font-medium text-honey-brown">
            {DELIVERY_LABELS[order.deliveryMethod]}
          </p>
          {order.shippingAddress && (
            <p className="mt-1 text-sm text-honey-brown-light/80">
              {order.shippingAddress.street}, {order.shippingAddress.postalCode}{" "}
              {order.shippingAddress.city}, {order.shippingAddress.country}
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-honey-brown/10 bg-white p-6">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-honey-brown-light/85">
            Payment
          </h3>
          <p className="mt-2 text-sm font-medium text-honey-brown">
            {PAYMENT_LABELS[order.paymentMethod]}
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        <Link
          href="/shop"
          className="rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
