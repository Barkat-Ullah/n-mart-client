import { useId } from "react";
import type { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import {
  TOP_BRAND_SHOWCASE_COLUMNS,
  type ProductShowcaseColumn,
} from "@/lib/demo-products";
import BrandCard from "../shared/BrandCard";
import CompactProductCard from "../shared/CompactProductCard";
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
  showcaseColumns?: readonly ProductShowcaseColumn[];
  className?: string;
}

const TopBrand = ({
  title = "Top Brand",
  actionLabel = "All Collection",
  actionHref = "/products?view=brands",
  onActionClick,
  brands = TOP_BRANDS,
  onBrandSelect,
  showcaseColumns = TOP_BRAND_SHOWCASE_COLUMNS,
  className,
}: TopBrandProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#ECECEC] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        {/* Upper Block: Top Brand Header + 8 Brand Logo Cards */}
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

        {/* Lower Block: Integrated 3-Column Product Showcase (Onsale / Top Rated / Best Sell) */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {showcaseColumns.map((column) => (
            <div key={column.id} className="min-w-0">
              <div className="mb-4 border-b border-[#DCDCDC]">
                <h3 className="inline-flex min-h-10 items-center rounded-t-[8px] border border-b-0 border-[#DCDCDC] bg-[#E8E8E8]/65 px-4 py-2 text-sm font-bold text-[#141414]">
                  {column.title}
                </h3>
              </div>

              <ul
                role="list"
                className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1"
              >
                {column.products.map((product) => (
                  <li key={product.id} className="min-w-0">
                    <CompactProductCard product={product} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopBrand;
