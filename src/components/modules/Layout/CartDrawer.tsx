"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVOR_BY_ID, FREE_SHIP, PACKS } from "@/data/flavors";
import { money, money2 } from "@/lib/money";
import { flavorHref } from "@/lib/nav";
import type { FlavorId } from "@/types/flavor.types";
import { CartLineRow } from "./CartLineRow";
import { useStore } from "./StoreProvider";

const LOVED: FlavorId[] = ["black", "oat", "half", "vanilla", "double"];

/** Slide-in cart with the free shipping bar and two suggestions. */
export function CartDrawer() {
  const { cart, count, subtotal, panel, open, add } = useStore();
  const router = useRouter();
  if (panel !== "cart") return null;

  const left = Math.max(0, FREE_SHIP - subtotal);
  const shipMsg =
    count === 0 ? `Free US shipping on orders over ${money(FREE_SHIP)}` : left > 0 ? `${money2(left)} away from free shipping` : "You unlocked free shipping";
  const inCart = new Set(cart.map((l) => l.id));
  const recs = LOVED.filter((id) => !inCart.has(id)).slice(0, 2);
  const pack = PACKS[1];

  return (
    <>
      <div className="scrim" onClick={() => open(null)} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="dr-head">
          <h2>
            Your cart <span>{count}</span>
          </h2>
          <button className="round" aria-label="Close cart" onClick={() => open(null)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="ship">
          <span>{shipMsg}</span>
          <div className={`ship-bar ${left > 0 ? "" : "full"}`}>
            <i style={{ width: `${Math.min(100, Math.round((subtotal / FREE_SHIP) * 100))}%` }} />
          </div>
        </div>
        <div className="dr-body">
          {count === 0 && (
            <div className="empty">
              <b>Your fridge is waiting</b>
              <p>Start with Black, our straight cold brew.</p>
              <Link className="btn btn-ink" href={flavorHref("black")}>
                Shop cold brew
              </Link>
            </div>
          )}
          {cart.map((l) => (
            <CartLineRow key={l.key} line={l} />
          ))}
          <div className="sugg">
            <h4>{count ? "Fill the fridge" : "Most loved"}</h4>
            {recs.map((id) => {
              const f = FLAVOR_BY_ID[id];
              return (
                <div className="sg" key={id}>
                  <div className="th" style={{ "--c": f.stage } as CSSProperties}>
                    <img src={f.img.cut} alt="" />
                  </div>
                  <div>
                    <b>{f.name}</b>
                    <span>12 cans · {money(pack.price)}</span>
                  </div>
                  <button onClick={() => add(id)} aria-label={`Add ${f.name} 12-pack`}>
                    Add
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        {count > 0 && (
          <div className="dr-foot">
            <div className="dr-row">
              <span>Subtotal</span>
              <b>{money2(subtotal)}</b>
            </div>
            <button
              className="btn btn-ink btn-block"
              onClick={() => {
                open(null);
                router.push("/checkout");
              }}
            >
              <span>Checkout</span>
              <Icon name="arrow" small />
            </button>
            <p className="small">Taxes and shipping calculated at checkout.</p>
          </div>
        )}
      </aside>
    </>
  );
}
