"use client";

import { useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, ShoppingBag, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { calculateCartSummary, formatPrice } from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";
import CheckoutOrderSidebar from "../shared/CheckoutOrderSidebar";
import PageBanner from "../shared/PageBanner";
import QuantityStepper from "../shared/QuantityStepper";
import SupportFeatures from "../shared/SupportFeatures";

const CartSection = () => {
  const router = useRouter();
  const {
    cartItems,
    appliedCoupon,
    shippingCost,
    termsAccepted,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const uid = useId();
  const termsCheckboxRef = useRef<HTMLInputElement | null>(null);
  const [termsError, setTermsError] = useState<string | null>(null);

  const summary = useMemo(
    () => calculateCartSummary(cartItems, appliedCoupon, shippingCost),
    [appliedCoupon, cartItems, shippingCost]
  );

  const handleClearCart = () => {
    clearCart();
    setTermsError(null);
  };

  const handleProceedToShipping = () => {
    if (cartItems.length === 0) return;

    if (!termsAccepted) {
      setTermsError(
        "Please agree to the Terms and Conditions, Privacy Policy, and Refund Policy to continue to shipping."
      );
      termsCheckboxRef.current?.focus();
      return;
    }

    setTermsError(null);
    router.push("/shipping");
  };

  return (
    <div className="bg-[#ECECEC]">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 pt-4 pb-14 sm:px-6 md:space-y-10 md:pt-6 lg:px-10 lg:pb-16">
        {/* Top Reusable Page Banner */}
        <PageBanner
          title="Cart Page"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Cart Page", href: "/cart" },
          ]}
        />

        {/* Main 2-Column Cart & Payment Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">
          {/* Left Panel: Shopping Cart */}
          <section
            aria-labelledby={`${uid}-shopping-cart-heading`}
            className="rounded-[24px] border border-white/90 bg-[#F5F5F5] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
          >
            {/* Header Row */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2
                id={`${uid}-shopping-cart-heading`}
                className="text-[1.125rem] font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.25rem]"
              >
                Shopping Cart
              </h2>
              <p className="text-xs font-medium text-[#525252] tabular-nums sm:text-sm">
                Total Cart Item:{" "}
                <span className="font-bold text-[#141414]">
                  {summary.totalItems}
                </span>
              </p>
            </div>

            {/* Cart Items or Empty State */}
            {cartItems.length > 0 ? (
              <ul className="space-y-3.5 sm:space-y-4">
                {cartItems.map((item) => {
                  const { product, quantity, selectedColor } = item;
                  const itemKey = `${product.id}-${selectedColor}`;
                  return (
                    <li
                      key={itemKey}
                      className="flex flex-col gap-4 rounded-[18px] border border-[#EFEFEF] bg-white p-3.5 transition-colors hover:border-[#E2E2E2] sm:flex-row sm:items-center sm:p-5"
                    >
                      {/* Thumbnail */}
                      <Link
                        href={product.href}
                        className="relative flex size-[84px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#F3F3F3] p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:size-[96px]"
                      >
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          loading="lazy"
                          sizes="96px"
                          className={cn(
                            "object-contain p-2 transition-transform duration-300 hover:scale-105",
                            product.blendWhite && "mix-blend-multiply"
                          )}
                        />
                      </Link>

                      {/* Item Info + Price / Quantity Controls */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
                        <div className="space-y-1">
                          <Link
                            href={product.href}
                            className="line-clamp-2 text-[0.9375rem] leading-snug font-bold text-[#141414] transition-colors hover:text-[#7349E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:text-base"
                          >
                            {product.title}
                          </Link>

                          <p className="flex items-center gap-1 text-xs text-[#666666]">
                            <span className="truncate">By {product.author}</span>
                            {product.authorVerified && (
                              <BadgeCheck
                                aria-hidden="true"
                                className="size-3.5 shrink-0 text-[#7349E8]"
                                strokeWidth={2}
                              />
                            )}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-[#666666]">
                            <span>
                              Color:{" "}
                              <strong className="font-semibold text-[#141414]">
                                {selectedColor}
                              </strong>
                            </span>
                            <span>
                              Stock Available:{" "}
                              <strong className="font-semibold text-[#141414] tabular-nums">
                                {product.stock}
                              </strong>
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <p className="text-[0.9375rem] font-bold text-[#141414] tabular-nums sm:text-base">
                            Price: {formatPrice(product.price)}
                          </p>

                          <div className="flex items-center gap-2.5 sm:gap-3">
                            <span className="text-xs font-medium text-[#666666]">
                              Quantity
                            </span>

                            <QuantityStepper
                              value={quantity}
                              min={1}
                              max={product.stock}
                              itemLabel={product.title}
                              size="sm"
                              onDecrement={() =>
                                updateCartQuantity(
                                  product.id,
                                  selectedColor,
                                  -1
                                )
                              }
                              onIncrement={() =>
                                updateCartQuantity(
                                  product.id,
                                  selectedColor,
                                  1
                                )
                              }
                            />

                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(product.id, selectedColor)
                              }
                              aria-label={`Remove ${product.title} from cart`}
                              className="inline-flex size-9 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] text-[#555555] transition-colors hover:border-[#E75756] hover:bg-[#FFF5F5] hover:text-[#E75756] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                            >
                              <Trash2
                                aria-hidden="true"
                                className="size-4"
                                strokeWidth={1.9}
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[18px] border border-dashed border-[#D8D8D8] bg-white px-6 py-12 text-center">
                <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-[#F5F5F5] text-[#7349E8]">
                  <ShoppingBag aria-hidden="true" className="size-6" />
                </div>
                <h3 className="text-base font-bold text-[#141414] sm:text-lg">
                  Your shopping cart is empty
                </h3>
                <p className="mt-1 max-w-sm text-sm text-[#666666]">
                  Explore our latest gadgets, electronics, and Black Friday
                  bundles to add items to your cart.
                </p>
                <Link
                  href="/products"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#7349E8] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  Browse All Products
                </Link>
              </div>
            )}

            {/* Bottom Cart Action Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#141414] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2B2B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:px-7"
              >
                Continue Shopping
              </Link>

              <button
                type="button"
                onClick={handleClearCart}
                disabled={cartItems.length === 0}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#E75756] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D64443] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-45 sm:px-7 cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </section>

          {/* Right Sidebar: Shared Coupon + Payment Details + Terms */}
          <CheckoutOrderSidebar
            onConfirm={handleProceedToShipping}
            confirmLabel="Confirm Order"
            termsError={termsError}
            onClearTermsError={() => setTermsError(null)}
            termsCheckboxRef={termsCheckboxRef}
          />
        </div>

        {/* Bottom Support Features Strip */}
        <SupportFeatures className="pt-4" />
      </div>
    </div>
  );
};

export default CartSection;
