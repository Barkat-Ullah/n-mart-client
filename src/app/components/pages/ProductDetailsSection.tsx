"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Check,
  Heart,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { StoreProduct } from "@/lib/demo-products";
import { formatPrice } from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";
import PageBanner from "../shared/PageBanner";
import QuantityStepper from "../shared/QuantityStepper";
import SectionHeader from "../shared/SectionHeader";
import StoreProductCard from "../shared/StoreProductCard";
import SupportFeatures from "../shared/SupportFeatures";

export interface ProductDetailsSectionProps {
  product: StoreProduct;
  relatedProducts: readonly StoreProduct[];
}

type DetailTabId = "description" | "specifications" | "reviews";

const DETAIL_TABS: readonly { readonly id: DetailTabId; readonly label: string }[] =
  [
    { id: "description", label: "Description" },
    { id: "specifications", label: "Specifications" },
    { id: "reviews", label: "Reviews" },
  ];

const GALLERY_VIEWS = [
  {
    id: "front",
    label: "Studio Front",
    imageClass: "scale-100",
    bgClass: "bg-[#F3F3F3]",
  },
  {
    id: "detail",
    label: "Close-Up Detail",
    imageClass: "scale-[1.16]",
    bgClass: "bg-[#F6F3FC]",
  },
  {
    id: "angle",
    label: "Profile Angle",
    imageClass: "scale-[1.06] -rotate-3",
    bgClass: "bg-[#FAF4F2]",
  },
  {
    id: "box",
    label: "Showcase View",
    imageClass: "scale-[0.92]",
    bgClass: "bg-[#F1F4F8]",
  },
] as const;

const AVAILABILITY_STYLES = {
  "In Stock": "bg-[#E9F8F0] text-[#177847] border-[#C9EEDB]",
  "Pre-Order": "bg-[#F1ECFD] text-[#5B32CE] border-[#DDD1FA]",
  Upcoming: "bg-[#FFF6E5] text-[#9A5B00] border-[#F4DFB4]",
} as const;

const ProductDetailsSection = ({
  product,
  relatedProducts,
}: ProductDetailsSectionProps) => {
  const router = useRouter();
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const uid = useId();

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] ?? product.color
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTabId>("description");
  const [justAdded, setJustAdded] = useState(false);

  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const wishlisted = isWishlisted(product.id);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) {
        clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const savingsPercent = useMemo(() => {
    if (!product.oldPrice || product.oldPrice <= product.price) return null;
    return Math.round(
      ((product.oldPrice - product.price) / product.oldPrice) * 100
    );
  }, [product.oldPrice, product.price]);

  const demoReviews = useMemo(
    () => [
      {
        id: `${product.id}-rev-1`,
        reviewer: "Rafiq Hasan",
        date: "2 weeks ago",
        rating: 5,
        comment: `Genuine ${product.brand} quality from ${product.author}. Packaging arrived sealed and the ${selectedColor} finish looks even cleaner in person.`,
      },
      {
        id: `${product.id}-rev-2`,
        reviewer: "Nadia Rahman",
        date: "1 month ago",
        rating: Math.max(4, Math.round(product.rating)),
        comment: `Exactly as described in the specifications. Delivery was quick and customer support answered my warranty question right away.`,
      },
      {
        id: `${product.id}-rev-3`,
        reviewer: "Tanvir Ahmed",
        date: "2 months ago",
        rating: 5,
        comment: `Great Black Friday value compared to other marketplaces. Very reliable build and smooth everyday performance.`,
      },
    ],
    [product.author, product.brand, product.id, product.rating, selectedColor]
  );

  const activeView = GALLERY_VIEWS[activeSlideIndex] ?? GALLERY_VIEWS[0];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setJustAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    router.push("/cart");
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % DETAIL_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + DETAIL_TABS.length) % DETAIL_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = DETAIL_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = DETAIL_TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabButtonRefs.current[nextIndex]?.focus();
    }
  };

  const filledStars = Math.round(product.rating);

  return (
    <div className="bg-[#ECECEC]">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 pt-4 pb-14 sm:px-6 md:space-y-10 md:pt-6 lg:px-10 lg:pb-16">
        {/* Top Reusable Page Banner */}
        <PageBanner
          title="Product Details"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/products" },
            { label: product.title, href: product.href },
          ]}
        />

        {/* Primary Product Showcase Card */}
        <section
          aria-labelledby={`${uid}-product-title`}
          className="rounded-[24px] border border-white/90 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7 lg:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Left Column: Image Stage + Thumbnail Selector */}
            <div>
              <div
                className={cn(
                  "relative aspect-[4/3] w-full overflow-hidden rounded-[20px] transition-colors duration-300",
                  activeView.bgClass
                )}
              >
                {/* Top Badges */}
                <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#141414] shadow-xs backdrop-blur-xs">
                    {product.category}
                  </span>

                  {savingsPercent !== null && (
                    <span className="rounded-full bg-[#7349E8] px-3 py-1 text-xs font-semibold text-white tabular-nums">
                      -{savingsPercent}% OFF
                    </span>
                  )}
                </div>

                <Image
                  src={product.image}
                  alt={`${product.imageAlt} — ${activeView.label}`}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1023px) calc(100vw - 4.5rem), 560px"
                  className={cn(
                    "object-contain p-7 transition-transform duration-300 sm:p-10",
                    activeView.imageClass,
                    product.blendWhite && "mix-blend-multiply"
                  )}
                />
              </div>

              {/* Thumbnail Strip */}
              <div
                role="group"
                aria-label="Product gallery views"
                className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-3.5"
              >
                {GALLERY_VIEWS.map((view, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-pressed={isActive}
                      aria-label={`Show ${view.label}`}
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden rounded-[14px] border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                        view.bgClass,
                        isActive
                          ? "border-[#7349E8] ring-2 ring-[#7349E8]/25"
                          : "border-[#E8E8E8] opacity-80 hover:border-[#C8B5FA] hover:opacity-100"
                      )}
                    >
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        loading="lazy"
                        sizes="130px"
                        className={cn(
                          "object-contain p-2",
                          view.imageClass,
                          product.blendWhite && "mix-blend-multiply"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Info, Author, Options, Purchase Actions */}
            <div className="flex flex-col">
              {/* Availability & SKU Row */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-3 py-1 font-semibold",
                    AVAILABILITY_STYLES[product.availability]
                  )}
                >
                  {product.availability}
                </span>
                <span className="font-medium text-[#666666]">
                  SKU:{" "}
                  <strong className="font-semibold text-[#141414]">
                    {product.sku}
                  </strong>
                </span>
                <span className="text-[#D4D4D4]" aria-hidden="true">
                  |
                </span>
                <Link
                  href={`/products?category=${encodeURIComponent(product.category)}`}
                  className="font-semibold text-[#7349E8] underline-offset-2 hover:underline"
                >
                  {product.category}
                </Link>
              </div>

              {/* Product Title */}
              <h2
                id={`${uid}-product-title`}
                className="mt-3 text-[1.375rem] leading-snug font-bold tracking-[-0.02em] text-balance text-[#141414] sm:text-[1.625rem] lg:text-[1.75rem]"
              >
                {product.title}
              </h2>

              {/* Author / Verified Seller Card */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#EFEFEF] bg-[#F8F8FA] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F1ECFD] text-[#7349E8]">
                    <Store aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-medium tracking-wide text-[#737373] uppercase">
                      Product Author / Seller
                    </p>
                    <p className="flex items-center gap-1 text-sm font-bold text-[#141414]">
                      <span className="truncate">{product.author}</span>
                      {product.authorVerified && (
                        <>
                          <BadgeCheck
                            aria-hidden="true"
                            className="size-4 shrink-0 text-[#7349E8]"
                          />
                          <span className="sr-only">Verified Seller</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/products?brand=${encodeURIComponent(product.brand)}`}
                  className="text-xs font-semibold whitespace-nowrap text-[#7349E8] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  View {product.brand} Store
                </Link>
              </div>

              {/* Rating & Brand Row */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
                <div
                  aria-label={`Rated ${product.rating.toFixed(2)} out of 5 based on ${product.reviewCount} reviews`}
                  className="inline-flex items-center gap-1.5"
                >
                  <span className="inline-flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((starIndex) => (
                      <Star
                        key={starIndex}
                        aria-hidden="true"
                        className={cn(
                          "size-4",
                          starIndex <= filledStars
                            ? "fill-[#FFA91D] text-[#FFA91D]"
                            : "fill-[#E5E5E5] text-[#E5E5E5]"
                        )}
                      />
                    ))}
                  </span>
                  <span className="font-bold text-[#141414] tabular-nums">
                    {product.rating.toFixed(2)}
                  </span>
                  <span className="text-[#666666] tabular-nums">
                    ({product.reviewCount} reviews)
                  </span>
                </div>

                <span className="text-[#D4D4D4]" aria-hidden="true">
                  •
                </span>

                <span className="text-[#666666]">
                  Brand:{" "}
                  <strong className="font-semibold text-[#141414]">
                    {product.brand}
                  </strong>
                </span>
              </div>

              {/* Price Row */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-[1.625rem] font-bold tracking-[-0.02em] text-[#141414] tabular-nums sm:text-[1.875rem]">
                  {formatPrice(product.price)}
                </span>

                {product.oldPrice && product.oldPrice > product.price && (
                  <span className="text-base font-medium text-[#8C8C8C] line-through tabular-nums">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}

                {savingsPercent !== null && (
                  <span className="rounded-full bg-[#F1ECFD] px-2.5 py-0.5 text-xs font-semibold text-[#5E35D1] tabular-nums">
                    Save {savingsPercent}%
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="mt-4 text-sm leading-relaxed text-pretty text-[#555555]">
                {product.description}
              </p>

              {/* Color Selector */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#666666] sm:text-sm">
                  Color:{" "}
                  <strong className="font-semibold text-[#141414]">
                    {selectedColor}
                  </strong>
                </p>

                <div
                  role="group"
                  aria-label="Choose color"
                  className="mt-2.5 flex flex-wrap gap-2"
                >
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-pressed={isSelected}
                        className={cn(
                          "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:text-sm cursor-pointer",
                          isSelected
                            ? "border-[#7349E8] bg-[#F1ECFD] text-[#4E28BF]"
                            : "border-[#E0E0E0] bg-white text-[#333333] hover:border-[#BDBDBD] hover:bg-[#FAFAFA]"
                        )}
                      >
                        {isSelected && (
                          <Check
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                            strokeWidth={2.5}
                          />
                        )}
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Stock Row */}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#525252]">
                    Quantity
                  </span>
                  <QuantityStepper
                    value={quantity}
                    min={1}
                    max={product.stock}
                    itemLabel={product.title}
                    size="md"
                    onDecrement={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    onIncrement={() =>
                      setQuantity((prev) => Math.min(product.stock, prev + 1))
                    }
                  />
                </div>

                <p className="text-xs text-[#666666] sm:text-sm">
                  Stock Available:{" "}
                  <strong className="font-semibold text-[#141414] tabular-nums">
                    {product.stock}
                  </strong>{" "}
                  units
                </p>
              </div>

              {/* Purchase Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#7349E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer sm:text-[0.9375rem]"
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={cn(
                    "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer sm:text-[0.9375rem]",
                    justAdded
                      ? "border-[#177847] bg-[#E9F8F0] text-[#177847]"
                      : "border-[#7349E8] bg-white text-[#7349E8] hover:bg-[#F5F1FF]"
                  )}
                >
                  {justAdded ? (
                    <>
                      <Check
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={2.5}
                      />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={2}
                      />
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={wishlisted}
                  aria-label={
                    wishlisted
                      ? `Remove ${product.title} from wishlist`
                      : `Add ${product.title} to wishlist`
                  }
                  className={cn(
                    "inline-flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                    wishlisted
                      ? "border-[#E11D48] bg-[#FFF1F2] text-[#E11D48]"
                      : "border-[#E0E0E0] bg-white text-[#4A4A4A] hover:border-[#BDBDBD] hover:text-[#141414]"
                  )}
                >
                  <Heart
                    aria-hidden="true"
                    className={cn("size-5", wishlisted && "fill-current")}
                    strokeWidth={1.9}
                  />
                </button>
              </div>

              <span aria-live="polite" className="sr-only">
                {justAdded
                  ? `Added ${quantity} ${product.title} (${selectedColor}) to cart.`
                  : ""}
              </span>

              {/* Trust Assurances */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#EFEFEF] pt-5 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl bg-[#F8F8F8] px-3 py-2.5">
                  <Truck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#7349E8]"
                  />
                  <span className="text-xs font-medium text-[#333333]">
                    Fast Express Delivery
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#F8F8F8] px-3 py-2.5">
                  <RotateCcw
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#7349E8]"
                  />
                  <span className="text-xs font-medium text-[#333333]">
                    7-Day Easy Return
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#F8F8F8] px-3 py-2.5">
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#7349E8]"
                  />
                  <span className="text-xs font-medium text-[#333333]">
                    Official Warranty
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Information Card: Description / Specifications / Reviews */}
        <section
          aria-label="Detailed product information"
          className="rounded-[24px] border border-white/90 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7"
        >
          <div
            role="tablist"
            aria-label="Product details tabs"
            className="flex flex-wrap gap-2 border-b border-[#ECECEC]"
          >
            {DETAIL_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              const tabId = `${uid}-tab-${tab.id}`;
              const panelId = `${uid}-panel-${tab.id}`;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[index] = el;
                  }}
                  id={tabId}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={panelId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "-mb-px inline-flex min-h-11 items-center border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer sm:px-5 sm:text-[0.9375rem]",
                    isSelected
                      ? "border-[#7349E8] text-[#7349E8]"
                      : "border-transparent text-[#666666] hover:text-[#141414]"
                  )}
                >
                  {tab.label}
                  {tab.id === "reviews" && (
                    <span className="ml-1.5 rounded-full bg-[#F3F3F3] px-2 py-0.5 text-xs font-semibold text-[#555555] tabular-nums">
                      {product.reviewCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Description Panel */}
          <div
            id={`${uid}-panel-description`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-description`}
            hidden={activeTab !== "description"}
            className="pt-5"
          >
            <h3 className="text-base font-bold text-[#141414] sm:text-lg">
              Product Overview
            </h3>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#525252]">
              {product.description} Curated and fulfilled by{" "}
              <strong className="font-semibold text-[#141414]">
                {product.author}
              </strong>
              , this {product.brand} {product.productType.toLowerCase()} comes
              backed by N-Com buyer protection and fast nationwide shipping.
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <li
                  key={spec.label}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F8F8F8] px-3.5 py-2.5 text-sm text-[#333333]"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#7349E8]"
                    strokeWidth={2.5}
                  />
                  <span>
                    <strong className="font-semibold text-[#141414]">
                      {spec.label}:
                    </strong>{" "}
                    {spec.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications Panel */}
          <div
            id={`${uid}-panel-specifications`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-specifications`}
            hidden={activeTab !== "specifications"}
            className="pt-5"
          >
            <div className="overflow-x-auto rounded-2xl border border-[#EFEFEF]">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Technical specifications for {product.title}
                </caption>
                <tbody className="divide-y divide-[#EFEFEF]">
                  <tr>
                    <th
                      scope="row"
                      className="w-1/3 bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      Product Author / Seller
                    </th>
                    <td className="px-4 py-3 text-[#141414]">
                      {product.author}
                      {product.authorVerified ? " (Verified)" : ""}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      Brand
                    </th>
                    <td className="px-4 py-3 text-[#141414]">{product.brand}</td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      Category
                    </th>
                    <td className="px-4 py-3 text-[#141414]">
                      {product.category}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      Product Type
                    </th>
                    <td className="px-4 py-3 text-[#141414]">
                      {product.productType}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      SKU
                    </th>
                    <td className="px-4 py-3 font-mono text-xs text-[#141414]">
                      {product.sku}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                    >
                      Available Colors
                    </th>
                    <td className="px-4 py-3 text-[#141414]">
                      {product.colors.join(", ")}
                    </td>
                  </tr>
                  {product.specs.map((spec) => (
                    <tr key={spec.label}>
                      <th
                        scope="row"
                        className="bg-[#FAFAFA] px-4 py-3 font-semibold text-[#333333]"
                      >
                        {spec.label}
                      </th>
                      <td className="px-4 py-3 text-[#141414]">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reviews Panel */}
          <div
            id={`${uid}-panel-reviews`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-reviews`}
            hidden={activeTab !== "reviews"}
            className="pt-5"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EFEFEF] bg-[#FAFAFA] p-5 text-center">
                <span className="text-4xl font-bold text-[#141414] tabular-nums">
                  {product.rating.toFixed(2)}
                </span>
                <div className="mt-2 inline-flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden="true"
                      className={cn(
                        "size-4",
                        starIndex <= filledStars
                          ? "fill-[#FFA91D] text-[#FFA91D]"
                          : "fill-[#E5E5E5] text-[#E5E5E5]"
                      )}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-[#666666] tabular-nums">
                  Based on {product.reviewCount} verified reviews
                </p>
              </div>

              <ul className="space-y-3.5">
                {demoReviews.map((review) => (
                  <li
                    key={review.id}
                    className="rounded-2xl border border-[#EFEFEF] bg-[#FAFAFA] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#141414]">
                          {review.reviewer}
                        </span>
                        <span className="rounded-full bg-[#E9F8F0] px-2 py-0.5 text-[0.6875rem] font-semibold text-[#177847]">
                          Verified Buyer
                        </span>
                      </div>
                      <span className="text-xs text-[#777777]">
                        {review.date}
                      </span>
                    </div>

                    <div
                      aria-label={`Rated ${review.rating} out of 5`}
                      className="mt-1.5 inline-flex items-center gap-0.5"
                    >
                      {[1, 2, 3, 4, 5].map((starIndex) => (
                        <Star
                          key={starIndex}
                          aria-hidden="true"
                          className={cn(
                            "size-3.5",
                            starIndex <= review.rating
                              ? "fill-[#FFA91D] text-[#FFA91D]"
                              : "fill-[#E5E5E5] text-[#E5E5E5]"
                          )}
                        />
                      ))}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                      {review.comment}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby={`${uid}-related-heading`}
            className="space-y-6"
          >
            <SectionHeader
              title="Related Products"
              headingId={`${uid}-related-heading`}
              actionLabel="All Products"
              actionHref="/products"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <StoreProductCard
                  key={item.id}
                  product={item}
                  variant="featured"
                />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Support Features Strip */}
        <SupportFeatures className="pt-4" />
      </div>
    </div>
  );
};

export default ProductDetailsSection;
