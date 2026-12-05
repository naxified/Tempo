import { httpClient } from "@/lib/httpClient";
import type { ServerCart, SyncLine } from "@/types/order.types";

export const cartService = {
  create: () => httpClient.post<ServerCart>("/carts"),
  sync: (cartId: string, lines: SyncLine[]) => httpClient.put<ServerCart>(`/carts/${cartId}/items`, { lines }),
};
