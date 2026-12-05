import { CLUB, PACKS } from "@/data/flavors";
import type { Pack } from "@/types/flavor.types";

export function packById(id: number): Pack {
  return PACKS.find((p) => p.id === id) ?? PACKS[1];
}

/** The Fridge Club price of a one-time price, rounded to cents. */
export function clubPrice(price: number): number {
  return Math.round(price * CLUB * 100) / 100;
}

/** What one can costs inside a pack. */
export function perCan(price: number, cans: number): number {
  return price / cans;
}

/** Milligrams of caffeine compared with an 8 oz cup of hot coffee (about 95 mg). */
export function cupsOfCoffee(mg: number): number {
  return Math.round((mg / 95) * 2) / 2;
}

/** Percent of the daily value for a nutrition amount like "2.5 g", against the FDA reference amount. */
export function dailyValue(amount: string, max: number): string {
  return Math.round((parseFloat(amount) / max) * 100) + "%";
}
