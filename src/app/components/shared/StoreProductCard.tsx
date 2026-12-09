"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, Check, Heart, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StoreProduct } from "@/lib/demo-products";
import { useOptionalStore } from "@/lib/store-context";

export type StoreProductCardVariant = "featured" | "flash" | "horizontal";

export interface StoreProductCardProps {
  product: StoreProduct;
  variant?: StoreProductCardVariant;
  onAddToCart?: (product: StoreProduct) => void;
  onToggleWishlist?: (product: StoreProduct, wishlisted: boolean) => void;
  onBuyNow?: (product: StoreProduct) => void;
  className?: string;
}

const StoreProductCard = ({
  product,
  variant = "featured",
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
  className,
}: StoreProductCardProps) => {
  const router = useRouter();
  const store = useOptionalStore();

  const [localWishlisted, setLocalWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isWishlisted = store
    ? store.isWishlisted(product.id)
    : localWishlisted;

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) {
        clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const handleToggleWishlist = () => {
    const next = store ? store.toggleWishlist(product.id) : !localWishlisted;
    if (!store) {
      setLocalWishlisted(next);
    }
    onToggleWishlist?.(product, next);
  };

  const handleAddToCart = () => {
    store?.addToCart(product, 1, product.color);
    setJustAdded(true);
    onAddToCart?.(product);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1600);
  };

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product);
      return;
    }
    store?.addToCart(product, 1, product.color);
    router.push("/cart");
  };

  const formattedPrice = `$${product.price.toFixed(2)}`;
  const formattedRating = product.rating.toFixed(2);
  const isFlash = variant === "flash";
  const isHorizontal = variant === "horizontal";

  const authorBadge = (
    <p className="flex items-center gap-1 text-[0.75rem] text-[#666666]">
      <span className="truncate">By {product.author}</span>
      {product.authorVerified && (
        <BadgeCheck
          aria-hidden="true"
          className="size-3.5 shrink-0 text-[#7349E8]"
          strokeWidth={2}
        />
      )}
    </p>
  );

  const ratingBadge = (
    <span
      aria-label={`Rated ${formattedRating} out of 5`}
      className="inline-flex w-fit shrink-0 items-center gap-1 text-xs font-semibold text-[#1A1A1A] tabular-nums"
    >
      <Star
        aria-hidden="true"
        className="size-3.5 fill-[#FFA91D] text-[#FFA91D]"
      />
      {formattedRating}
    </span>
  );

  const wishlistButton = (
    <button
      type="button"
      onClick={handleToggleWishlist}
      aria-pressed={isWishlisted}
      aria-label={
        isWishlisted
          ? `Remove ${product.title} from wishlist`
          : `Add ${product.title} to wishlist`
      }
      className={cn(
        "flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
        isWishlisted
          ? "border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]"
          : "border-[#E2E2E2] bg-white text-[#222222] hover:border-[#BDBDBD] hover:bg-[#F7F7F7]"
      )}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-4", isWishlisted && "fill-current")}
        strokeWidth={1.75}
      />
    </button>
  );

  const compactActionRow = (
    <div className="flex items-center gap-2 pt-0.5">
      <button
        type="button"
        onClick={handleAddToCart}
        aria-label={
          justAdded
            ? `${product.title} added to cart`
            : `Add ${product.title} to cart`
        }
        className={cn(
          "flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
          justAdded
            ? "border-[#16A34A] bg-[#F0FDF4] text-[#15803D]"
            : "border-[#E2E2E2] bg-white text-[#222222] hover:border-[#BDBDBD] hover:bg-[#F7F7F7]"
        )}
      >
        {justAdded ? (
          <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
        ) : (
          <ShoppingCart
            aria-hidden="true"
            className="size-4"
            strokeWidth={1.75}
          />
        )}
      </button>

      {wishlistButton}

      <button
        type="button"
        onClick={handleBuyNow}
        className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-[#7349E8] bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#7349E8] transition-colors group-hover:bg-[#7349E8] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(115,73,232,0.26)] hover:border-[#6237DB] hover:bg-[#6237DB] hover:text-white focus-visible:bg-[#7349E8] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] motion-safe:active:scale-[0.98] cursor-pointer"
      >
        Buy Now
        <span className="sr-only"> — {product.title}</span>
      </button>
    </div>
  );

  if (isHorizontal) {
    return (
      <article
        className={cn(
          "group @container h-full rounded-[20px] border border-[#EFEFEF] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow] duration-200 hover:border-[#E2DCFB] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] sm:p-4",
          className
        )}
      >
        <div className="flex h-full flex-col gap-3.5 @[420px]:flex-row @[420px]:items-stretch @[420px]:gap-4 @[520px]:gap-5">
          {/* Left Product Image Stage */}
          <Link
            href={product.href}
            aria-label={product.title}
            className="relative block aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] @[420px]:aspect-square @[420px]:w-[152px] @[420px]:shrink-0 @[520px]:w-[172px]"
          >
            <Image
              src={product.image}
              alt=""
              fill
              loading="lazy"
              sizes="(max-width: 639px) calc(100vw - 4rem), 180px"
              className={cn(
                "block object-contain p-3.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105",
                product.blendWhite && "mix-blend-multiply"
              )}
            />
          </Link>

          {/* Right Product Info & Controls */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
            <div className="flex flex-col gap-1">
              <h3 className="line-clamp-1 text-[0.9375rem] leading-[1.35] font-bold text-[#141414] sm:text-base">
                <Link
                  href={product.href}
                  className="rounded-xs transition-colors hover:text-[#7349E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  {product.title}
                </Link>
              </h3>

              {authorBadge}

              <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-[1.5] text-pretty text-[#666666]">
                {product.description}
              </p>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#525252] sm:text-[0.8125rem]">
                  Price:{" "}
                  <span className="font-bold text-[#141414] tabular-nums">
                    {formattedPrice}
                  </span>
                </p>
                {ratingBadge}
              </div>
            </div>

            {compactActionRow}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group @container flex h-full flex-col justify-between border border-[#EFEFEF] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow] duration-200 hover:border-[#E2DCFB] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]",
        isFlash
          ? "gap-4 rounded-[22px] p-4 sm:p-5"
          : "gap-3.5 rounded-[20px] p-3.5 sm:p-4",
        className
      )}
    >
      {/* Product Image Stage */}
      <Link
        href={product.href}
        aria-label={product.title}
        className={cn(
          "relative block w-full overflow-hidden bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
          isFlash
            ? "aspect-[16/11] rounded-[16px]"
            : "aspect-[4/3] rounded-[14px]"
        )}
      >
        <Image
          src={product.image}
          alt=""
          fill
          loading="lazy"
          sizes={
            isFlash
              ? "(max-width: 639px) calc(100vw - 4rem), (max-width: 1023px) 44vw, 30vw"
              : "(max-width: 639px) calc(100vw - 4rem), (max-width: 1023px) 44vw, 22vw"
          }
          className={cn(
            "block object-contain p-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105",
            product.blendWhite && "mix-blend-multiply"
          )}
        />
      </Link>

      {/* Product Details */}
      {isFlash ? (
        <div className="flex flex-1 flex-col gap-1.5">
          {ratingBadge}

          <h3 className="line-clamp-1 text-base leading-[1.35] font-bold text-[#141414] sm:text-[1.0625rem]">
            <Link
              href={product.href}
              className="rounded-xs transition-colors hover:text-[#7349E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              {product.title}
            </Link>
          </h3>

          {authorBadge}

          <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-[1.55] text-pretty text-[#666666]">
            {product.description}
          </p>

          <p className="mt-auto pt-1 text-sm font-bold text-[#141414] tabular-nums sm:text-[0.9375rem]">
            Price: {formattedPrice}
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="line-clamp-1 text-[0.9375rem] leading-[1.35] font-bold text-[#141414] sm:text-base">
            <Link
              href={product.href}
              className="rounded-xs transition-colors hover:text-[#7349E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              {product.title}
            </Link>
          </h3>

          {authorBadge}

          <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#525252] sm:text-[0.8125rem]">
              Price:{" "}
              <span className="font-semibold text-[#141414] tabular-nums">
                {formattedPrice}
              </span>
            </p>
            {ratingBadge}
          </div>
        </div>
      )}

      {/* Action Controls */}
      {isFlash ? (
        compactActionRow
      ) : (
        <div className="flex flex-col gap-2 pt-0.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.8125rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                justAdded
                  ? "border-[#16A34A] bg-[#F0FDF4] text-[#15803D]"
                  : "border-[#E2E2E2] bg-white text-[#1A1A1A] hover:border-[#BDBDBD] hover:bg-[#F7F7F7]"
              )}
            >
              {justAdded ? (
                <>
                  <Check
                    aria-hidden="true"
                    className="size-3.5"
                    strokeWidth={2.5}
                  />
                  Added
                </>
              ) : (
                "Add to cart"
              )}
              <span className="sr-only"> — {product.title}</span>
            </button>

            {wishlistButton}
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-[#7349E8] bg-white px-5 py-2 text-sm font-semibold text-[#7349E8] transition-colors group-hover:bg-[#7349E8] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(115,73,232,0.26)] hover:border-[#6237DB] hover:bg-[#6237DB] hover:text-white focus-visible:bg-[#7349E8] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] motion-safe:active:scale-[0.98] cursor-pointer"
          >
            Buy Now
            <span className="sr-only"> — {product.title}</span>
          </button>
        </div>
      )}
    </article>
  );
};

export default StoreProductCard;
