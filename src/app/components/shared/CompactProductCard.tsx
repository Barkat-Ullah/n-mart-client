import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StoreProduct } from "@/lib/demo-products";

export interface CompactProductCardProps {
  product: StoreProduct;
  className?: string;
}

const CompactProductCard = ({
  product,
  className,
}: CompactProductCardProps) => {
  const formattedPrice = `$${product.price.toFixed(2)}`;
  const formattedRating = product.rating.toFixed(2);

  return (
    <Link
      href={product.href}
      className="group block w-full rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
    >
      <article
        className={cn(
          "flex items-center gap-3.5 rounded-[18px] border border-[#F0F0F0] bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow] duration-200 group-hover:border-[#E2DCFB] group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] sm:gap-4 sm:p-3.5",
          className
        )}
      >
        {/* Left Square Image Stage */}
        <div className="relative size-[80px] shrink-0 overflow-hidden rounded-[12px] bg-[#F3F3F3] sm:size-[88px]">
          <Image
            src={product.image}
            alt=""
            fill
            loading="lazy"
            sizes="96px"
            className={cn(
              "block object-contain p-2.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105",
              product.blendWhite && "mix-blend-multiply"
            )}
          />
        </div>

        {/* Right Info Stack: Star Rating -> Title -> Price */}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span
            aria-label={`Rated ${formattedRating} out of 5`}
            className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-[#1A1A1A] tabular-nums"
          >
            <Star
              aria-hidden="true"
              className="size-3.5 fill-[#FFA91D] text-[#FFA91D]"
            />
            {formattedRating}
          </span>

          <h4 className="line-clamp-2 text-[0.875rem] leading-[1.35] font-bold text-[#141414] transition-colors group-hover:text-[#7349E8] sm:text-[0.9375rem]">
            {product.title}
          </h4>

          <p className="truncate text-[0.75rem] text-[#666666]">
            By {product.author}
          </p>

          <p className="pt-0.5 text-xs font-medium text-[#525252] sm:text-[0.8125rem]">
            Price:{" "}
            <span className="font-semibold text-[#141414] tabular-nums">
              {formattedPrice}
            </span>
          </p>
        </div>
      </article>
    </Link>
  );
};

export default CompactProductCard;

