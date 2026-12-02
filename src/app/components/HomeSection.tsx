"use client";

import BestSeller from "./pages/BestSeller";
import Category from "./pages/Category";
import FeaturedProducts from "./pages/FeaturedProducts";
import FlashDeals from "./pages/FlashDeals";
import Hero from "./pages/Hero";
import Newsletter from "./pages/Newsletter";
import TopBrand from "./pages/TopBrand";

const HomeSection = () => {
  return (
    <div className="w-full bg-[#ECECEC]">
      <Hero />
      <Category />
      <FeaturedProducts />
      <FlashDeals />
      <BestSeller />
      <TopBrand />
      <Newsletter />
    </div>
  );
};

export default HomeSection;
