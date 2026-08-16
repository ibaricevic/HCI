import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutTeaser from "@/components/home/AboutTeaser";
import ProductCarousel from "@/components/shop/ProductCarousel";
import WhyOurHoney from "@/components/home/WhyOurHoney";
import HoneyFinderQuiz from "@/components/home/HoneyFinderQuiz";
import TestimonialCarousel from "@/components/home/TestimonialCarousel";
import BlogTeaser from "@/components/home/BlogTeaser";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import { getProductsByCollection } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Honey Heaven | Family Apiary in Croatia",
  description:
    "Raw honey, bee pollen, propolis and gift sets from a family-run apiary in Croatia. Shop bestsellers, take the Honey Finder quiz, and read our journal.",
};

export default function Home() {
  const bestsellers = getProductsByCollection("bestsellers");
  const giftSets = getProductsByCollection("gift-sets");
  const newHarvest = getProductsByCollection("new-harvest");

  return (
    <div>
      <Hero />
      <AboutTeaser />

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-4 sm:px-6 lg:px-8">
        <ProductCarousel
          title="Bestsellers"
          description="The jars our customers reorder most often."
          products={bestsellers}
          viewAllHref="/shop"
        />
        <ProductCarousel
          title="Gift Sets"
          description="Gift-wrapped and ready to give, no extra wrapping required."
          products={giftSets}
          viewAllHref="/shop?category=gift-sets"
        />
        <ProductCarousel
          title="New Harvest"
          description="Fresh off the latest bottling run, in limited quantities."
          products={newHarvest}
          viewAllHref="/shop"
        />
      </div>

      <div className="mt-16">
        <WhyOurHoney />
      </div>

      <HoneyFinderQuiz />
      <TestimonialCarousel />
      <BlogTeaser />
      <NewsletterSignup />
    </div>
  );
}
