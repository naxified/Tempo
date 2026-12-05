import { FLAVOR_IDS } from "@/data/flavors";
import type { FlavorId } from "@/types/flavor.types";

/** How many of each can are in a Fridge Club box. Flavors with none are left out. */
export type Picks = Partial<Record<FlavorId, number>>;

export const BOX_SIZES = [12, 24] as const;
export type BoxSize = (typeof BOX_SIZES)[number];

/** The mix we start every visitor on. */
export const STARTER: Picks = { black: 3, oat: 3, half: 2 };

/** The order "Fill the rest for me" deals cans in. */
const FILL_ORDER: FlavorId[] = ["black", "oat", "half", "vanilla", "cacao", "double"];

export function boxTotal(picks: Picks): number {
  return Object.values(picks).reduce((a, n) => a + (n ?? 0), 0);
}

/** Sets one flavor's count, dropping it when it reaches zero. */
export function setPick(picks: Picks, id: FlavorId, n: number): Picks {
  const next = { ...picks, [id]: Math.max(0, n) };
  if (!next[id]) delete next[id];
  return next;
}

/** Takes cans off the last-picked flavors until the box fits. */
export function trimTo(picks: Picks, size: number): Picks {
  const next = { ...picks };
  let total = boxTotal(next);
  for (const id of (Object.keys(next) as FlavorId[]).reverse()) {
    while (total > size && (next[id] ?? 0) > 0) {
      next[id] = (next[id] ?? 0) - 1;
      total--;
    }
    if (!next[id]) delete next[id];
  }
  return next;
}

/** Deals one can of each flavor in turn until the box is full. */
export function fillRest(picks: Picks, size: number): Picks {
  const next = { ...picks };
  let total = boxTotal(next);
  for (let k = 0; total < size; k++, total++) {
    const id = FILL_ORDER[k % FILL_ORDER.length];
    next[id] = (next[id] ?? 0) + 1;
  }
  return next;
}

/** One entry per can, in lineup order, for the fridge shelves. */
export function slotList(picks: Picks): FlavorId[] {
  return FLAVOR_IDS.flatMap((id) => Array<FlavorId>(picks[id] ?? 0).fill(id));
}

/** The flavor with the most cans, shown as the box's thumb in the cart. */
export function mainFlavor(picks: Picks): FlavorId {
  return [...FLAVOR_IDS].sort((a, b) => (picks[b] ?? 0) - (picks[a] ?? 0))[0];
}
