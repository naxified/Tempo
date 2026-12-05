"use client";

import { useState, useTransition, type FormEvent } from "react";
import { findOrderAction } from "@/app/orders/_action";
import { OrderDetails } from "@/components/modules/Order/OrderDetails";
import { Icon } from "@/components/shared/Icon";
import type { Order } from "@/types/order.types";
import { orderLookupSchema } from "@/zod/checkout.validation";
import { CancelOrder } from "./CancelOrder";

/** Order number and email in, order card out. */
export function OrderLookup({ initialNumber = "" }: { initialNumber?: string }) {
  const [number, setNumber] = useState(initialNumber);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [pending, startTransition] = useTransition();

  const look = (e: FormEvent) => {
    e.preventDefault();
    const parsed = orderLookupSchema.safeParse({ number, email });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Please check the form.");
    startTransition(async () => {
      const res = await findOrderAction(parsed.data);
      if (res.success) {
        setOrder(res.data);
        setError("");
      } else {
        setOrder(null);
        setError(res.message);
      }
    });
  };

  return (
    <>
      <form className="lookup" onSubmit={look} noValidate>
        <div className="fld">
          <label className="sr" htmlFor="ol-number">
            Order number
          </label>
          <input id="ol-number" placeholder="Order number, like TP-7KQ2X9" value={number} onChange={(e) => setNumber(e.target.value)} autoComplete="off" />
          <label className="sr" htmlFor="ol-email">
            Email
          </label>
          <input
            id="ol-email"
            type="email"
            placeholder="Email you ordered with"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {error && (
            <p className="form-err" role="alert">
              {error}
            </p>
          )}
          <button className="zb zb-volt" type="submit" disabled={pending}>
            {pending ? "Looking" : "Find my order"} <Icon name="arrow" small />
          </button>
        </div>
      </form>
      {order && (
        <div className="mt-10 max-w-[760px]">
          <OrderDetails order={order} actions={<CancelOrder order={order} onCancelled={setOrder} />} />
        </div>
      )}
    </>
  );
}
