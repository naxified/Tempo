import { FREQS } from "@/data/flavors";
import { clubPrice, packById } from "@/lib/pricing";
import type { Pack } from "@/types/flavor.types";

/** What the shopper has picked in the buy box. */
export interface Choice {
  pack: Pack["id"];
  /** Fridge Club instead of a one-time order. */
  sub: boolean;
  freq: (typeof FREQS)[number];
  qty: number;
}

export const FIRST_CHOICE: Choice = { pack: 12, sub: false, freq: 4, qty: 1 };

/** Price of one pack with the Fridge Club discount when it applies. */
export function unitPrice(c: Choice): number {
  const p = packById(c.pack).price;
  return c.sub ? clubPrice(p) : p;
}

/** "12 cans · Fridge Club, every 4 weeks · Qty 2" for the sticky bar. */
export function choiceLabel(c: Choice): string {
  const pack = packById(c.pack);
  return pack.label + (c.sub ? ` · Fridge Club, every ${c.freq} weeks` : " · One-time") + (c.qty > 1 ? ` · Qty ${c.qty}` : "");
}
