"use client";

import type { CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { money2 } from "@/lib/money";
import type { CartLine } from "@/types/cart.types";
import { useStore } from "./StoreProvider";

/** One cart line: can thumb, options, quantity and remove. */
export function CartLineRow({ line }: { line: CartLine }) {
  const { change, remove, say } = useStore();
  const f = FLAVOR_BY_ID[line.id];
  return (
    <div className="line">
      <div className="th" style={{ "--c": f.stage } as CSSProperties}>
        <img src={f.img.cut} alt="" />
      </div>
      <div>
        <b>{line.name}</b>
        <span className="lopt">{line.opt}</span>
        <div className="qty sm">
          <button aria-label="Decrease" onClick={() => change(line.key, -1)}>
            <Icon name="minus" small />
          </button>
          <span>{line.qty}</span>
          <button aria-label="Increase" onClick={() => change(line.key, 1)}>
            <Icon name="plus" small />
          </button>
        </div>
      </div>
      <div className="line-r">
        <span className="tot">{money2(line.qty * line.price)}</span>
        <button
          className="rm"
          onClick={() => {
            remove(line.key);
            say(`${line.name} removed`);
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
