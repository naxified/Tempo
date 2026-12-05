import type { FlavorId, Pack } from "@/types/flavor.types";

export interface Pick {
  id: FlavorId;
  qty: number;
}

export interface CartLine {
  /** Flavor, pack and frequency joined, so the same choice stacks into one line. */
  key: string;
  /** The flavor whose can shows in the cart. */
  id: FlavorId;
  name: string;
  opt: string;
  price: number;
  qty: number;
  pack: Pack["id"];
  /** Weeks between Fridge Club deliveries. 0 for a one-time order. */
  sub: number;
  /** A ready-made mix ("duo") instead of one flavor. */
  bundle?: "duo";
  /** The cans in a mixed Fridge Club box. */
  picks?: Pick[];
}

export interface AddOptions {
  pack?: Pack["id"];
  /** Delivery every n weeks. Empty for a one-time order. */
  sub?: number;
  qty?: number;
  /** Fixed name, option line, price and key, for the duo and mixed boxes. */
  name?: string;
  opt?: string;
  price?: number;
  key?: string;
  bundle?: "duo";
  picks?: Pick[];
}
