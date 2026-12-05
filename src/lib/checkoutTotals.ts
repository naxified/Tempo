import { FREE_SHIP } from "@/data/flavors";
import type { CartLine } from "@/types/cart.types";

/** Flat US cold-pack shipping under the free shipping line. */
export const SHIPPING_FEE = 7;

/** The list code takes this share off one-time lines. */
export const FIRST_BOX_DISCOUNT = 0.25;

/** TEMPO25, or a personal code like TEMPO25-7KQ2. */
export const CODE_PATTERN = /^TEMPO25(-[A-Z0-9]{4})?$/;

const cents = (n: number) => Math.round(n * 100) / 100;

/**
 * The totals shown before the order is placed. The API prices the order again,
 * so these only have to match it, not be trusted by it.
 */
export function checkoutTotals(cart: CartLine[], code: string | null) {
  const subtotal = cents(cart.reduce((a, l) => a + l.qty * l.price, 0));
  const member = cart.some((l) => l.sub > 0);
  const oneOff = cart.filter((l) => !l.sub).reduce((a, l) => a + l.qty * l.price, 0);
  const shipping = member || subtotal >= FREE_SHIP ? 0 : SHIPPING_FEE;
  // Fridge Club lines already save 20%, so the code only touches one-time lines.
  const discount = code ? cents(oneOff * FIRST_BOX_DISCOUNT) : 0;
  return { subtotal, shipping, discount, total: cents(subtotal + shipping - discount) };
}
