import type { Metadata } from "next";
import { Suspense } from "react";
import ShopBrowser from "@/components/shop/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse our full range of raw honey, bee products and gift sets — filter by category, sort by price, or search for what you need.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-bold text-honey-brown sm:text-5xl">
          Shop
        </h1>
        <p className="mt-3 text-lg text-honey-brown-light/90">
          Raw honey, bee products and gift sets, harvested and packed by hand
          at our family apiary in Croatia.
        </p>
      </div>

      <div className="mt-10">
        <Suspense fallback={null}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
