import type { Metadata } from "next";
import { CheckoutView } from "@/components/modules/Checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <CheckoutView />
      </div>
    </section>
  );
}
