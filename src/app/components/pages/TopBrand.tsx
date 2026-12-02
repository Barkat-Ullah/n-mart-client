import { useId } from "react";
import type { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import BrandCard from "../shared/BrandCard";
import SectionHeader from "../shared/SectionHeader";

import husqvarnaLogo from "../../../../public/brand/husqvarma.png";
import zaraLogo from "../../../../public/brand/zara.png";
import caraLogo from "../../../../public/brand/cara.png";
import lufthansaLogo from "../../../../public/brand/lufthansa.png";
import necxLogo from "../../../../public/brand/necx.png";
import barbieLogo from "../../../../public/brand/barbie.png";
import amazonLogo from "../../../../public/brand/amazon.png";
import pumaLogo from "../../../../public/brand/fuma.png";

export interface BrandItem {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly logo: StaticImageData | string;
  readonly href?: string;
}

export const TOP_BRANDS: readonly BrandItem[] = [
  { id: "husqvarna", name: "Husqvarna", slug: "husqvarna", logo: husqvarnaLogo },
  { id: "zara", name: "ZARA", slug: "zara", logo: zaraLogo },
  { id: "cara", name: "CARA", slug: "cara", logo: caraLogo },
  { id: "lufthansa", name: "Lufthansa", slug: "lufthansa", logo: lufthansaLogo },
  { id: "necx", name: "NECX", slug: "necx", logo: necxLogo },
  { id: "barbie", name: "Barbie", slug: "barbie", logo: barbieLogo },
  { id: "amazon", name: "Amazon", slug: "amazon", logo: amazonLogo },
  { id: "puma", name: "Puma", slug: "puma", logo: pumaLogo },
] as const;

export interface TopBrandProps {
  title?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  brands?: readonly BrandItem[];
  onBrandSelect?: (brand: BrandItem) => void;
  className?: string;
}

const TopBrand = ({
  title = "Top Brand",
  actionLabel = "All Collection",
  actionHref = "/products?view=brands",
  onActionClick,
  brands = TOP_BRANDS,
  onBrandSelect,
  className,
}: TopBrandProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#ECECEC] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        <SectionHeader
          title={title}
          headingId={headingId}
          actionLabel={actionLabel}
          actionHref={onActionClick ? undefined : actionHref}
          onActionClick={onActionClick}
          className="mb-6 md:mb-7 lg:mb-8"
        />

        <ul
          role="list"
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5"
        >
          {brands.map((brand) => {
            const destination = brand.href ?? `/products?brand=${brand.slug}`;

            return (
              <li key={brand.id} className="min-w-0">
                <BrandCard
                  name={brand.name}
                  logo={brand.logo}
                  href={onBrandSelect ? undefined : destination}
                  onClick={
                    onBrandSelect ? () => onBrandSelect(brand) : undefined
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default TopBrand;

