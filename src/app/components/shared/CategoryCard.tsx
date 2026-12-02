import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface CategoryCardProps {
  name: string;
  image: StaticImageData | string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const CategoryCard = ({
  name,
  image,
  href,
  onClick,
  className,
}: CategoryCardProps) => {
  const cardSurface = (
    <article
      className={cn(
        "@container grid aspect-[1/1.02] w-full grid-rows-[1fr_auto] items-center justify-items-center gap-3 rounded-[20px] border-[1.5px] border-white/95 bg-[#F7F7F7] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-[background-color,border-color,box-shadow] duration-200 group-hover:border-white group-hover:bg-white group-hover:shadow-[0_10px_26px_rgba(0,0,0,0.06)] @[175px]:rounded-[22px] @[175px]:p-5",
        className
      )}
    >
      <Image
        src={image}
        alt=""
        width={typeof image === "string" ? 240 : undefined}
        height={typeof image === "string" ? 200 : undefined}
        loading="lazy"
        sizes="(max-width: 639px) 42vw, (max-width: 767px) 28vw, (max-width: 1023px) 22vw, 15vw"
        className="block h-auto w-auto max-h-[68px] max-w-[82%] object-contain @[150px]:max-h-[80px] @[185px]:max-h-[94px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105"
      />
      <h3 className="text-center text-[13px] leading-tight font-bold tracking-[-0.01em] text-[#1A1A1A] @[150px]:text-[14px] @[185px]:text-[15px]">
        {name}
      </h3>
    </article>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="group block w-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        {cardSurface}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group block w-full rounded-[20px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
      >
        {cardSurface}
      </button>
    );
  }

  return cardSurface;
};

export default CategoryCard;
