"use client";

import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  CheckCircle2,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { VALID_COUPONS } from "@/lib/demo-products";
import { calculateCartSummary, formatPrice } from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";
import PageBanner from "../shared/PageBanner";
import QuantityStepper from "../shared/QuantityStepper";
import SupportFeatures from "../shared/SupportFeatures";

interface ConfirmedOrder {
  readonly orderNumber: string;
  readonly itemCount: number;
  readonly grandTotal: number;
  readonly discount: number;
}

const CartSection = () => {
  const { cartItems, updateCartQuantity, removeFromCart, clearCart } =
    useStore();

  const uid = useId();
  const termsCheckboxRef = useRef<HTMLInputElement | null>(null);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const summary = useMemo(
    () => calculateCartSummary(cartItems, appliedCoupon),
    [appliedCoupon, cartItems]
  );

  const handleApplyCoupon = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = couponInput.trim().toUpperCase();

    if (!normalized) {
      setCouponMessage({
        type: "error",
        text: "Please enter a promo or coupon code.",
      });
      return;
    }

    const matched = VALID_COUPONS[normalized];
    if (!matched) {
      setCouponMessage({
        type: "error",
        text: `Code "${normalized}" is invalid. Try SAVE60, BLACKFRIDAY, or NCOM10.`,
      });
      return;
    }

    setAppliedCoupon(normalized);
    setCouponInput(normalized);
    setCouponMessage({
      type: "success",
      text: `Coupon applied: ${matched.label}`,
    });
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMessage(null);
  };

  const handleClearCart = () => {
    clearCart();
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMessage(null);
    setTermsError(null);
  };

  const handleConfirmOrder = () => {
    if (cartItems.length === 0) return;

    if (!termsAccepted) {
      setTermsError(
        "Please agree to the Terms and Conditions, Privacy Policy, and Refund Policy to confirm your order."
      );
      termsCheckboxRef.current?.focus();
      return;
    }

    setTermsError(null);
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setConfirmedOrder({
      orderNumber: `NCM-${randomCode}`,
      itemCount: summary.totalItems,
      grandTotal: summary.grandTotal,
      discount: summary.discount,
    });
    clearCart();
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMessage(null);
    setTermsAccepted(false);
  };

  const couponInputId = `${uid}-coupon`;
  const termsCheckboxId = `${uid}-terms`;
  const termsErrorId = `${uid}-terms-error`;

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

        {/* Order Confirmation Banner */}
        {confirmedOrder && (
          <section
            aria-live="polite"
            className="flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[#D8CCFA] bg-white p-5 shadow-[0_2px_12px_rgba(115,73,232,0.08)] sm:flex-row sm:items-center sm:p-6"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F1ECFD] text-[#7349E8]">
                <CheckCircle2 aria-hidden="true" className="size-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#141414] sm:text-lg">
                  Order Confirmed — {confirmedOrder.orderNumber}
                </h2>
                <p className="text-sm text-[#555555]">
                  Thank you for shopping with N-Com! Your order for{" "}
                  <strong className="font-semibold text-[#141414] tabular-nums">
                    {confirmedOrder.itemCount}{" "}
                    {confirmedOrder.itemCount === 1 ? "item" : "items"}
                  </strong>{" "}
                  totaling{" "}
                  <strong className="font-semibold text-[#141414] tabular-nums">
                    {formatPrice(confirmedOrder.grandTotal)}
                  </strong>{" "}
                  has been placed.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <Link
                href="/products"
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#7349E8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Shop More
              </Link>
              <button
                type="button"
                onClick={() => setConfirmedOrder(null)}
                aria-label="Dismiss order confirmation"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FAFAFA] text-[#555555] transition-colors hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </section>
        )}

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

          {/* Right Sidebar: Coupon + Payment Details + Terms */}
          <aside className="space-y-5 lg:sticky lg:top-[88px]">
            {/* Card 1: Use Coupon Code */}
            <section
              aria-labelledby={`${uid}-coupon-heading`}
              className="rounded-[22px] border border-white/90 bg-[#F5F5F5] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
            >
              <h2
                id={`${uid}-coupon-heading`}
                className="text-[1.125rem] font-bold tracking-[-0.015em] text-[#141414]"
              >
                Use Coupon Code
              </h2>
              <p className="mt-1 text-xs text-[#666666] sm:text-[0.8125rem]">
                Enter your coupon code if you have one.
              </p>

              <form onSubmit={handleApplyCoupon} className="mt-4 space-y-3">
                <div>
                  <label htmlFor={couponInputId} className="sr-only">
                    Promo or coupon code
                  </label>
                  <input
                    id={couponInputId}
                    type="text"
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value)}
                    placeholder="Promo / Coupon Code"
                    autoComplete="off"
                    className="min-h-11 w-full rounded-full border border-[#EBEBEB] bg-white px-4 py-2.5 text-base text-[#141414] placeholder:text-sm placeholder:text-[#9A9A9A] focus:border-[#7349E8] focus:outline-none sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#7349E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && summary.appliedCouponLabel && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#DDD1FA] bg-[#F1ECFD] px-3 py-2 text-xs font-medium text-[#522CC4]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Tag aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="truncate">
                      {summary.appliedCouponLabel}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    aria-label="Remove applied coupon"
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[#522CC4] transition-colors hover:bg-[#E2D6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </button>
                </div>
              )}

              {couponMessage && (
                <p
                  role={couponMessage.type === "error" ? "alert" : "status"}
                  className={cn(
                    "mt-2.5 text-xs font-medium",
                    couponMessage.type === "error"
                      ? "text-[#C93B3A]"
                      : "text-[#227A4B]"
                  )}
                >
                  {couponMessage.text}
                </p>
              )}

              <p className="mt-3 text-[0.75rem] text-[#777777]">
                Demo codes:{" "}
                <button
                  type="button"
                  onClick={() => setCouponInput("SAVE60")}
                  className="font-semibold text-[#5E35D1] underline-offset-2 hover:underline cursor-pointer"
                >
                  SAVE60
                </button>
                ,{" "}
                <button
                  type="button"
                  onClick={() => setCouponInput("BLACKFRIDAY")}
                  className="font-semibold text-[#5E35D1] underline-offset-2 hover:underline cursor-pointer"
                >
                  BLACKFRIDAY
                </button>
                ,{" "}
                <button
                  type="button"
                  onClick={() => setCouponInput("NCOM10")}
                  className="font-semibold text-[#5E35D1] underline-offset-2 hover:underline cursor-pointer"
                >
                  NCOM10
                </button>
              </p>
            </section>

            {/* Card 2: Payment Details */}
            <section
              aria-labelledby={`${uid}-payment-heading`}
              className="rounded-[22px] border border-white/90 bg-[#F5F5F5] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
            >
              <h2
                id={`${uid}-payment-heading`}
                className="text-[1.125rem] font-bold tracking-[-0.015em] text-[#141414]"
              >
                Payment Details
              </h2>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#666666]">Subtotal</dt>
                  <dd className="font-semibold text-[#141414] tabular-nums">
                    {formatPrice(summary.subtotal)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#666666]">Discount</dt>
                  <dd className="font-semibold text-[#141414] tabular-nums">
                    {summary.discount > 0
                      ? `-${formatPrice(summary.discount)}`
                      : formatPrice(0)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#666666]">Shipment cost</dt>
                  <dd className="font-semibold text-[#141414] tabular-nums">
                    {formatPrice(summary.shipping)}
                  </dd>
                </div>
              </dl>

              <div className="my-4 h-px bg-[#E4E4E4]" />

              <div className="flex items-center justify-between gap-4 text-sm sm:text-[0.9375rem]">
                <span className="font-semibold text-[#333333]">Grand total</span>
                <span className="text-base font-bold text-[#141414] tabular-nums">
                  {formatPrice(summary.grandTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirmOrder}
                disabled={cartItems.length === 0}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#7349E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                Confirm Order
              </button>
            </section>

            {/* Terms & Conditions Agreement */}
            <div className="px-1">
              <label
                htmlFor={termsCheckboxId}
                className="ncom-checkbox-label flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4A4A4A] select-none"
              >
                <input
                  ref={termsCheckboxRef}
                  id={termsCheckboxId}
                  type="checkbox"
                  checked={termsAccepted}
                  aria-invalid={termsError ? true : undefined}
                  aria-describedby={termsError ? termsErrorId : undefined}
                  onChange={(event) => {
                    setTermsAccepted(event.target.checked);
                    if (event.target.checked) {
                      setTermsError(null);
                    }
                  }}
                  className="ncom-checkbox mt-0.5 size-4 shrink-0 cursor-pointer rounded"
                />
                <span>
                  I have read and agree to the{" "}
                  <Link
                    href="/about"
                    className="font-semibold text-[#141414] underline-offset-2 hover:underline"
                  >
                    Terms and Conditions
                  </Link>
                  ,{" "}
                  <Link
                    href="/about"
                    className="font-semibold text-[#141414] underline-offset-2 hover:underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/about"
                    className="font-semibold text-[#141414] underline-offset-2 hover:underline"
                  >
                    Refund and Return Policy
                  </Link>
                </span>
              </label>

              {termsError && (
                <p
                  id={termsErrorId}
                  role="alert"
                  className="mt-2 text-xs font-medium text-[#C93B3A]"
                >
                  {termsError}
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* Bottom Support Features Strip */}
        <SupportFeatures className="pt-4" />
      </div>
    </div>
  );
};

export default CartSection;
