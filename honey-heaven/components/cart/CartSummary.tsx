import Link from "next/link";

const FLAT_SHIPPING_RATE = 4.9;
const FREE_SHIPPING_THRESHOLD = 50;

export function calculateShipping(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;
}

interface CartSummaryProps {
  subtotal: number;
  /** Override the computed shipping (e.g. checkout's pickup option = free). */
  shipping?: number;
  showCheckoutButton?: boolean;
  checkoutHref?: string;
  checkoutLabel?: string;
}

export default function CartSummary({
  subtotal,
  shipping,
  showCheckoutButton = true,
  checkoutHref = "/checkout",
  checkoutLabel = "Proceed to Checkout",
}: CartSummaryProps) {
  const resolvedShipping = shipping ?? calculateShipping(subtotal);
  const total = subtotal + resolvedShipping;
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="rounded-2xl border border-honey-brown/10 bg-white p-6">
      <h2 className="font-display text-lg font-semibold text-honey-brown">Order Summary</h2>

      {remainingForFreeShipping > 0 && subtotal > 0 && (
        <p className="mt-3 rounded-lg bg-honey-amber/15 px-3 py-2 text-xs text-honey-brown">
          Add <span className="tabular-nums">€{remainingForFreeShipping.toFixed(2)}</span> more for free shipping.
        </p>
      )}

      <dl className="mt-4 flex flex-col gap-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-honey-brown-light/80">Subtotal</dt>
          <dd className="tabular-nums font-medium text-honey-brown">€{subtotal.toFixed(2)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-honey-brown-light/80">Shipping</dt>
          <dd className="tabular-nums font-medium text-honey-brown">
            {resolvedShipping === 0 ? "Free" : `€${resolvedShipping.toFixed(2)}`}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-honey-brown/10 pt-4">
        <span className="font-display text-base font-semibold text-honey-brown">Total</span>
        <span className="tabular-nums font-display text-xl font-semibold text-honey-brown">
          €{total.toFixed(2)}
        </span>
      </div>

      {showCheckoutButton && (
        <Link
          href={checkoutHref}
          className="mt-6 block w-full rounded-full bg-honey-indigo px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-honey-indigo/90"
        >
          {checkoutLabel}
        </Link>
      )}
    </div>
  );
}
