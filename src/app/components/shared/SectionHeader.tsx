import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  headingId?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  className?: string;
}

const ACTION_PILL_CLASSES =
  "inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 px-5 text-sm font-semibold whitespace-nowrap text-[#1A1A1A] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:h-11 sm:px-7 cursor-pointer";

const SectionHeader = ({
  title,
  headingId,
  actionLabel,
  actionHref,
  onActionClick,
  className,
}: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        className
      )}
    >
      <h2
        id={headingId}
        className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#141414] sm:text-[26px] lg:text-[28px]"
      >
        {title}
      </h2>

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
