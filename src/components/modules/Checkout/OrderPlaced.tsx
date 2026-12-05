import Link from "next/link";
import { OrderDetails } from "@/components/modules/Order/OrderDetails";
import { Icon } from "@/components/shared/Icon";
import type { Order } from "@/types/order.types";

/** Thank-you screen shown in place of the form once the order is in. */
export function OrderPlaced({ order }: { order: Order }) {
  const first = order.fullName.split(" ")[0];
  return (
    <>
      <div className="placed" role="status">
        <div className="ei">
          <Icon name="check" />
        </div>
        <h1>Thank you, {first}.</h1>
        <p>
          Order {order.number} is in. Keep the number and {order.email} handy to track it any time.
        </p>
      </div>
      <div className="mx-auto max-w-[760px]">
        <OrderDetails
          order={order}
          actions={
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="zb zb-volt" href={`/orders?n=${order.number}`}>
                Track your order
              </Link>
              <Link className="zb zb-ghost" href="/">
                Keep exploring
              </Link>
            </div>
          }
        />
      </div>
    </>
  );
}
