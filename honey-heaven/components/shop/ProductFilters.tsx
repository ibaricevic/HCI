"use client";

import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import type { ProductCategory } from "@/lib/types";

export type CategoryFilter = ProductCategory | "all";
export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: "All",
  honey: "Honey",
  "bee-products": "Bee Products",
  "gift-sets": "Gift Sets",
};

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "name-asc": "Name: A to Z",
};

interface ProductFiltersProps {
  category: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  search: string;
  onSearchChange: (search: string) => void;
  resultCount: number;
}

export default function ProductFilters({
  category,
  onCategoryChange,
  sort,
  onSortChange,
  search,
  onSearchChange,
  resultCount,
}: ProductFiltersProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={category} onValueChange={(v) => onCategoryChange(v as CategoryFilter)}>
          <TabsList>
            {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((key) => (
              <TabsTrigger key={key} value={key}>
                {CATEGORY_LABELS[key]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-honey-brown-light/50"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full pl-9 sm:w-56"
            />
          </div>

          <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
            <SelectTrigger aria-label="Sort products" className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {SORT_LABELS[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="text-sm text-honey-brown-light/70">
        {resultCount} {resultCount === 1 ? "product" : "products"}
      </p>
    </div>
  );
}
