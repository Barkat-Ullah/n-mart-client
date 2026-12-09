import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailsSection from "@/app/components/pages/ProductDetailsSection";
import {
  getAllProductSlugs,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/product-utils";

interface ProductDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | N-Com",
    };
  }

  return {
    title: `${product.title} | N-Com`,
    description: `${product.description} Sold by ${product.author} on N-Com.`,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailsSection
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
