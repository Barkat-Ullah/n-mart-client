import type { Metadata } from "next";
import PaymentSection from "@/app/components/pages/PaymentSection";

export const metadata: Metadata = {
  title: "Payment Details | N-Com",
  description:
    "Select your payment method, review billing details, and confirm your N-Com order.",
};

export default function PaymentPage() {
  return <PaymentSection />;
}
