import type { FlavorId, Pack } from "@/types/flavor.types";

export type OrderStatus = "pending" | "paid" | "brewing" | "shipped" | "delivered" | "cancelled";

export interface OrderLine {
  name: string;
  option: string;
  imageUrl: string | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface TimelineStep {
  key: string;
  label: string;
  state: "done" | "current" | "upcoming";
}

export interface Order {
  /** TP-XXXXXX */
  number: string;
  email: string;
  fullName: string;
  shipTo: { address1: string; address2: string | null; city: string; state: string; postalCode: string };
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  discount: number;
  discountCode: string | null;
  total: number;
  arrives: { from: string; to: string } | null;
  timeline: TimelineStep[];
  canCancel: boolean;
  createdAt: string;
}

/** One cart line as the API takes it: a flavor pack, the bestseller duo, or a mixed Fridge Club box. */
export type SyncLine =
  | { flavorSlug: FlavorId; packSize: Pack["id"]; quantity: number; everyWeeks: number }
  | { bundle: "duo"; quantity: number; everyWeeks: number }
  | { picks: { flavorSlug: FlavorId; quantity: number }[]; packSize: 12 | 24; quantity: number; everyWeeks: number };

export interface ServerCart {
  id: string;
  canCount: number;
  subtotal: number;
  shipping: number;
}
