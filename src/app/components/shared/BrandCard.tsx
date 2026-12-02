import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BrandCardProps {
  name: string;
  logo: StaticImageData | string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const BrandCard = ({
  name,
  logo,
  href,
  onClick,
  className,
}: BrandCardProps) => {
  const cardSurface = (
    <article
      className={cn(
        "rounded-[18px] border border-[#F0F0F0] bg-white p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow] duration-200 group-hover:border-[#E2DCFB] group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] sm:p-3",
        className
      )}
    >
      <div className="flex min-h-[76px] w-full items-center justify-center rounded-[12px] bg-[#F3F3F3] px-4 py-4 transition-colors duration-200 group-hover:bg-[#F7F7F7] sm:min-h-[86px] sm:px-6 lg:min-h-[94px]">
        <Image
          src={logo}
          alt={name}
          width={typeof logo === "string" ? 140 : undefined}
          height={typeof logo === "string" ? 44 : undefined}
          loading="lazy"
          sizes="(max-width: 767px) 38vw, 18vw"
          className="block h-auto w-auto max-h-[32px] max-w-[78%] object-contain sm:max-h-[38px] lg:max-h-[42px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105"
        />
      </div>
    </article>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="group block w-full rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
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
        className="group block w-full rounded-[18px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
      >
        {cardSurface}
      </button>
    );
  }

  return cardSurface;
};

export default BrandCard;

