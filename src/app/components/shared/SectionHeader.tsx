import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  headingId?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  children?: ReactNode;
  className?: string;
}

const ACTION_PILL_CLASSES =
  "inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 px-5 py-2 text-sm font-semibold whitespace-nowrap text-[#1A1A1A] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:min-h-11 sm:px-7 cursor-pointer";

const SectionHeader = ({
  title,
  headingId,
  actionLabel,
  actionHref,
  onActionClick,
  children,
  className,
}: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-3",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-x-5">
        <h2
          id={headingId}
          className="text-[1.375rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#141414] sm:text-[1.625rem] lg:text-[1.75rem]"
        >
          {title}
        </h2>
        {children}
      </div>

      {actionLabel && actionHref ? (
        <Link href={actionHref} className={ACTION_PILL_CLASSES}>
          {actionLabel}
        </Link>
      ) : actionLabel && onActionClick ? (
        <button
          type="button"
          onClick={onActionClick}
          className={ACTION_PILL_CLASSES}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
};

export default SectionHeader;
