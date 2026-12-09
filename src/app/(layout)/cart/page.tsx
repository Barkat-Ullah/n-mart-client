import type { Metadata } from "next";
import CartSection from "@/app/components/pages/CartSection";

export const metadata: Metadata = {
  title: "Cart Page | N-Com",
  description:
    "Review items in your N-Com shopping cart, apply coupon codes, and complete your order.",
};

export default function CartPage() {
  return <CartSection />;
}
