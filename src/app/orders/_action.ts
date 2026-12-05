"use server";

import { attempt } from "@/lib/action";
import { orderService } from "@/services/order.services";
import type { ActionResult } from "@/types/api.types";
import type { Order } from "@/types/order.types";
import { orderLookupSchema, type OrderLookupInput } from "@/zod/checkout.validation";

const check = (input: OrderLookupInput) => {
  const parsed = orderLookupSchema.safeParse(input);
  return parsed.success
    ? { ok: true as const, data: parsed.data }
    : { ok: false as const, message: parsed.error.issues[0]?.message ?? "Please check the form." };
};

/** Finds an order by its number and the email it was placed with. */
export async function findOrderAction(input: OrderLookupInput): Promise<ActionResult<Order>> {
  const c = check(input);
  if (!c.ok) return { success: false, message: c.message };
  return attempt(() => orderService.get(c.data.number, c.data.email), "Order found");
}

/** Cancels an order that has not started brewing. */
export async function cancelOrderAction(input: OrderLookupInput): Promise<ActionResult<Order>> {
  const c = check(input);
  if (!c.ok) return { success: false, message: c.message };
  return attempt(() => orderService.cancel(c.data.number, c.data.email), "Order cancelled");
}
