"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { formatPrice } from "@/lib/product-utils";

export interface AcceptedOrderDetails {
  readonly orderNumber: string;
  readonly itemCount: number;
  readonly grandTotal: number;
  readonly paymentLabel: string;
}

export interface OrderSuccessModalProps {
  order: AcceptedOrderDetails | null;
  onContinueShopping: () => void;
  onClose: () => void;
}

const OrderSuccessModal = ({
  order,
  onContinueShopping,
  onClose,
}: OrderSuccessModalProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (order) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [order]);

  // Mandatory Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, []);

  const closedByProps = { closedby: "any" } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...closedByProps}
      className="ncom-order-dialog m-auto w-[calc(100%-2rem)] max-w-[468px] rounded-[28px] border border-white/80 bg-white p-0 text-center shadow-[0_24px_60px_rgba(15,15,20,0.22)]"
    >
      <div className="relative px-7 py-9 sm:px-10 sm:py-11">
        {/* Explicit accessible close button */}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close order confirmation modal"
          className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-full text-[#777777] transition-colors hover:bg-[#F3F3F3] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
        >
          <X aria-hidden="true" className="size-4" />
        </button>

        {/* Green Circular Bag + Checkmark Badge */}
        <div className="mx-auto flex size-[76px] items-center justify-center rounded-full bg-[#E8F8EE]">
          <div className="flex size-[62px] items-center justify-center rounded-full bg-gradient-to-br from-[#23B85A] to-[#119847] shadow-[0_8px_20px_rgba(22,163,74,0.3)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="size-9"
              fill="none"
            >
              {/* Shopping bag handle */}
              <path
                d="M13.5 13V10.5C13.5 8.015 15.515 6 18 6C20.485 6 22.5 8.015 22.5 10.5V13"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Shopping bag body */}
              <rect
                x="8.5"
                y="12.5"
                width="19"
                height="16.5"
                rx="3.5"
                fill="#FFFFFF"
              />
              {/* Green checkmark inside bag */}
              <path
                d="M14 21L16.8 23.8L22.5 17.8"
                stroke="#16A34A"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h2
          id={titleId}
          className="mx-auto mt-6 max-w-[300px] text-[1.25rem] leading-snug font-bold tracking-[-0.02em] text-balance text-[#141414] sm:text-[1.45rem]"
        >
          Congratulations. Your order is accepted
        </h2>

        {/* Subtitle matching design */}
        <p className="mx-auto mt-3 max-w-[340px] text-xs leading-relaxed text-pretty text-[#666666] sm:text-[0.8125rem]">
          If you&apos;re unhappy with our product, cancel anytime within the
          first 30 days. Just email us, and we&apos;ll process your refund
          immediately—no hassle!
        </p>

        {/* Compact Order Summary Metadata */}
        {order && (
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-[#F5F5F7] px-4 py-1.5 text-xs font-medium text-[#4A4A4A] tabular-nums">
            <span>
              Order{" "}
              <strong className="font-semibold text-[#141414]">
                #{order.orderNumber}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[#CCCCCC]">
              •
            </span>
            <span>{order.paymentLabel}</span>
            <span aria-hidden="true" className="text-[#CCCCCC]">
              •
            </span>
            <strong className="font-semibold text-[#141414]">
              {formatPrice(order.grandTotal)}
            </strong>
          </div>
        )}

        {/* Continue Shopping Gradient CTA */}
        <div className="mt-7">
          <button
            type="button"
            onClick={onContinueShopping}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#7349E8] to-[#8749F5] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(115,73,232,0.32)] transition-all hover:from-[#6237DB] hover:to-[#7638E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer sm:text-[0.9375rem]"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default OrderSuccessModal;
