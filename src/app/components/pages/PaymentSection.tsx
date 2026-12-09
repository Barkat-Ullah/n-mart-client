"use client";

import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, Check, CreditCard, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  EMPTY_CHECKOUT_ADDRESS,
  calculateCartSummary,
  formatCardExpiry,
  formatCardNumber,
  validateCheckoutAddress,
  type CheckoutAddress,
  type CheckoutAddressErrors,
} from "@/lib/product-utils";
import { useStore } from "@/lib/store-context";
import AddressFormFields from "../shared/AddressFormFields";
import CheckoutOrderSidebar from "../shared/CheckoutOrderSidebar";
import OrderSuccessModal, {
  type AcceptedOrderDetails,
} from "../shared/OrderSuccessModal";
import PageBanner from "../shared/PageBanner";
import SupportFeatures from "../shared/SupportFeatures";

type PaymentMethodId = "cod" | "online" | "pos";
type OnlineProviderId = "credit-card" | "paypal" | "neteller" | "others";

interface CardFormErrors {
  cardNumber?: string;
  cardName?: string;
  cardExpiry?: string;
  cardCvv?: string;
  walletAccount?: string;
}

const PAYMENT_METHODS: readonly {
  readonly id: PaymentMethodId;
  readonly label: string;
}[] = [
  { id: "cod", label: "Cash On Delivery" },
  { id: "online", label: "Online Payment" },
  { id: "pos", label: "POS on Delivery" },
] as const;

const TOP_ONLINE_PROVIDERS: readonly {
  readonly id: OnlineProviderId;
  readonly label: string;
}[] = [
  { id: "credit-card", label: "Credit card" },
  { id: "paypal", label: "Paypal" },
] as const;

const BOTTOM_ONLINE_PROVIDERS: readonly {
  readonly id: OnlineProviderId;
  readonly label: string;
}[] = [
  { id: "neteller", label: "Neteller" },
  { id: "others", label: "Others" },
] as const;

const PILL_INPUT_CLASSES =
  "ncom-field min-h-11 w-full rounded-full border border-[#EBEBEB] bg-white px-4 py-2.5 text-base text-[#141414] placeholder:text-sm placeholder:text-[#9A9A9A] transition-colors focus:border-[#7349E8] focus:outline-none sm:text-sm";

function getPaymentSummaryLabel(
  method: PaymentMethodId,
  provider: OnlineProviderId
): string {
  if (method === "cod") return "Cash On Delivery";
  if (method === "pos") return "POS on Delivery";
  switch (provider) {
    case "credit-card":
      return "Credit Card";
    case "paypal":
      return "PayPal";
    case "neteller":
      return "Neteller";
    case "others":
      return "Online Transfer";
  }
}

const PaymentSection = () => {
  const router = useRouter();
  const {
    cartItems,
    appliedCoupon,
    shippingCost,
    shippingAddress,
    termsAccepted,
    resetCheckout,
  } = useStore();

  const uid = useId();
  const termsCheckboxRef = useRef<HTMLInputElement | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("online");
  const [onlineProvider, setOnlineProvider] =
    useState<OnlineProviderId>("credit-card");

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [walletAccount, setWalletAccount] = useState("");
  const [cardErrors, setCardErrors] = useState<CardFormErrors>({});

  const [sameAsShipping, setSameAsShipping] = useState(false);
  const [billingAddress, setBillingAddress] = useState<CheckoutAddress>(
    () => EMPTY_CHECKOUT_ADDRESS
  );
  const [billingErrors, setBillingErrors] = useState<CheckoutAddressErrors>({});
  const [termsError, setTermsError] = useState<string | null>(null);
  const [acceptedOrder, setAcceptedOrder] =
    useState<AcceptedOrderDetails | null>(null);

  const effectiveBillingAddress = sameAsShipping
    ? shippingAddress
    : billingAddress;

  const summary = useMemo(
    () => calculateCartSummary(cartItems, appliedCoupon, shippingCost),
    [appliedCoupon, cartItems, shippingCost]
  );

  const hasSavedShipping = Boolean(
    shippingAddress.firstName.trim() ||
      shippingAddress.street.trim() ||
      shippingAddress.email.trim()
  );

  const clearCardError = (field: keyof CardFormErrors) => {
    setCardErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleClearBillingError = (field: keyof CheckoutAddress) => {
    setBillingErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleBillingChange = (next: CheckoutAddress) => {
    if (sameAsShipping) {
      setSameAsShipping(false);
    }
    setBillingAddress(next);
  };

  const handleToggleSameAsShipping = (checked: boolean) => {
    setSameAsShipping(checked);
    if (checked) {
      setBillingAddress(shippingAddress);
      setBillingErrors({});
    }
  };

  const validatePaymentInputs = (): CardFormErrors => {
    const errors: CardFormErrors = {};
    if (paymentMethod !== "online") return errors;

    if (onlineProvider === "credit-card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (!digits) {
        errors.cardNumber = "Please enter your card number.";
      } else if (digits.length < 13 || digits.length > 19) {
        errors.cardNumber = "Enter a valid 13 to 19-digit card number.";
      }

      if (!cardName.trim()) {
        errors.cardName = "Please enter the name shown on your card.";
      }

      const expMatch = /^(\d{2})\/(\d{2})$/.exec(cardExpiry.trim());
      if (!cardExpiry.trim()) {
        errors.cardExpiry = "Please enter the expiration date in MM/YY format.";
      } else if (
        !expMatch ||
        Number(expMatch[1]) < 1 ||
        Number(expMatch[1]) > 12
      ) {
        errors.cardExpiry = "Enter a valid month and year (MM/YY).";
      }

      if (!/^\d{3,4}$/.test(cardCvv.trim())) {
        errors.cardCvv = "Enter a valid 3 or 4-digit security code.";
      }
    } else if (!walletAccount.trim()) {
      errors.walletAccount = `Please enter your ${getPaymentSummaryLabel("online", onlineProvider)} account email or ID.`;
    }

    return errors;
  };

  const handleCompleteOrder = () => {
    if (cartItems.length === 0) return;

    const nextCardErrors = validatePaymentInputs();
    const cardErrorKeys = Object.keys(nextCardErrors) as Array<
      keyof CardFormErrors
    >;
    if (cardErrorKeys.length > 0) {
      setCardErrors(nextCardErrors);
      document.getElementById(`${uid}-${cardErrorKeys[0]}`)?.focus();
      return;
    }

    const nextBillingErrors = validateCheckoutAddress(effectiveBillingAddress);
    const billingErrorKeys = Object.keys(nextBillingErrors) as Array<
      keyof CheckoutAddress
    >;
    if (billingErrorKeys.length > 0) {
      setBillingErrors(nextBillingErrors);
      document
        .getElementById(`${uid}-billing-${billingErrorKeys[0]}`)
        ?.focus();
      return;
    }

    if (!termsAccepted) {
      setTermsError(
        "Please agree to the Terms and Conditions, Privacy Policy, and Refund Policy to confirm your order."
      );
      termsCheckboxRef.current?.focus();
      return;
    }

    setCardErrors({});
    setBillingErrors({});
    setTermsError(null);

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setAcceptedOrder({
      orderNumber: `NCM-${randomCode}`,
      itemCount: summary.totalItems,
      grandTotal: summary.grandTotal,
      paymentLabel: getPaymentSummaryLabel(paymentMethod, onlineProvider),
    });
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleCompleteOrder();
  };

  const handleCloseModal = () => {
    if (acceptedOrder) {
      resetCheckout();
      setAcceptedOrder(null);
    }
  };

  const handleContinueShopping = () => {
    resetCheckout();
    setAcceptedOrder(null);
    router.push("/products");
  };

  const renderProviderRadioCard = (provider: {
    readonly id: OnlineProviderId;
    readonly label: string;
  }) => {
    const isSelected = onlineProvider === provider.id;
    return (
      <label
        key={provider.id}
        className={cn(
          "flex min-h-12 cursor-pointer items-center gap-3 rounded-[14px] border bg-white px-4 py-3 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#111111]",
          isSelected
            ? "border-[#141414] ring-1 ring-[#141414]"
            : "border-[#EFEFEF] hover:border-[#D4D4D4]"
        )}
      >
        <input
          type="radio"
          name="online-payment-provider"
          value={provider.id}
          checked={isSelected}
          onChange={() => {
            setOnlineProvider(provider.id);
            setCardErrors({});
          }}
          className="sr-only"
        />

        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            isSelected
              ? "border-[#141414] bg-[#141414] text-white"
              : "border-[#DCDCDC] bg-white"
          )}
        >
          {isSelected && <Check className="size-3" strokeWidth={3} />}
        </span>

        <span
          className={cn(
            "text-sm",
            isSelected
              ? "font-bold text-[#141414]"
              : "font-semibold text-[#525252]"
          )}
        >
          {provider.label}
        </span>
      </label>
    );
  };

  return (
    <div className="bg-[#ECECEC]">
      <div className="mx-auto max-w-[1360px] space-y-6 px-4 pt-4 pb-14 sm:px-6 md:space-y-8 md:pt-6 lg:px-10 lg:pb-16">
        {/* Top Reusable Page Banner */}
        <PageBanner
          title="Payment Details"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Cart", href: "/cart" },
            { label: "Shipping", href: "/shipping" },
            { label: "Payment", href: "/payment" },
          ]}
        />

        {/* Empty Cart Notice (only when modal isn't open) */}
        {cartItems.length === 0 && !acceptedOrder && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#E5E5E5] bg-white px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[#7349E8]">
                <ShoppingBag aria-hidden="true" className="size-5" />
              </span>
              <p className="text-sm text-[#4A4A4A]">
                Your cart is currently empty. Add products before completing
                payment.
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

        {/* Full-Width Top Card: Payment Method Selector */}
        <section
          aria-labelledby={`${uid}-payment-method-heading`}
          className="rounded-[24px] border border-white/90 bg-[#F5F5F5] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
        >
          <fieldset>
            <legend
              id={`${uid}-payment-method-heading`}
              className="mb-4 text-base font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.125rem]"
            >
              Payment Method
            </legend>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {PAYMENT_METHODS.map((method) => {
                const isSelected = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={cn(
                      "flex min-h-13 cursor-pointer items-center gap-3 rounded-[14px] border bg-white px-4 py-3 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#111111]",
                      isSelected
                        ? "border-[#141414] ring-1 ring-[#141414]"
                        : "border-[#EFEFEF] hover:border-[#D4D4D4]"
                    )}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      value={method.id}
                      checked={isSelected}
                      onChange={() => {
                        setPaymentMethod(method.id);
                        setCardErrors({});
                      }}
                      className="sr-only"
                    />

                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isSelected
                          ? "border-[#141414] bg-[#141414] text-white"
                          : "border-[#DCDCDC] bg-white"
                      )}
                    >
                      {isSelected && <Check className="size-3" strokeWidth={3} />}
                    </span>

                    <span
                      className={cn(
                        "text-sm",
                        isSelected
                          ? "font-bold text-[#141414]"
                          : "font-medium text-[#767676]"
                      )}
                    >
                      {method.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </section>

        {/* Main 2-Column Payments Details + Billing Address & Order Sidebar */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">
          {/* Left Panel: Payments Details & Billing Address */}
          <section
            aria-labelledby={`${uid}-payments-details-heading`}
            className="rounded-[24px] border border-white/90 bg-[#F5F5F5] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:p-6"
          >
            <form
              noValidate
              onSubmit={handleFormSubmit}
              className="space-y-7"
            >
              {/* Sub-section 1: Payments Details */}
              <div>
                <h2
                  id={`${uid}-payments-details-heading`}
                  className="text-[1.125rem] font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.25rem]"
                >
                  Payments Details
                </h2>

                {paymentMethod === "online" ? (
                  <div className="mt-4 space-y-4">
                    {/* Top Provider Row: Credit card | Paypal */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {TOP_ONLINE_PROVIDERS.map(renderProviderRadioCard)}
                    </div>

                    {/* Credit Card Fields */}
                    {onlineProvider === "credit-card" && (
                      <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
                        {/* Card Number */}
                        <div>
                          <label
                            htmlFor={`${uid}-cardNumber`}
                            className="mb-1.5 block text-xs font-semibold text-[#141414]"
                          >
                            Card number<span aria-hidden="true">*</span>
                          </label>
                          <input
                            id={`${uid}-cardNumber`}
                            name="cc-number"
                            type="text"
                            required
                            autoComplete="cc-number"
                            inputMode="numeric"
                            enterKeyHint="next"
                            maxLength={23}
                            pattern="[\d ]{13,25}"
                            placeholder="Card number"
                            value={cardNumber}
                            aria-invalid={cardErrors.cardNumber ? true : false}
                            aria-describedby={
                              cardErrors.cardNumber
                                ? `${uid}-cardNumber-error`
                                : undefined
                            }
                            onChange={(e) => {
                              setCardNumber(formatCardNumber(e.target.value));
                              clearCardError("cardNumber");
                            }}
                            className={cn(
                              PILL_INPUT_CLASSES,
                              "tabular-nums",
                              cardErrors.cardNumber && "user-invalid-fallback"
                            )}
                          />
                          {cardErrors.cardNumber && (
                            <p
                              id={`${uid}-cardNumber-error`}
                              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
                            >
                              Error: {cardErrors.cardNumber}
                            </p>
                          )}
                        </div>

                        {/* Name on Card */}
                        <div>
                          <label
                            htmlFor={`${uid}-cardName`}
                            className="mb-1.5 block text-xs font-semibold text-[#141414]"
                          >
                            Name on card<span aria-hidden="true">*</span>
                          </label>
                          <input
                            id={`${uid}-cardName`}
                            name="cc-name"
                            type="text"
                            required
                            autoComplete="cc-name"
                            enterKeyHint="next"
                            maxLength={60}
                            placeholder="Name on card"
                            value={cardName}
                            aria-invalid={cardErrors.cardName ? true : false}
                            aria-describedby={
                              cardErrors.cardName
                                ? `${uid}-cardName-error`
                                : undefined
                            }
                            onChange={(e) => {
                              setCardName(e.target.value);
                              clearCardError("cardName");
                            }}
                            className={cn(
                              PILL_INPUT_CLASSES,
                              cardErrors.cardName && "user-invalid-fallback"
                            )}
                          />
                          {cardErrors.cardName && (
                            <p
                              id={`${uid}-cardName-error`}
                              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
                            >
                              Error: {cardErrors.cardName}
                            </p>
                          )}
                        </div>

                        {/* Expiration Date (format hint placed visibly ABOVE input) */}
                        <div>
                          <div className="mb-1.5 flex items-baseline justify-between gap-2">
                            <label
                              htmlFor={`${uid}-cardExpiry`}
                              className="block text-xs font-semibold text-[#141414]"
                            >
                              Expiration date<span aria-hidden="true">*</span>
                            </label>
                            <span
                              id={`${uid}-cardExpiry-hint`}
                              className="text-[0.7rem] font-medium text-[#666666]"
                            >
                              Format: MM/YY
                            </span>
                          </div>
                          <input
                            id={`${uid}-cardExpiry`}
                            name="cc-exp"
                            type="text"
                            required
                            autoComplete="cc-exp"
                            inputMode="numeric"
                            enterKeyHint="next"
                            maxLength={5}
                            placeholder="Expiration date (MM/YY)"
                            value={cardExpiry}
                            aria-invalid={cardErrors.cardExpiry ? true : false}
                            aria-describedby={
                              cardErrors.cardExpiry
                                ? `${uid}-cardExpiry-hint ${uid}-cardExpiry-error`
                                : `${uid}-cardExpiry-hint`
                            }
                            onChange={(e) => {
                              setCardExpiry(formatCardExpiry(e.target.value));
                              clearCardError("cardExpiry");
                            }}
                            className={cn(
                              PILL_INPUT_CLASSES,
                              "tabular-nums",
                              cardErrors.cardExpiry && "user-invalid-fallback"
                            )}
                          />
                          {cardErrors.cardExpiry && (
                            <p
                              id={`${uid}-cardExpiry-error`}
                              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
                            >
                              Error: {cardErrors.cardExpiry}
                            </p>
                          )}
                        </div>

                        {/* CVV Number (text + inputmode=numeric, never masked) */}
                        <div>
                          <div className="mb-1.5 flex items-baseline justify-between gap-2">
                            <label
                              htmlFor={`${uid}-cardCvv`}
                              className="block text-xs font-semibold text-[#141414]"
                            >
                              CVV Number<span aria-hidden="true">*</span>
                            </label>
                            <span
                              id={`${uid}-cardCvv-hint`}
                              className="text-[0.7rem] font-medium text-[#666666]"
                            >
                              3 or 4 digits
                            </span>
                          </div>
                          <input
                            id={`${uid}-cardCvv`}
                            name="cc-csc"
                            type="text"
                            required
                            autoComplete="cc-csc"
                            inputMode="numeric"
                            enterKeyHint="next"
                            maxLength={4}
                            pattern="[0-9]{3,4}"
                            placeholder="CVV Number"
                            value={cardCvv}
                            aria-invalid={cardErrors.cardCvv ? true : false}
                            aria-describedby={
                              cardErrors.cardCvv
                                ? `${uid}-cardCvv-hint ${uid}-cardCvv-error`
                                : `${uid}-cardCvv-hint`
                            }
                            onChange={(e) => {
                              setCardCvv(
                                e.target.value.replace(/\D/g, "").slice(0, 4)
                              );
                              clearCardError("cardCvv");
                            }}
                            className={cn(
                              PILL_INPUT_CLASSES,
                              "tabular-nums",
                              cardErrors.cardCvv && "user-invalid-fallback"
                            )}
                          />
                          {cardErrors.cardCvv && (
                            <p
                              id={`${uid}-cardCvv-error`}
                              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
                            >
                              Error: {cardErrors.cardCvv}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Bottom Provider Row: Neteller | Others */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {BOTTOM_ONLINE_PROVIDERS.map(renderProviderRadioCard)}
                    </div>

                    {/* Non-Card Online Wallet Account Field */}
                    {onlineProvider !== "credit-card" && (
                      <div className="pt-1">
                        <label
                          htmlFor={`${uid}-walletAccount`}
                          className="mb-1.5 block text-xs font-semibold text-[#141414]"
                        >
                          {getPaymentSummaryLabel("online", onlineProvider)}{" "}
                          Account Email / ID<span aria-hidden="true">*</span>
                        </label>
                        <input
                          id={`${uid}-walletAccount`}
                          name="wallet-account"
                          type="text"
                          required
                          autoComplete="email"
                          enterKeyHint="next"
                          placeholder={`Enter your ${getPaymentSummaryLabel("online", onlineProvider)} account email or ID`}
                          value={walletAccount}
                          aria-invalid={cardErrors.walletAccount ? true : false}
                          aria-describedby={
                            cardErrors.walletAccount
                              ? `${uid}-walletAccount-error`
                              : undefined
                          }
                          onChange={(e) => {
                            setWalletAccount(e.target.value);
                            clearCardError("walletAccount");
                          }}
                          className={cn(
                            PILL_INPUT_CLASSES,
                            cardErrors.walletAccount && "user-invalid-fallback"
                          )}
                        />
                        {cardErrors.walletAccount && (
                          <p
                            id={`${uid}-walletAccount-error`}
                            className="mt-1.5 text-xs font-medium text-[#C93B3A]"
                          >
                            Error: {cardErrors.walletAccount}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 flex items-start gap-3.5 rounded-[18px] border border-[#EAEAEA] bg-white p-4 sm:p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F1ECFD] text-[#7349E8]">
                      {paymentMethod === "cod" ? (
                        <Banknote aria-hidden="true" className="size-5" />
                      ) : (
                        <CreditCard aria-hidden="true" className="size-5" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#141414]">
                        {paymentMethod === "cod"
                          ? "Cash On Delivery Selected"
                          : "POS on Delivery Selected"}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#666666] sm:text-sm">
                        {paymentMethod === "cod"
                          ? "Pay in cash directly to our courier when your order arrives at your doorstep. No card details needed."
                          : "Swipe or tap your debit/credit card using our courier's portable POS terminal upon delivery."}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sub-section 2: Billing Address */}
              <div>
                <h3 className="text-base font-bold tracking-[-0.015em] text-[#141414] sm:text-[1.125rem]">
                  Billing Address
                </h3>

                {/* Same as shipping checkbox */}
                <div className="mt-3.5 mb-5">
                  <label
                    htmlFor={`${uid}-same-as-shipping`}
                    className="ncom-checkbox-label inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#141414] select-none sm:text-sm"
                  >
                    <input
                      id={`${uid}-same-as-shipping`}
                      type="checkbox"
                      checked={sameAsShipping}
                      onChange={(e) =>
                        handleToggleSameAsShipping(e.target.checked)
                      }
                      className="ncom-checkbox size-4 shrink-0 cursor-pointer rounded"
                    />
                    <span>Same as my shipping address</span>
                  </label>

                  {sameAsShipping && !hasSavedShipping && (
                    <p className="mt-1.5 text-xs text-[#666666]">
                      No saved shipping details found yet. Fill out the fields
                      below or{" "}
                      <Link
                        href="/shipping"
                        className="font-semibold text-[#7349E8] underline-offset-2 hover:underline"
                      >
                        complete Shipping first
                      </Link>
                      .
                    </p>
                  )}
                </div>

                <AddressFormFields
                  section="billing"
                  idPrefix={`${uid}-billing`}
                  value={effectiveBillingAddress}
                  onChange={handleBillingChange}
                  errors={billingErrors}
                  onClearError={handleClearBillingError}
                />
              </div>
            </form>
          </section>

          {/* Right Sidebar: Shared Coupon + Payment Details + Terms */}
          <CheckoutOrderSidebar
            onConfirm={handleCompleteOrder}
            confirmLabel="Confirm Order"
            termsError={termsError}
            onClearTermsError={() => setTermsError(null)}
            termsCheckboxRef={termsCheckboxRef}
          />
        </div>

        {/* Bottom Support Features Strip */}
        <SupportFeatures className="pt-4" />
      </div>

      {/* Order Accepted Modal */}
      <OrderSuccessModal
        order={acceptedOrder}
        onContinueShopping={handleContinueShopping}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default PaymentSection;
