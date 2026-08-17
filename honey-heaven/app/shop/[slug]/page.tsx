import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import ProductGallery from "@/components/shop/ProductGallery";
import AddToCartPanel from "@/components/shop/AddToCartPanel";
import ProductCarousel from "@/components/shop/ProductCarousel";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data/products";
import type { ProductBadge, ProductCategory } from "@/lib/types";

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  honey: "Honey",
  "bee-products": "Bee Products",
  "gift-sets": "Gift Sets",
};

const BADGE_STYLES: Record<ProductBadge, string> = {
  "Best Seller": "bg-honey-indigo text-white",
  "Limited Batch": "bg-honey-brown text-white",
  "Organic Certified": "bg-honey-teal-dark text-white",
  "New Harvest": "bg-honey-amber text-honey-brown",
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: `${product.name} — €${product.price.toFixed(2)}`,
    description: `${product.shortDescription} ${product.origin}.`,
    openGraph: {
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images.map((src) => `https://honey-heaven-xi.vercel.app${src}`),
    brand: { "@type": "Brand", name: "Honey Heaven" },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://honey-heaven-xi.vercel.app/shop/${product.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/shop">Shop</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/shop?category=${product.category}`}>
                {CATEGORY_LABELS[product.category]}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-5">
          {product.badges && product.badges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <Badge key={badge} className={BADGE_STYLES[badge]}>
                  {badge}
                </Badge>
              ))}
            </div>
          )}

          <h1 className="font-display text-3xl font-bold tracking-tight text-honey-brown sm:text-4xl">
            {product.name}
          </h1>

          <div className="flex items-center gap-3">
            <span className="tabular-nums font-display text-2xl font-semibold text-honey-brown">
              €{product.price.toFixed(2)}
            </span>
            <span className="batch-stamp text-sm text-honey-brown-light/85">{product.weight}</span>
          </div>

          <p className="text-base text-honey-brown-light/90">{product.shortDescription}</p>

          <div className="flex items-center gap-2 text-sm text-honey-brown-light/80">
            <MapPin className="h-4 w-4 shrink-0 text-honey-indigo" aria-hidden="true" />
            {product.origin}
          </div>

          <AddToCartPanel product={product} />

          <div className="mt-2 flex flex-col gap-4 border-t border-honey-brown/10 pt-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-honey-brown">
                Description
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-honey-brown-light/90">
                {product.longDescription}
              </p>
            </div>
            {product.nutrition && (
              <div>
                <h2 className="font-display text-lg font-semibold text-honey-brown">
                  Nutrition &amp; Usage
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-honey-brown-light/90">
                  {product.nutrition}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <ProductCarousel title="You may also like" products={related} />
        </div>
      )}
    </div>
  );
}
