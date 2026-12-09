import type { Metadata } from "next";
import ShippingSection from "@/app/components/pages/ShippingSection";

export const metadata: Metadata = {
  title: "Shipping | N-Com",
  description:
    "Enter your shipping address and choose a delivery method for your N-Com order.",
};

export default function ShippingPage() {
  return <ShippingSection />;
}
