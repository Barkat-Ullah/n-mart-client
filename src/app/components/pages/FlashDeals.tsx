"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_FLASH_DEAL_SECONDS,
  FLASH_DEAL_PRODUCTS,
  type StoreProduct,
} from "@/lib/demo-products";
import CountdownTimer from "../shared/CountdownTimer";
import SectionHeader from "../shared/SectionHeader";
import StoreProductCard from "../shared/StoreProductCard";

export interface FlashDealsProps {
  title?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  initialCountdownSeconds?: number;
  onCountdownExpire?: () => void;
  products?: readonly StoreProduct[];
  onAddToCart?: (product: StoreProduct) => void;
  onToggleWishlist?: (product: StoreProduct, wishlisted: boolean) => void;
  onBuyNow?: (product: StoreProduct) => void;
  className?: string;
}

const FlashDeals = ({
  title = "Flash Deals",
  actionLabel = "All Collection",
  actionHref = "/products?deal=flash",
  onActionClick,
  initialCountdownSeconds = DEFAULT_FLASH_DEAL_SECONDS,
  onCountdownExpire,
  products = FLASH_DEAL_PRODUCTS,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
  className,
}: FlashDealsProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#ECECEC] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        <SectionHeader
          title={title}
          headingId={headingId}
          actionLabel={actionLabel}
          actionHref={onActionClick ? undefined : actionHref}
          onActionClick={onActionClick}
          className="mb-6 md:mb-7 lg:mb-8"
        >
          <CountdownTimer
            initialSeconds={initialCountdownSeconds}
            onExpire={onCountdownExpire}
          />
        </SectionHeader>

        <ul
          role="list"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
              <StoreProductCard
                product={product}
                variant="flash"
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

export default FlashDeals;

