import { describe, expect, it } from "vitest";
import type { CartLine } from "@/types/cart.types";
import { checkoutTotals } from "./checkoutTotals";

const line = (o: Partial<CartLine>): CartLine => ({ key: "k", id: "black", name: "Black", opt: "", price: 15, qty: 1, pack: 4, sub: 0, ...o });

describe("checkoutTotals", () => {
  it("charges shipping under the free line", () => {
    expect(checkoutTotals([line({})], null)).toEqual({ subtotal: 15, shipping: 7, discount: 0, total: 22 });
  });

  it("ships Fridge Club orders free and keeps the code off club lines", () => {
    const t = checkoutTotals([line({ price: 31.2, sub: 4, pack: 12 }), line({ key: "b", price: 15 })], "TEMPO25");
    expect(t.shipping).toBe(0);
    expect(t.discount).toBe(3.75);
  });
});
