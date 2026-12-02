"use client";

import Category from "./pages/Category";
import Hero from "./pages/Hero";

const HomeSection = () => {
  return (
    <div className="w-full bg-[#ECECEC]">
      <Hero />
      <Category />
    </div>
  );
};

export default HomeSection;
