"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductFilters, {
  type CategoryFilter,
  type SortOption,
} from "@/components/shop/ProductFilters";
import ProductGrid from "@/components/shop/ProductGrid";
import { products } from "@/lib/data/products";

function isCategoryFilter(value: string | null): value is CategoryFilter {
  return value === "honey" || value === "bee-products" || value === "gift-sets" || value === "all";
}

/** Owns filter/sort/search state for the shop page. Category stays synced to
 * the ?category= URL param so links like /shop?category=gift-sets work. */
export default function ShopBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const paramCategory = searchParams.get("category");
  const [category, setCategory] = useState<CategoryFilter>(
    isCategoryFilter(paramCategory) ? paramCategory : "all"
  );
  const [sort, setSort] = useState<SortOption>("featured");
  const [search, setSearch] = useState("");

  function handleCategoryChange(next: CategoryFilter) {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("category");
    else params.set("category", next);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    let list = products;

    if (category !== "all") {
      list = list.filter((product) => product.category === category);
    }

    const query = search.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.shortDescription.toLowerCase().includes(query)
      );
    }

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [category, search, sort]);

  return (
    <div>
      <ProductFilters
        category={category}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={setSort}
        search={search}
        onSearchChange={setSearch}
        resultCount={filteredProducts.length}
      />
      <ProductGrid products={filteredProducts} className="mt-8" />
    </div>
  );
}
