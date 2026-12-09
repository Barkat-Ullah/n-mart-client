"use client";

import { useId, useMemo, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ALL_CATALOG_PRODUCTS,
  SIDEBAR_AVAILABILITIES,
  SIDEBAR_BRANDS,
  SIDEBAR_PRODUCT_TYPES,
  type ProductAvailability,
  type StoreProduct,
} from "@/lib/demo-products";
import {
  filterAndSortProducts,
  formatPrice,
  paginateItems,
  type ProductSortOption,
} from "@/lib/product-utils";
import { CATEGORY_ITEMS } from "./Category";
import CategoryCard from "../shared/CategoryCard";
import PageBanner from "../shared/PageBanner";
import StoreProductCard from "../shared/StoreProductCard";
import SupportFeatures from "../shared/SupportFeatures";

export interface AllProductsSectionProps {
  products?: readonly StoreProduct[];
}

const MAX_CATALOG_PRICE = 1200;
const ITEMS_PER_PAGE = 9;
const COLLECTION_PAGE_SIZE = 6;
const RATING_OPTIONS = [5, 4, 3, 2, 1] as const;

interface AllProductsContentProps {
  products: readonly StoreProduct[];
  initialCategory: string | null;
  initialQuery: string;
  initialBrand: string | null;
}

const AllProductsContent = ({
  products,
  initialCategory,
  initialQuery,
  initialBrand,
}: AllProductsContentProps) => {
  const uid = useId();

  const matchedSidebarBrand = initialBrand
    ? SIDEBAR_BRANDS.find(
        (b) => b.toLowerCase() === initialBrand.toLowerCase()
      ) ?? null
    : null;

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState(
    initialQuery || (!matchedSidebarBrand && initialBrand ? initialBrand : "")
  );
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() =>
    matchedSidebarBrand ? [matchedSidebarBrand] : []
  );
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedAvailabilities, setSelectedAvailabilities] = useState<
    ProductAvailability[]
  >([]);
  const [sortBy, setSortBy] = useState<ProductSortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [collectionOffset, setCollectionOffset] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const brand of SIDEBAR_BRANDS) {
      counts[brand] = products.filter((p) => p.brand === brand).length;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        query: searchQuery,
        category: selectedCategory,
        minPrice,
        maxPrice,
        productTypes: selectedTypes,
        brands: selectedBrands,
        minRating,
        availabilities: selectedAvailabilities,
        sortBy,
      }),
    [
      maxPrice,
      minPrice,
      minRating,
      products,
      searchQuery,
      selectedAvailabilities,
      selectedBrands,
      selectedCategory,
      selectedTypes,
      sortBy,
    ]
  );

  const paginated = useMemo(
    () => paginateItems(filteredProducts, currentPage, ITEMS_PER_PAGE),
    [currentPage, filteredProducts]
  );

  const visibleCollections = useMemo(() => {
    const start = collectionOffset;
    const slice = CATEGORY_ITEMS.slice(start, start + COLLECTION_PAGE_SIZE);
    if (slice.length < COLLECTION_PAGE_SIZE) {
      return [
        ...slice,
        ...CATEGORY_ITEMS.slice(0, COLLECTION_PAGE_SIZE - slice.length),
      ];
    }
    return slice;
  }, [collectionOffset]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    (minPrice > 0 || maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    selectedTypes.length +
    selectedBrands.length +
    (minRating !== null ? 1 : 0) +
    selectedAvailabilities.length;

  const toggleListItem = <T extends string>(
    list: readonly T[],
    value: T,
    setter: (next: T[]) => void
  ) => {
    const exists = list.includes(value);
    setter(exists ? list.filter((item) => item !== value) : [...list, value]);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategory(null);
    setSearchQuery("");
    setMinPrice(0);
    setMaxPrice(MAX_CATALOG_PRICE);
    setSelectedTypes([]);
    setSelectedBrands([]);
    setMinRating(null);
    setSelectedAvailabilities([]);
    setSortBy("featured");
    setCurrentPage(1);
  };

  const handleCollectionStep = (delta: number) => {
    setCollectionOffset(
      (prev) =>
        (prev + delta + CATEGORY_ITEMS.length) % CATEGORY_ITEMS.length
    );
  };

  const sliderStyle = {
    "--attr-min": 0,
    "--attr-max": MAX_CATALOG_PRICE,
    "--control-value": maxPrice,
  } as CSSProperties;

  const filterSidebarContent = (
    <div className="space-y-6">
      {/* Filter By Price */}
      <div>
        <h2 className="text-[0.9375rem] font-bold text-[#141414]">
          Filter By Price
        </h2>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={`${uid}-min-price`} className="sr-only">
              Minimum price
            </label>
            <input
              id={`${uid}-min-price`}
              type="number"
              min={0}
              max={maxPrice}
              value={minPrice}
              onChange={(e) => {
                const val = Math.max(
                  0,
                  Math.min(Number(e.target.value) || 0, maxPrice)
                );
                setMinPrice(val);
                setCurrentPage(1);
              }}
              placeholder="Min"
              className="min-h-10 w-full rounded-lg border border-[#E2E2E2] bg-white px-3 py-1.5 text-sm text-[#141414] tabular-nums placeholder:text-[#767676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            />
          </div>

          <div>
            <label htmlFor={`${uid}-max-price`} className="sr-only">
              Maximum price
            </label>
            <input
              id={`${uid}-max-price`}
              type="number"
              min={minPrice}
              max={MAX_CATALOG_PRICE}
              value={maxPrice}
              onChange={(e) => {
                const val = Math.max(
                  minPrice,
                  Math.min(
                    Number(e.target.value) || MAX_CATALOG_PRICE,
                    MAX_CATALOG_PRICE
                  )
                );
                setMaxPrice(val);
                setCurrentPage(1);
              }}
              placeholder="Max"
              className="min-h-10 w-full rounded-lg border border-[#E2E2E2] bg-white px-3 py-1.5 text-sm text-[#141414] tabular-nums placeholder:text-[#767676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            />
          </div>
        </div>

        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-[#525252] tabular-nums">
            <label htmlFor={`${uid}-price-slider`}>
              Up to {formatPrice(maxPrice)}
            </label>
            <span>{formatPrice(MAX_CATALOG_PRICE)}</span>
          </div>
          <input
            id={`${uid}-price-slider`}
            type="range"
            min={0}
            max={MAX_CATALOG_PRICE}
            step={10}
            value={maxPrice}
            aria-valuetext={`Maximum price ${formatPrice(maxPrice)}`}
            style={sliderStyle}
            onChange={(e) => {
              const nextMax = Math.max(minPrice, Number(e.target.value));
              setMaxPrice(nextMax);
              setCurrentPage(1);
            }}
            className="ncom-range-slider"
          />
        </div>
      </div>

      {/* Product Types */}
      <fieldset className="border-t border-[#EFEFEF] pt-5">
        <legend className="text-[0.9375rem] font-bold text-[#141414]">
          Product Types
        </legend>
        <ul role="list" className="mt-3 space-y-2">
          {SIDEBAR_PRODUCT_TYPES.map((type) => {
            const checked = selectedTypes.includes(type);
            const checkboxId = `${uid}-type-${type.replace(/\W+/g, "-").toLowerCase()}`;
            return (
              <li key={type}>
                <label
                  htmlFor={checkboxId}
                  className="ncom-checkbox-label flex min-h-7 cursor-pointer items-center gap-2.5 text-sm text-[#4A4A4A] transition-colors hover:text-[#141414]"
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleListItem(selectedTypes, type, setSelectedTypes)
                    }
                    className="ncom-checkbox size-4 rounded border-[#CCCCCC]"
                  />
                  <span>{type}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* Brand */}
      <fieldset className="border-t border-[#EFEFEF] pt-5">
        <legend className="text-[0.9375rem] font-bold text-[#141414]">
          Brand
        </legend>
        <ul role="list" className="mt-3 space-y-2">
          {SIDEBAR_BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            const checkboxId = `${uid}-brand-${brand.toLowerCase()}`;
            return (
              <li key={brand}>
                <label
                  htmlFor={checkboxId}
                  className="ncom-checkbox-label flex min-h-7 cursor-pointer items-center gap-2.5 text-sm text-[#4A4A4A] transition-colors hover:text-[#141414]"
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleListItem(selectedBrands, brand, setSelectedBrands)
                    }
                    className="ncom-checkbox size-4 rounded border-[#CCCCCC]"
                  />
                  <span className="tabular-nums">
                    {brand}{" "}
                    <span className="text-xs text-[#767676]">
                      ({brandCounts[brand] ?? 0})
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* Rating */}
      <fieldset className="border-t border-[#EFEFEF] pt-5">
        <legend className="text-[0.9375rem] font-bold text-[#141414]">
          Rating
        </legend>
        <ul role="list" className="mt-3 space-y-2">
          {RATING_OPTIONS.map((ratingValue) => {
            const checked = minRating === ratingValue;
            const checkboxId = `${uid}-rating-${ratingValue}`;
            return (
              <li key={ratingValue}>
                <label
                  htmlFor={checkboxId}
                  className="ncom-checkbox-label flex min-h-7 cursor-pointer items-center gap-2.5 text-sm text-[#4A4A4A] transition-colors hover:text-[#141414]"
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      setMinRating(checked ? null : ratingValue);
                      setCurrentPage(1);
                    }}
                    className="ncom-checkbox size-4 rounded border-[#CCCCCC]"
                  />
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <span className="w-8 text-xs font-semibold text-[#1A1A1A]">
                      {ratingValue.toFixed(2)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-0.5"
                    >
                      {Array.from({ length: 5 }, (_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={cn(
                            "size-3.5",
                            starIdx < ratingValue
                              ? "fill-[#FFA91D] text-[#FFA91D]"
                              : "fill-[#E5E5E5] text-[#E5E5E5]"
                          )}
                        />
                      ))}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* Availability */}
      <fieldset className="border-t border-[#EFEFEF] pt-5">
        <legend className="text-[0.9375rem] font-bold text-[#141414]">
          Availability
        </legend>
        <ul role="list" className="mt-3 space-y-2">
          {SIDEBAR_AVAILABILITIES.map((availability) => {
            const checked = selectedAvailabilities.includes(availability);
            const checkboxId = `${uid}-avail-${availability.replace(/\W+/g, "-").toLowerCase()}`;
            return (
              <li key={availability}>
                <label
                  htmlFor={checkboxId}
                  className="ncom-checkbox-label flex min-h-7 cursor-pointer items-center gap-2.5 text-sm text-[#4A4A4A] transition-colors hover:text-[#141414]"
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleListItem(
                        selectedAvailabilities,
                        availability,
                        setSelectedAvailabilities
                      )
                    }
                    className="ncom-checkbox size-4 rounded border-[#CCCCCC]"
                  />
                  <span>{availability}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </div>
  );

  return (
    <div className="w-full bg-[#ECECEC] font-sans text-[#141414]">
      <div className="mx-auto w-full max-w-[1360px] space-y-8 px-4 pt-4 pb-14 sm:px-6 md:space-y-10 md:pt-6 lg:px-10 lg:pb-16">
        {/* Shared Page Header Banner */}
        <PageBanner
          title="All Products"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/products" },
          ]}
        />

        {/* Featured Collection Strip */}
        <section aria-labelledby={`${uid}-featured-collection`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
            <h2
              id={`${uid}-featured-collection`}
              className="text-lg leading-tight font-bold tracking-[-0.02em] text-[#141414] sm:text-xl"
            >
              Featured Collection
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCollectionStep(-2)}
                className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/70 px-4 py-1.5 text-xs font-semibold text-[#525252] transition-colors hover:border-[#BDBDBD] hover:bg-white hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => handleCollectionStep(2)}
                className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#D4D4D4] bg-white px-4 py-1.5 text-xs font-semibold text-[#141414] shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>

          <ul
            role="list"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 lg:gap-4"
          >
            {visibleCollections.map((cat) => {
              const isActive =
                selectedCategory?.toLowerCase() === cat.slug.toLowerCase() ||
                selectedCategory?.toLowerCase() === cat.name.toLowerCase();

              return (
                <li key={cat.id} className="min-w-0">
                  <CategoryCard
                    name={cat.name}
                    image={cat.image}
                    onClick={() => {
                      setSelectedCategory(isActive ? null : cat.name);
                      setCurrentPage(1);
                    }}
                    className={cn(
                      isActive &&
                        "border-[#7349E8] bg-white ring-2 ring-[#7349E8]/25"
                    )}
                  />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Main Filter Sidebar + Product Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[276px_minmax(0,1fr)]">
          {/* Mobile Filter Toggle */}
          <div className="flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              aria-expanded={mobileFiltersOpen}
              aria-controls={`${uid}-mobile-filters`}
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-4 py-2 text-sm font-semibold text-[#141414] shadow-[0_1px_4px_rgba(0,0,0,0.03)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#7349E8] px-1.5 text-[0.6875rem] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex min-h-9 items-center rounded-full bg-[#141414] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Clear Filter
              </button>
            )}
          </div>

          {/* Mobile Collapsible Filter Panel */}
          {mobileFiltersOpen && (
            <aside
              id={`${uid}-mobile-filters`}
              aria-label="Product filters"
              className="rounded-[22px] border border-[#EFEFEF] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#EFEFEF] pb-3">
                <span className="text-sm font-bold text-[#141414]">
                  Filter Products
                </span>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex min-h-8 min-w-8 items-center justify-center rounded-full text-[#525252] hover:bg-[#F3F3F3] cursor-pointer"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
              {filterSidebarContent}
            </aside>
          )}

          {/* Desktop Filter Sidebar */}
          <aside
            aria-label="Product filters"
            className="hidden rounded-[22px] border border-[#EFEFEF] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:sticky lg:top-24 lg:block"
          >
            {filterSidebarContent}
          </aside>

          {/* Products Column */}
          <div className="min-w-0 space-y-5">
            {/* Toolbar: Product Count, Clear Filter, Sort Select, Grid/List Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm font-bold text-[#141414] tabular-nums"
                >
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Product" : "Products"}
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  disabled={activeFilterCount === 0}
                  className={cn(
                    "inline-flex min-h-8 items-center justify-center rounded-full px-3.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                    activeFilterCount > 0
                      ? "bg-[#141414] text-white hover:bg-[#333333] cursor-pointer"
                      : "bg-[#141414]/85 text-white/90 hover:bg-[#141414] cursor-pointer"
                  )}
                >
                  Clear Filter
                </button>

                {selectedCategory && (
                  <span className="inline-flex min-h-7 items-center gap-1 rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-semibold text-[#5B21B6]">
                    {selectedCategory}
                    <button
                      type="button"
                      aria-label={`Remove ${selectedCategory} filter`}
                      onClick={() => {
                        setSelectedCategory(null);
                        setCurrentPage(1);
                      }}
                      className="rounded-full p-0.5 hover:bg-[#7349E8]/15 cursor-pointer"
                    >
                      <X aria-hidden="true" className="size-3" />
                    </button>
                  </span>
                )}

                {searchQuery.trim() && (
                  <span className="inline-flex min-h-7 items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#141414]">
                    Search: &ldquo;{searchQuery}&rdquo;
                    <button
                      type="button"
                      aria-label="Clear search query"
                      onClick={() => {
                        setSearchQuery("");
                        setCurrentPage(1);
                      }}
                      className="rounded-full p-0.5 hover:bg-black/5 cursor-pointer"
                    >
                      <X aria-hidden="true" className="size-3" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#DCDCDC] bg-white px-3.5 py-1.5 text-xs sm:text-[0.8125rem]">
                  <label
                    htmlFor={`${uid}-sort`}
                    className="whitespace-nowrap text-[#666666]"
                  >
                    Sort by:
                  </label>
                  <select
                    id={`${uid}-sort`}
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as ProductSortOption);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent font-semibold text-[#141414] focus-visible:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured Item</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Top Rated</option>
                    <option value="title-asc">Name: A to Z</option>
                  </select>
                </div>

                <div
                  role="group"
                  aria-label="Product layout view"
                  className="flex items-center gap-1.5"
                >
                  <button
                    type="button"
                    aria-label="Grid view"
                    aria-pressed={viewMode === "grid"}
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "flex min-h-10 min-w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                      viewMode === "grid"
                        ? "border-[#141414] bg-[#141414] text-white"
                        : "border-[#DCDCDC] bg-white text-[#525252] hover:text-[#141414]"
                    )}
                  >
                    <LayoutGrid aria-hidden="true" className="size-4" />
                  </button>

                  <button
                    type="button"
                    aria-label="List view"
                    aria-pressed={viewMode === "list"}
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "flex min-h-10 min-w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                      viewMode === "list"
                        ? "border-[#141414] bg-[#141414] text-white"
                        : "border-[#DCDCDC] bg-white text-[#525252] hover:text-[#141414]"
                    )}
                  >
                    <List aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Results */}
            {paginated.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[22px] border border-[#EFEFEF] bg-white px-6 py-16 text-center">
                <p className="text-base font-bold text-[#141414]">
                  No products match your current filters
                </p>
                <p className="mt-1.5 max-w-[360px] text-sm text-[#666666]">
                  Try adjusting your price range, clearing a brand filter, or
                  viewing all products.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#7349E8] px-7 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <ul
                role="list"
                className={cn(
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-5"
                    : "grid grid-cols-1 gap-4"
                )}
              >
                {paginated.items.map((product) => (
                  <li key={product.id} className="min-w-0">
                    <StoreProductCard
                      product={product}
                      variant={viewMode === "grid" ? "featured" : "horizontal"}
                    />
                  </li>
                ))}
              </ul>
            )}

            {/* Pagination */}
            {paginated.totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="flex items-center justify-center gap-1.5 pt-3"
              >
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={paginated.currentPage <= 1}
                  onClick={() =>
                    setCurrentPage((p) => Math.max(1, p - 1))
                  }
                  className="flex min-h-9 min-w-9 items-center justify-center rounded-full border border-transparent text-[#525252] transition-colors hover:bg-white hover:text-[#141414] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>

                {Array.from(
                  { length: paginated.totalPages },
                  (_, idx) => idx + 1
                ).map((pageNum) => {
                  const isCurrent = pageNum === paginated.currentPage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      aria-label={`Page ${pageNum}`}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setCurrentPage(pageNum)}
                      className={cn(
                        "flex min-h-9 min-w-9 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                        isCurrent
                          ? "bg-[#141414] text-white"
                          : "text-[#525252] hover:bg-white hover:text-[#141414]"
                      )}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-label="Next page"
                  disabled={paginated.currentPage >= paginated.totalPages}
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.min(paginated.totalPages, p + 1)
                    )
                  }
                  className="flex min-h-9 min-w-9 items-center justify-center rounded-full border border-transparent text-[#525252] transition-colors hover:bg-white hover:text-[#141414] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </nav>
            )}
          </div>
        </div>

        {/* Shared Support Info Strip */}
        <SupportFeatures className="pt-4" />
      </div>
    </div>
  );
};

const AllProductsSection = ({
  products = ALL_CATALOG_PRODUCTS,
}: AllProductsSectionProps) => {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  return (
    <AllProductsContent
      key={paramsKey}
      products={products}
      initialCategory={searchParams.get("category")}
      initialQuery={searchParams.get("q") ?? ""}
      initialBrand={searchParams.get("brand")}
    />
  );
};

export default AllProductsSection;
