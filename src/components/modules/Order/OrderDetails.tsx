import type { ReactNode } from "react";
import { shortDate } from "@/lib/dates";
import { money2 } from "@/lib/money";
import type { Order } from "@/types/order.types";

/** One order: status, progress, where it ships, the lines and the totals. */
export function OrderDetails({ order: o, actions }: { order: Order; actions?: ReactNode }) {
  return (
    <div className="ord">
      <div className="ord-top">
        <b>{o.number}</b>
        <span className={`ord-pill ${o.status}`}>{o.status}</span>
      </div>
      {o.status !== "cancelled" && (
        <ol className="ord-steps">
          {o.timeline.map((t) => (
            <li key={t.key} className={t.state}>
              <i />
              {t.label}
            </li>
          ))}
        </ol>
      )}
      <div className="ord-meta">
        <div>
          <span>Placed</span>
          <p>{shortDate(o.createdAt)}</p>
        </div>
        <div>
          <span>Arrives</span>
          <p>{o.arrives ? `${shortDate(o.arrives.from)} to ${shortDate(o.arrives.to)}` : "Not shipping"}</p>
        </div>
        <div>
          <span>Ships to</span>
          <p>
            {o.fullName}, {o.shipTo.city}, {o.shipTo.state}
          </p>
        </div>
      </div>
      {o.lines.map((l, i) => (
        <div className="co-line" key={i}>
          <div>
            <b>
              {l.quantity} × {l.name}
            </b>
            <div className="opt">{l.option}</div>
          </div>
          <span className="pr">{money2(l.lineTotal)}</span>
        </div>
      ))}
      <div className="co-tot">
        <div>
          <span>Subtotal</span>
          <span>{money2(o.subtotal)}</span>
        </div>
        <div>
          <span>Shipping</span>
          <span>{o.shipping ? money2(o.shipping) : "Free"}</span>
        </div>
        {o.discount > 0 && (
          <div className="save">
            <span>First box {o.discountCode}</span>
            <span>−{money2(o.discount)}</span>
          </div>
        )}
        <div className="grand">
          <span>Total</span>
          <span>{money2(o.total)}</span>
        </div>
      </div>
      {actions}
    </div>
  );
}
