"use client";

import { useCallback, useState, useTransition } from "react";
import { placeOrderAction } from "@/app/checkout/_action";
import { toSyncLines } from "@/lib/cartLines";
import type { CartLine } from "@/types/cart.types";
import type { Order } from "@/types/order.types";
import { checkoutSchema } from "@/zod/checkout.validation";
import type { CheckoutForm } from "./AddressFields";

const EMPTY: CheckoutForm = { email: "", fullName: "", address1: "", address2: "", city: "", state: "", postalCode: "" };

/** Form state, validation and submit for checkout. Empties the cart once the order is placed. */
export function useCheckout(cart: CartLine[], code: string | null, onPlaced: () => void) {
  const [form, setForm] = useState<CheckoutForm>(EMPTY);
  const [invalid, setInvalid] = useState<keyof CheckoutForm | null>(null);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);
  const [pending, start] = useTransition();

  // Stable, so pages can fill a field from an effect.
  const set = useCallback(<K extends keyof CheckoutForm>(k: K, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setInvalid((i) => (i === k ? null : i));
    setError("");
  }, []);

  const submit = () => {
    const parsed = checkoutSchema.safeParse({ ...form, discountCode: code ?? undefined });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setInvalid((issue?.path[0] as keyof CheckoutForm) ?? null);
      setError(issue?.message ?? "Please check the form.");
      return;
    }
    start(async () => {
      const res = await placeOrderAction(toSyncLines(cart), parsed.data);
      if (!res.success) return setError(res.message);
      onPlaced();
      setPlaced(res.data);
      window.scrollTo({ top: 0 });
    });
  };

  return { form, set, invalid, error, pending, placed, submit };
}
