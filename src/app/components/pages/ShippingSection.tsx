"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SHIPPING_METHODS,
  formatPrice,
  validateCheckoutAddress,
  type CheckoutAddress,
  type CheckoutAddressErrors,
} from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";
import AddressFormFields from "../shared/AddressFormFields";
import CheckoutOrderSidebar from "../shared/CheckoutOrderSidebar";
import PageBanner from "../shared/PageBanner";
import SupportFeatures from "../shared/SupportFeatures";

const ShippingSection = () => {
  const router = useRouter();
  const {
    cartItems,
    shippingAddress,
    setShippingAddress,
    shippingComment,
    setShippingComment,
    shippingMethodId,
    setShippingMethodId,
    termsAccepted,
  } = useStore();

  const uid = useId();
  const termsCheckboxRef = useRef<HTMLInputElement | null>(null);
  const [addressErrors, setAddressErrors] = useState<CheckoutAddressErrors>({});
  const [termsError, setTermsError] = useState<string | null>(null);

  const handleClearFieldError = (field: keyof CheckoutAddress) => {
    setAddressErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleProceedToPayment = () => {
    if (cartItems.length === 0) return;

    const validationErrors = validateCheckoutAddress(shippingAddress);
    const invalidFields = Object.keys(
      validationErrors
    ) as Array<keyof CheckoutAddress>;

    if (invalidFields.length > 0) {
      setAddressErrors(validationErrors);
      const firstFieldId = `${uid}-${invalidFields[0]}`;
      document.getElementById(firstFieldId)?.focus();
      return;
    }

    if (!termsAccepted) {
      setTermsError(
        "Please agree to the Terms and Conditions, Privacy Policy, and Refund Policy to continue to payment."
      );
      termsCheckboxRef.current?.focus();
      return;
    }

    setAddressErrors({});
    setTermsError(null);
    router.push("/payment");
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleProceedToPayment();
  };

  return (
    <div className="bg-[#ECECEC]">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 pt-4 pb-14 sm:px-6 md:space-y-10 md:pt-6 lg:px-10 lg:pb-16">
        {/* Top Reusable Page Banner */}
        <PageBanner
          title="Shipping"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Cart", href: "/cart" },
            { label: "Shipping", href: "/shipping" },
          ]}
        />

        {/* Empty Cart Notice */}
        {cartItems.length === 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#E5E5E5] bg-white px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[#7349E8]">
                <ShoppingBag aria-hidden="true" className="size-5" />
              </span>
              <p className="text-sm text-[#4A4A4A]">
                Your cart is currently empty. Add products before completing
                shipping.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#7349E8] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6237DB] sm:text-sm"
            >
              Browse Products
            </Link>
          </div>
        )}

        {/* Main 2-Column Shipping Form & Order Sidebar */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">
          {/* Left Panel: Customer Information + Shipping Method */}
          <section
            aria-labelledby={`${uid}-customer-info-heading`}
            className="rounded-[24px] border border-white/90 bg-[#F5F5F5] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
          >
            <h2
              id={`${uid}-customer-info-heading`}
              className="text-[1.125rem] font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.25rem]"
            >
              Customer Information
            </h2>

            <form
              noValidate
              onSubmit={handleFormSubmit}
              className="mt-5 space-y-6"
            >
              <AddressFormFields
                section="shipping"
                idPrefix={uid}
                value={shippingAddress}
                onChange={setShippingAddress}
                errors={addressErrors}
                onClearError={handleClearFieldError}
              />

              {/* Comment Textarea */}
              <div>
                <label
                  htmlFor={`${uid}-comment`}
                  className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
                >
                  Comment
                </label>
                <textarea
                  id={`${uid}-comment`}
                  name="shipping-comment"
                  rows={4}
                  autoComplete="off"
                  placeholder="Write your comment"
                  value={shippingComment}
                  onChange={(e) => setShippingComment(e.target.value)}
                  className="w-full resize-y rounded-[18px] border border-[#EBEBEB] bg-white px-4 py-3 text-base text-[#141414] placeholder:text-sm placeholder:text-[#9A9A9A] transition-colors focus:border-[#7349E8] focus:outline-none sm:text-sm"
                />
              </div>

              {/* Shipping Option Selector */}
              <fieldset>
                <legend className="mb-3.5 text-base font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.0625rem]">
                  Shipping
                </legend>

                <div className="space-y-3">
                  {SHIPPING_METHODS.map((method) => {
                    const isSelected = shippingMethodId === method.id;
                    const priceLabel =
                      method.cost === 0 ? "$0" : formatPrice(method.cost);

                    return (
                      <label
                        key={method.id}
                        className={cn(
                          "flex cursor-pointer items-center justify-between gap-4 rounded-[16px] border bg-white px-4 py-3.5 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#111111]",
                          isSelected
                            ? "border-[#141414] ring-1 ring-[#141414]"
                            : "border-[#EFEFEF] hover:border-[#D4D4D4]"
                        )}
                      >
                        <input
                          type="radio"
                          name="shipping-method"
                          value={method.id}
                          checked={isSelected}
                          onChange={() => setShippingMethodId(method.id)}
                          className="sr-only"
                        />

                        <span className="flex min-w-0 items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              isSelected
                                ? "border-[#141414] bg-[#141414] text-white"
                                : "border-[#DCDCDC] bg-white"
                            )}
                          >
                            {isSelected && (
                              <Check className="size-3" strokeWidth={3} />
                            )}
                          </span>

                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-[#141414]">
                              {method.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#737373]">
                              {method.description}
                            </span>
                          </span>
                        </span>

                        <span className="shrink-0 text-sm font-bold text-[#141414] tabular-nums">
                          {priceLabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </form>
          </section>

          {/* Right Sidebar: Shared Coupon + Payment Details + Terms */}
          <CheckoutOrderSidebar
            onConfirm={handleProceedToPayment}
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

export default ShippingSection;
