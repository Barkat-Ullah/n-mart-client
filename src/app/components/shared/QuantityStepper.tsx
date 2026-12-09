"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  itemLabel?: string;
  size?: "sm" | "md";
  onDecrement: () => void;
  onIncrement: () => void;
  className?: string;
}

const QuantityStepper = ({
  value,
  min = 1,
  max = 99,
  itemLabel = "item",
  size = "sm",
  onDecrement,
  onIncrement,
  className,
}: QuantityStepperProps) => {
  const isSm = size === "sm";

  return (
    <div
      role="group"
      aria-label={`Quantity for ${itemLabel}`}
      className={cn(
        "inline-flex items-center rounded-lg border border-[#EAEAEA] bg-[#FAFAFA]",
        isSm ? "h-9 px-1" : "h-11 rounded-full border-[#DCDCDC] bg-white px-1.5",
        className
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={value <= min}
        aria-label={`Decrease quantity for ${itemLabel}`}
        className={cn(
          "inline-flex items-center justify-center rounded-md text-[#333333] transition-colors hover:bg-[#ECECEC] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer",
          isSm ? "size-7" : "size-8 rounded-full"
        )}
      >
        <Minus aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
      </button>

      <span
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "text-center font-semibold text-[#141414] tabular-nums select-none",
          isSm ? "min-w-7 text-xs sm:text-sm" : "min-w-9 text-sm sm:text-base"
        )}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={value >= max}
        aria-label={`Increase quantity for ${itemLabel}`}
        className={cn(
          "inline-flex items-center justify-center rounded-md text-[#333333] transition-colors hover:bg-[#ECECEC] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer",
          isSm ? "size-7" : "size-8 rounded-full"
        )}
      >
        <Plus aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
      </button>
    </div>
  );
};

export default QuantityStepper;
