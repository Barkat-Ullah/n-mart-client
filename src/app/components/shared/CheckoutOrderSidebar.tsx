"use client";

import {
  useId,
  useMemo,
  useState,
  type FormEvent,
  type RefObject,
} from "react";
import Link from "next/link";
import { Tag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { VALID_COUPONS } from "@/lib/demo-products";
import { calculateCartSummary, formatPrice } from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";

export interface CheckoutOrderSidebarProps {
  onConfirm: () => void;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  termsError?: string | null;
  onClearTermsError?: () => void;
  termsCheckboxRef?: RefObject<HTMLInputElement | null>;
  className?: string;
}

const CheckoutOrderSidebar = ({
  onConfirm,
  confirmLabel = "Confirm Order",
  confirmDisabled = false,
  termsError = null,
  onClearTermsError,
  termsCheckboxRef,
  className,
}: CheckoutOrderSidebarProps) => {
  const {
    cartItems,
    appliedCoupon,
    setAppliedCoupon,
    shippingCost,
    termsAccepted,
    setTermsAccepted,
  } = useStore();

  const uid = useId();
  const [couponInput, setCouponInput] = useState(appliedCoupon ?? "");
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const summary = useMemo(
    () => calculateCartSummary(cartItems, appliedCoupon, shippingCost),
    [appliedCoupon, cartItems, shippingCost]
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

  const couponInputId = `${uid}-coupon`;
  const termsCheckboxId = `${uid}-terms`;
  const termsErrorId = `${uid}-terms-error`;

  return (
    <aside className={cn("space-y-5 lg:sticky lg:top-[88px]", className)}>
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
              <span className="truncate">{summary.appliedCouponLabel}</span>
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
          onClick={onConfirm}
          disabled={confirmDisabled || cartItems.length === 0}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#7349E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          {confirmLabel}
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
            aria-invalid={termsError ? true : false}
            aria-describedby={termsError ? termsErrorId : undefined}
            onChange={(event) => {
              setTermsAccepted(event.target.checked);
              if (event.target.checked) {
                onClearTermsError?.();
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
  );
};

export default CheckoutOrderSidebar;
