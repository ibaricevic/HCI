import type { Metadata } from "next";
import { Suspense } from "react";
import ShopBrowser from "@/components/shop/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop Raw Honey, Bee Products & Gift Sets",
  description:
    "Browse our full range of raw honey, bee products and gift sets — filter by category, sort by price, or search for what you need. Hand-harvested in Croatia, shipped across the EU.",
};

export default function ShopPage() {
  return (
    <div>
      <div className="honeycomb-bg border-b border-honey-brown/10 bg-honey-cream-dark">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
              Shop the harvest
            </h1>
            <p className="mt-3 text-lg text-honey-brown-light/90">
              Raw honey, bee products and gift sets, harvested and packed by hand
              at our family apiary in Croatia.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense fallback={null}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
