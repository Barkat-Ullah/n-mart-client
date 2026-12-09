import { Suspense } from "react";
import AllProductsSection from "../../components/pages/AllProductsSection";

function ProductsLoadingFallback() {
  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="h-[164px] w-full animate-pulse rounded-[24px] bg-white/70" />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoadingFallback />}>
      <AllProductsSection />
    </Suspense>
  );
}
