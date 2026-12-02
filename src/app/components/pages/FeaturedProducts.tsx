"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import { FEATURED_PRODUCTS, type StoreProduct } from "@/lib/demo-products";
import SectionHeader from "../shared/SectionHeader";
import StoreProductCard from "../shared/StoreProductCard";

export interface FeaturedProductsProps {
  title?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  products?: readonly StoreProduct[];
  onAddToCart?: (product: StoreProduct) => void;
  onToggleWishlist?: (product: StoreProduct, wishlisted: boolean) => void;
  onBuyNow?: (product: StoreProduct) => void;
  className?: string;
}

const FeaturedProducts = ({
  title = "Featured Products",
  actionLabel = "All Collection",
  actionHref = "/products?featured=true",
  onActionClick,
  products = FEATURED_PRODUCTS,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
  className,
}: FeaturedProductsProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#F7F7F7] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        <SectionHeader
          title={title}
          headingId={headingId}
          actionLabel={actionLabel}
          actionHref={onActionClick ? undefined : actionHref}
          onActionClick={onActionClick}
          className="mb-6 md:mb-7 lg:mb-8"
        />

        <ul
          role="list"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
              <StoreProductCard
                product={product}
                variant="featured"
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onBuyNow={onBuyNow}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeaturedProducts;

