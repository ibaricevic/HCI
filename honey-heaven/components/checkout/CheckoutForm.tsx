"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import CartSummary, { calculateShipping } from "@/components/cart/CartSummary";
import { useCart } from "@/lib/context/CartContext";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validation/checkout";
import { generateOrderNumber, saveLastOrder } from "@/lib/orders";
import type { DeliveryMethod, Order, PaymentMethod } from "@/lib/types";

const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string; description: string }[] = [
  {
    value: "delivery",
    label: "Home Delivery",
    description: "Shipped to your address. Free over €50, otherwise €4.90.",
  },
  {
    value: "pickup",
    label: "Farm Pickup",
    description: "Collect your order at the apiary in Istria — free, no shipping charge.",
  },
];

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; description: string }[] = [
  {
    value: "cash-on-delivery",
    label: "Cash on Delivery",
    description: "Pay in cash when your order arrives or when you collect it.",
  },
  {
    value: "card-demo",
    label: "Card — demo only",
    description: "No real payment is processed. For demonstration purposes only.",
  },
];

export default function CheckoutForm() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      deliveryMethod: "delivery",
      street: "",
      city: "",
      postalCode: "",
      country: "Croatia",
      paymentMethod: "cash-on-delivery",
    },
  });

  const deliveryMethod = form.watch("deliveryMethod");
  const paymentMethod = form.watch("paymentMethod");
  const shipping = deliveryMethod === "pickup" ? 0 : calculateShipping(subtotal);

  function onSubmit(values: CheckoutFormValues) {
    setSubmitting(true);
    window.setTimeout(() => {
      const order: Order = {
        orderNumber: generateOrderNumber(),
        items,
        subtotal,
        shipping,
        total: subtotal + shipping,
        customer: { name: values.name, email: values.email, phone: values.phone || undefined },
        deliveryMethod: values.deliveryMethod,
        shippingAddress:
          values.deliveryMethod === "delivery"
            ? {
                street: values.street ?? "",
                city: values.city ?? "",
                postalCode: values.postalCode ?? "",
                country: values.country ?? "",
              }
            : undefined,
        paymentMethod: values.paymentMethod,
        createdAt: new Date().toISOString(),
      };

      saveLastOrder(order);
      clearCart();
      router.push("/order-confirmation");
    }, 700);
  }

  return (
    <Form {...form}>
      <form
        id="checkout-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <div className="flex flex-col gap-8 lg:col-span-2">
          {/* Contact details */}
          <section>
            <h2 className="font-display text-lg font-semibold text-honey-brown">
              Contact Details
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full name</FormLabel>
                    <FormControl>
                      <Input placeholder="Ana Kovačić" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Phone (optional)</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+385 91 234 5678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          {/* Delivery method */}
          <section>
            <h2 className="font-display text-lg font-semibold text-honey-brown">
              Delivery Method
            </h2>
            <FormField
              control={form.control}
              name="deliveryMethod"
              render={({ field }) => (
                <FormItem className="mt-4">
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      {DELIVERY_OPTIONS.map((option) => (
                        <label
                          key={option.value}
                          htmlFor={`delivery-${option.value}`}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                            field.value === option.value
                              ? "border-honey-indigo bg-honey-indigo/5"
                              : "border-honey-brown/10 hover:border-honey-brown/30"
                          }`}
                        >
                          <RadioGroupItem
                            value={option.value}
                            id={`delivery-${option.value}`}
                            className="mt-0.5"
                          />
                          <span>
                            <span className="block text-sm font-semibold text-honey-brown">
                              {option.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-honey-brown-light/85">
                              {option.description}
                            </span>
                          </span>
                        </label>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {deliveryMethod === "delivery" && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="street"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Street address</FormLabel>
                      <FormControl>
                        <Input placeholder="Ulica bana Jelačića 12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input placeholder="Zagreb" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Postal code</FormLabel>
                      <FormControl>
                        <Input placeholder="10000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <Input placeholder="Croatia" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </section>

          {/* Payment method */}
          <section>
            <h2 className="font-display text-lg font-semibold text-honey-brown">Payment</h2>
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem className="mt-4">
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      {PAYMENT_OPTIONS.map((option) => (
                        <label
                          key={option.value}
                          htmlFor={`payment-${option.value}`}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                            field.value === option.value
                              ? "border-honey-indigo bg-honey-indigo/5"
                              : "border-honey-brown/10 hover:border-honey-brown/30"
                          }`}
                        >
                          <RadioGroupItem
                            value={option.value}
                            id={`payment-${option.value}`}
                            className="mt-0.5"
                          />
                          <span>
                            <span className="block text-sm font-semibold text-honey-brown">
                              {option.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-honey-brown-light/85">
                              {option.description}
                            </span>
                          </span>
                        </label>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {paymentMethod === "card-demo" && (
              <p className="mt-3 rounded-lg bg-honey-amber/15 px-3 py-2 text-xs text-honey-brown">
                This is a demo checkout — no card details are collected and no real payment is
                processed.
              </p>
            )}
          </section>
        </div>

        {/* Order review */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-honey-brown/10 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-honey-brown">
              Order ({items.length} {items.length === 1 ? "item" : "items"})
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {items.map((item) => (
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
          </div>

          <CartSummary subtotal={subtotal} shipping={shipping} showCheckoutButton={false} />

          <button
            type="submit"
            form="checkout-form"
            disabled={submitting || items.length === 0}
            className="flex items-center justify-center gap-2 rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-honey-indigo/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {submitting ? "Placing Order…" : "Place Order"}
          </button>
        </div>
      </form>
    </Form>
  );
}
