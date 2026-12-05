import { httpClient } from "@/lib/httpClient";
import type { Order } from "@/types/order.types";
import type { CheckoutInput } from "@/zod/checkout.validation";

const q = (email: string) => `?email=${encodeURIComponent(email)}`;

export const orderService = {
  place: (cartId: string, input: CheckoutInput) => httpClient.post<Order>("/orders", { cartId, ...input }),
  get: (number: string, email: string) => httpClient.get<Order>(`/orders/${encodeURIComponent(number)}${q(email)}`),
  cancel: (number: string, email: string) => httpClient.post<Order>(`/orders/${encodeURIComponent(number)}/cancel${q(email)}`),
};
