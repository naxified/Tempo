import { FLAVOR_BY_ID, FREE_SHIP } from "@/data/flavors";
import type { SyncLine } from "@/types/order.types";
import { clubPrice, packById } from "@/lib/pricing";
import type { AddOptions, CartLine } from "@/types/cart.types";
import type { FlavorId } from "@/types/flavor.types";

/** Adds a pack, a duo or a mixed box, stacking onto a matching line. */
export function addLine(cart: CartLine[], id: FlavorId, o: AddOptions = {}): CartLine[] {
  const pack = packById(o.pack ?? 12);
  const sub = o.sub ?? 0;
  const price = o.price ?? (sub ? clubPrice(pack.price) : pack.price);
  const opt = o.opt ?? pack.label + (sub ? ` · Fridge Club, every ${sub} weeks` : " · One-time");
  const key = o.key ?? [id, pack.id, sub].join("|");
  const qty = o.qty ?? 1;

  if (cart.some((l) => l.key === key)) return cart.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));

  const line: CartLine = { key, id, name: o.name ?? FLAVOR_BY_ID[id].name, opt, price, qty, pack: pack.id, sub };
  if (o.bundle) line.bundle = o.bundle;
  if (o.picks) line.picks = o.picks;
  return [...cart, line];
}

/** Changes a line's quantity by delta and drops it at zero. */
export function bumpLine(cart: CartLine[], key: string, delta: number): CartLine[] {
  return cart.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0);
}

export function removeLine(cart: CartLine[], key: string): CartLine[] {
  return cart.filter((l) => l.key !== key);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((a, l) => a + l.qty, 0);
}

export function cartSubtotal(cart: CartLine[]): number {
  return cart.reduce((a, l) => a + l.qty * l.price, 0);
}

/** How far the cart is from free shipping, as dollars left and a 0 to 100 bar. */
export function shipping(subtotal: number) {
  return { left: Math.max(0, FREE_SHIP - subtotal), pct: Math.min(100, Math.round((subtotal / FREE_SHIP) * 100)) };
}

/** Lines saved by an older version, or for a flavor that no longer exists, are dropped. */
export function cleanCart(saved: unknown): CartLine[] {
  if (!Array.isArray(saved)) return [];
  return saved.filter((l): l is CartLine => !!l && typeof l === "object" && typeof l.key === "string" && l.id in FLAVOR_BY_ID && l.qty > 0);
}

/** The browser cart as the API wants it. Prices are left out: the API prices every line itself. */
export function toSyncLines(cart: CartLine[]): SyncLine[] {
  return cart.map((l): SyncLine => {
    if (l.bundle) return { bundle: l.bundle, quantity: l.qty, everyWeeks: l.sub };
    if (l.picks?.length) {
      return { picks: l.picks.map((p) => ({ flavorSlug: p.id, quantity: p.qty })), packSize: l.pack === 24 ? 24 : 12, quantity: l.qty, everyWeeks: l.sub };
    }
    return { flavorSlug: l.id, packSize: l.pack, quantity: l.qty, everyWeeks: l.sub };
  });
}
