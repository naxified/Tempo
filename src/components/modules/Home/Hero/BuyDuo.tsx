"use client";

import { useStore } from "@/components/modules/Layout/StoreProvider";
import { DUO } from "@/data/hero";
import { FLAVOR_BY_ID, PACKS } from "@/data/flavors";
import { money } from "@/lib/money";

/** The bestseller duo in one tap: six Black and six Cacao Oat. */
export function BuyDuo() {
  const { add, added } = useStore();
  const [a, b] = DUO.map((id) => FLAVOR_BY_ID[id]);
  const price = PACKS[1].price;
  const done = added === "duo";

  return (
    <div className="zs-buy">
      <span className="zs-buy-th" aria-hidden="true">
        <img src={a.img.cut} alt="" />
        <img src={b.img.cut} alt="" />
      </span>
      <span className="zs-buy-t">
        <b>Bestseller duo</b>
        <small>
          6 {a.name} + 6 {b.name} · 12 cans
        </small>
      </span>
      <button
        className={`zs-buy-btn ${done ? "done" : ""}`}
        aria-label={`Add the bestseller duo, 12 cans, ${money(price)}`}
        onClick={() =>
          add(a.id, {
            key: "duo|12",
            name: "Bestseller duo · 12 cans",
            opt: `6 ${a.name} + 6 ${b.name} · One-time`,
            price,
            bundle: "duo",
            picks: [
              { id: a.id, qty: 6 },
              { id: b.id, qty: 6 },
            ],
          })
        }
      >
        <span>{done ? "Added" : "Add duo"}</span>
        <span className="zf-sep" aria-hidden="true" />
        <span>{money(price)}</span>
      </button>
    </div>
  );
}
