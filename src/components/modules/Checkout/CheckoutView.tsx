"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { FREE_SHIP } from "@/data/flavors";
import { checkoutTotals } from "@/lib/checkoutTotals";
import { money, money2 } from "@/lib/money";
import { flavorHref } from "@/lib/nav";
import { load } from "@/lib/storage";
import { AddressFields } from "./AddressFields";
import { CheckoutSummary } from "./CheckoutSummary";
import { CodeField } from "./CodeField";
import { OrderPlaced } from "./OrderPlaced";
import { useCheckout } from "./useCheckout";

export function CheckoutView() {
  const { cart, count, ready, clear } = useStore();
  const [code, setCode] = useState<string | null>(null);
  const co = useCheckout(cart, code, clear);
  const totals = checkoutTotals(cart, code);

  // A shopper who joined the list gets their code and email filled in.
  const { set } = co;
  useEffect(() => {
    const saved = load<{ email: string; code: string }>("list");
    if (!saved?.code) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCode(saved.code);
    if (saved.email) set("email", saved.email);
  }, [set]);

  if (co.placed) return <OrderPlaced order={co.placed} />;

  // The cart lives in the browser, so wait for it instead of flashing "empty".
  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (count === 0) {
    return (
      <div className="co-empty">
        <b>Your fridge is waiting</b>
        <p>Add a pack of cold brew to check out.</p>
        <Link className="zb zb-volt" href={flavorHref("black")}>
          Shop cold brew
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="pg-head">
        <p className="zk">
          <span className="zk-dot" />
          Checkout
        </p>
        <h1>Almost cold.</h1>
        <p>Canned the same day it is steeped and shipped cold. Shipping is free over {money(FREE_SHIP)} and on every Fridge Club box.</p>
      </div>
      <div className="co">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            co.submit();
          }}
        >
          <AddressFields form={co.form} invalid={co.invalid} set={co.set} />
          <CodeField applied={code} onApply={setCode} />
          {co.error && (
            <p className="form-err mt-4" role="alert">
              {co.error}
            </p>
          )}
          <button className="zb zb-volt zb-block" type="submit" disabled={co.pending}>
            <span>{co.pending ? "Placing your order" : `Place order · ${money2(totals.total)}`}</span>
            <Icon name="arrow" small />
          </button>
          <p className="co-note text-center">This is a demo store. No card is charged and your order is saved as pending.</p>
        </form>
        <CheckoutSummary cart={cart} totals={totals} code={code} />
      </div>
    </>
  );
}
