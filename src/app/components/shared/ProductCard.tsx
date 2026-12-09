"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  image: StaticImageData | string;
  imageAlt?: string;
  title: string;
  author?: string;
  price: string | number;
  oldPrice?: string | number;
  onBuyNow: () => void;
  blendWhite?: boolean;
  eagerImage?: boolean;
  className?: string;
}

function formatPrice(value: string | number, includeCurrency: boolean): string {
  if (typeof value === "string") return value;
  const formatted = value.toFixed(2);
  return includeCurrency ? `$${formatted}` : formatted;
}

const ProductCard = ({
  image,
  imageAlt,
  title,
  author,
  price,
  oldPrice,
  onBuyNow,
  blendWhite = false,
  eagerImage = false,
  className,
}: ProductCardProps) => {
  const cardRef = useRef<HTMLElement>(null);
  const lastPointerTypeRef = useRef<string>("mouse");
  const [isTouchActive, setIsTouchActive] = useState(false);

  // Close touch-toggled hover state when tapping outside this card or pressing Escape
  useEffect(() => {
    if (!isTouchActive) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && cardRef.current && !cardRef.current.contains(target)) {
        setIsTouchActive(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsTouchActive(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTouchActive]);

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    lastPointerTypeRef.current = event.pointerType;
  };

  const handleCardClick = () => {
    const isTouchOrNoHover =
      lastPointerTypeRef.current !== "mouse" ||
      (typeof window !== "undefined" &&
        window.matchMedia("(hover: none)").matches);

    if (isTouchOrNoHover) {
      setIsTouchActive((prev) => !prev);
    }
  };

  const handleBuyNowClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onBuyNow();
  };

  const formattedPrice = formatPrice(price, true);
  const formattedOldPrice =
    oldPrice !== undefined ? formatPrice(oldPrice, false) : undefined;

  return (
    <article
      ref={cardRef}
      data-active={isTouchActive ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onClick={handleCardClick}
      className={cn(
        "group relative flex h-[310px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/80 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:h-[322px] lg:p-6",
        className
      )}
    >
      {/* Default background layer: white-to-soft-peach/pink vertical gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_52%,#FAF0F1_78%,#F7E9E7_100%)]"
      />

      {/* Hover / focus-within / touch-active background layer: white-to-lavender/purple vertical gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_96%,#F4BDF7_0%,transparent_58%),radial-gradient(circle_at_88%_96%,#BDA8FF_0%,transparent_60%),linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_42%,#F5DBFC_74%,#D3C0FF_100%)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-data-[active=true]:opacity-100 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:ease-in-out"
      />

      {/* Product image centered at top */}
      <div className="relative z-10 flex h-[154px] w-full items-center justify-center lg:h-[164px]">
        <div className="relative h-[142px] w-full lg:h-[152px]">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            loading={eagerImage ? "eager" : "lazy"}
            sizes="(max-width: 767px) 220px, (max-width: 1024px) 200px, 180px"
            className={cn(
              "object-contain",
              blendWhite && "mix-blend-multiply"
            )}
          />
        </div>
      </div>

      {/* Bottom text & price / Buy Now region with locked height (zero layout shift) */}
      <div className="relative z-10 flex flex-col gap-3">
        {/* Title slot: single grid cell locks height while crossfading left -> centered */}
        <div className="grid grid-cols-1 grid-rows-1 items-center">
          <div className="col-start-1 row-start-1 text-left opacity-100 group-hover:opacity-0 group-focus-within:opacity-0 group-data-[active=true]:opacity-0 motion-safe:translate-x-0 motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out motion-safe:group-hover:translate-x-2 motion-safe:group-focus-within:translate-x-2 motion-safe:group-data-[active=true]:translate-x-2">
            <h2 className="text-[15px] leading-[1.35] font-bold text-[#141414] lg:text-[16px]">
              {title}
            </h2>
            {author && (
              <p className="mt-0.5 truncate text-xs text-[#666666]">
                By {author}
              </p>
            )}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 text-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-data-[active=true]:opacity-100 motion-safe:-translate-x-2 motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out motion-safe:group-hover:translate-x-0 motion-safe:group-focus-within:translate-x-0 motion-safe:group-data-[active=true]:translate-x-0"
          >
            <span className="block text-[15px] leading-[1.35] font-bold text-[#141414] lg:text-[16px]">
              {title}
            </span>
            {author && (
              <span className="mt-0.5 block truncate text-xs text-[#555555]">
                By {author}
              </span>
            )}
          </div>
        </div>

        {/* Fixed-height bottom slot: Price row fades/slides out, Buy Now pill fades/slides in */}
        <div className="relative grid h-11 grid-cols-1 grid-rows-1 items-center">
          {/* Default state: left-aligned price row */}
          <p className="col-start-1 row-start-1 flex items-baseline gap-2.5 text-left opacity-100 group-hover:pointer-events-none group-hover:opacity-0 group-focus-within:pointer-events-none group-focus-within:opacity-0 group-data-[active=true]:pointer-events-none group-data-[active=true]:opacity-0 motion-safe:translate-y-0 motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-within:-translate-y-2 motion-safe:group-data-[active=true]:-translate-y-2">
            <span className="text-[16px] font-bold text-[#141414] lg:text-[17px]">
              {formattedPrice}
            </span>
            {formattedOldPrice && (
              <span className="text-[13px] font-medium text-[#767676] line-through">
                <span className="sr-only">Original price </span>
                {formattedOldPrice}
              </span>
            )}
          </p>

          {/* Hover / focus-within / touch-active state: full-width Buy Now pill button */}
          <button
            type="button"
            onClick={handleBuyNowClick}
            className="pointer-events-none col-start-1 row-start-1 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#7349E8] px-6 text-sm font-bold text-white opacity-0 shadow-[0_6px_16px_rgba(115,73,232,0.26)] hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-data-[active=true]:pointer-events-auto group-data-[active=true]:opacity-100 motion-safe:translate-y-2 motion-safe:transition-[opacity,transform,background-color] motion-safe:duration-300 motion-safe:ease-in-out motion-safe:active:scale-[0.98] motion-safe:group-hover:translate-y-0 motion-safe:group-focus-within:translate-y-0 motion-safe:group-data-[active=true]:translate-y-0 cursor-pointer"
          >
            Buy Now
            <span className="sr-only"> — {title}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
