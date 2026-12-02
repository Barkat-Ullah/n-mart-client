"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface CountdownTimerProps {
  initialSeconds: number;
  onExpire?: () => void;
  className?: string;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function splitSeconds(totalSeconds: number): TimeParts {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return { days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

const CountdownTimer = ({
  initialSeconds,
  onExpire,
  className,
}: CountdownTimerProps) => {
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.floor(initialSeconds))
  );

  const isExpired = remaining <= 0;

  useEffect(() => {
    if (isExpired) {
      onExpire?.();
      return;
    }

    const timerId = window.setInterval(() => {
      setRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isExpired, onExpire]);

  const { days, hours, minutes, seconds } = splitSeconds(remaining);

  const units = [
    { key: "days", value: padTwo(days), label: "Days", highlight: false },
    { key: "hours", value: padTwo(hours), label: "Hour", highlight: false },
    { key: "minutes", value: padTwo(minutes), label: "Minutes", highlight: false },
    { key: "seconds", value: padTwo(seconds), label: "Seconds", highlight: true },
  ] as const;

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Flash deals end in ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds`}
      className={cn(
        "flex flex-wrap items-center gap-1.5 sm:gap-2",
        className
      )}
    >
      {units.map((unit, index) => (
        <div key={unit.key} className="inline-flex items-center gap-1.5 sm:gap-2">
          {index > 0 && (
            <span
              aria-hidden="true"
              className="text-sm font-bold text-[#6E6E6E] select-none"
            >
              :
            </span>
          )}
          <span
            className={cn(
              "inline-flex min-h-8 items-baseline gap-1 rounded-full border px-2.5 py-1 sm:min-h-9 sm:gap-1.5 sm:px-3.5 sm:py-1.5",
              unit.highlight
                ? "border-[#F87171] bg-[#FFF5F5] text-[#DC2626]"
                : "border-[#E3E3E3] bg-white/90 text-[#4A4A4A]"
            )}
          >
            <span className="text-[0.8125rem] leading-none font-bold tabular-nums sm:text-[0.9375rem]">
              {unit.value}
            </span>
            <span
              className={cn(
                "text-[0.6875rem] leading-none font-medium sm:text-xs",
                unit.highlight ? "text-[#DC2626]" : "text-[#757575]"
              )}
            >
              {unit.label}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
