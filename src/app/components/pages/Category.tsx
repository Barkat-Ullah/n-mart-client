import { useId } from "react";
import type { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import CategoryCard from "../shared/CategoryCard";
import SectionHeader from "../shared/SectionHeader";

import routersImg from "../../../../public/category/routers.png";
import electronicsImg from "../../../../public/category/electroniics.png";
import mobileImg from "../../../../public/category/mobile.png";
import accessoriesImg from "../../../../public/category/accesories.png";
import computerImg from "../../../../public/category/computer.png";
import lifestyleImg from "../../../../public/category/lifestyle.png";
import medicineImg from "../../../../public/category/medicine.png";
import plasticImg from "../../../../public/category/plastic.png";
import kitchenImg from "../../../../public/category/kitchen.png";
import watchImg from "../../../../public/category/watch.png";
import shoeImg from "../../../../public/category/shoe.png";
import gadgetsImg from "../../../../public/category/gadgets.png";

export interface CategoryItem {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly image: StaticImageData | string;
  readonly href?: string;
}

export const CATEGORY_ITEMS: readonly CategoryItem[] = [
  { id: "routers", name: "Routers", slug: "routers", image: routersImg },
  {
    id: "electronics",
    name: "Electronics",
    slug: "electronics",
    image: electronicsImg,
  },
  { id: "mobile", name: "Mobile", slug: "mobile", image: mobileImg },
  {
    id: "accessories",
    name: "Accessories",
    slug: "accessories",
    image: accessoriesImg,
  },
  { id: "computer", name: "Computer", slug: "computer", image: computerImg },
  { id: "lifestyle", name: "Lifestyle", slug: "lifestyle", image: lifestyleImg },
  { id: "medicine", name: "Medicine", slug: "medicine", image: medicineImg },
  { id: "plastic", name: "Plastic", slug: "plastic", image: plasticImg },
  { id: "kitchen", name: "Kitchen", slug: "kitchen", image: kitchenImg },
  { id: "watch", name: "Watch", slug: "watch", image: watchImg },
  { id: "shoe", name: "Shoe", slug: "shoe", image: shoeImg },
  { id: "gadgets", name: "Gadgets", slug: "gadgets", image: gadgetsImg },
] as const;

export interface CategorySectionProps {
  title?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
  onViewAll?: () => void;
  categories?: readonly CategoryItem[];
  onCategorySelect?: (category: CategoryItem) => void;
  className?: string;
}

const Category = ({
  title = "Category",
  viewAllLabel = "View All",
  viewAllHref = "/products",
  onViewAll,
  categories = CATEGORY_ITEMS,
  onCategorySelect,
  className,
}: CategorySectionProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#ECECEC] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-340 px-4 py-8 sm:px-6 md:py-10 lg:px-10 lg:py-12">
        <SectionHeader
          title={title}
          headingId={headingId}
          actionLabel={viewAllLabel}
          actionHref={onViewAll ? undefined : viewAllHref}
          onActionClick={onViewAll}
          className="mb-6 md:mb-7 lg:mb-8"
        />

        <ul
          role="list"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 md:gap-4 lg:grid-cols-6 lg:gap-4 xl:gap-5"
        >
          {categories.map((category) => {
            const destination =
              category.href ?? `/products?category=${category.slug}`;

            return (
              <li key={category.id} className="min-w-0">
                <CategoryCard
                  name={category.name}
                  image={category.image}
                  href={onCategorySelect ? undefined : destination}
                  onClick={
                    onCategorySelect
                      ? () => onCategorySelect(category)
                      : undefined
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

export default Category;
