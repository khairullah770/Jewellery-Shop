"use client";

import { useMemo, useState } from "react";
import type { ProductItem } from "@/types";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "low-to-high", label: "Price low to high" },
  { value: "high-to-low", label: "Price high to low" },
] as const;

type SortValue = (typeof sortOptions)[number]["value"];

export function ShopBrowser({
  products,
  categories,
  subcategories,
}: {
  products: ProductItem[];
  categories: string[];
  subcategories: { name: string; category?: string }[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [sort, setSort] = useState<SortValue>("newest");
  const [maxPrice, setMaxPrice] = useState(5000);

  const availableSubcategories = useMemo(() => {
    if (category === "All") {
      return subcategories;
    }

    return subcategories.filter((item) => item.category === category);
  }, [category, subcategories]);

  const filtered = useMemo(() => {
    return [...products]
      .filter((product) => {
        const matchesQuery =
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = category === "All" || product.category === category;
        const matchesSubcategory = subcategory === "All" || product.subcategory === subcategory;
        const matchesPrice = product.price <= maxPrice;
        return matchesQuery && matchesCategory && matchesSubcategory && matchesPrice;
      })
      .sort((left, right) => {
        if (sort === "low-to-high") return left.price - right.price;
        if (sort === "high-to-low") return right.price - left.price;
        return right.createdAt && left.createdAt ? +new Date(right.createdAt) - +new Date(left.createdAt) : 0;
      });
  }, [category, maxPrice, products, query, sort, subcategory]);

  return (
    <div className="space-y-8">
      <div className="glass-panel grid gap-4 rounded-[28px] p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.6fr]">
        <Input
          placeholder="Search jewellery, materials, or collections"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm outline-none"
        >
          <option value="All">All categories</option>
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select
          value={subcategory}
          onChange={(event) => setSubcategory(event.target.value)}
          className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm outline-none"
        >
          <option value="All">All subcategories</option>
          {availableSubcategories.map((option) => (
            <option key={option.name} value={option.name}>
              {option.name}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortValue)}
          className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm outline-none"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="sm:col-span-2 lg:col-span-3">
          <div className="mb-2 flex items-center justify-between text-sm text-muted">
            <span>Price filter</span>
            <span>Up to ${maxPrice.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="500"
            max="6000"
            step="50"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="w-full accent-[var(--gold)]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{filtered.length} pieces found</p>
        <Button
          variant="ghost"
          size="sm"
          className="self-start sm:self-auto"
          onClick={() => {
            setQuery("");
            setCategory("All");
            setSubcategory("All");
            setSort("newest");
            setMaxPrice(5000);
          }}
        >
          Reset filters
        </Button>
      </div>

      {filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-[32px] p-12 text-center">
          <p className="text-lg font-semibold">No matching pieces found</p>
          <p className="mt-2 text-sm text-muted">Try widening the price range or clearing the search term.</p>
        </div>
      )}
    </div>
  );
}
