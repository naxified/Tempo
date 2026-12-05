"use client";

import Link from "next/link";
import type { CSSProperties, RefObject } from "react";
import { RatingStars } from "@/components/shared/Stars";
import { FREE_SHIP } from "@/data/flavors";
import type { Flavor, FlavorId } from "@/types/flavor.types";
import { AddRow } from "./AddRow";
import { Assurances } from "./Assurances";
import { CaffeineBar } from "./CaffeineBar";
import { unitPrice, type Choice } from "./choice";
import { Details } from "./Details";
import { PackPicker } from "./PackPicker";
import { PurchaseType } from "./PurchaseType";
import { Swatches } from "./Swatches";

interface Props {
  flavor: Flavor;
  choice: Choice;
  onChoice: (c: Partial<Choice>) => void;
  onFlavor: (id: FlavorId) => void;
  onAdd: () => void;
  added: boolean;
  box: RefObject<HTMLDivElement | null>;
}

/** Everything to the right of the can: name, rating, options and the add button. */
export function BuyBox({ flavor: f, choice, onChoice, onFlavor, onAdd, added, box }: Props) {
  const total = unitPrice(choice) * choice.qty;
  const label = added ? "Added to cart" : choice.sub ? "Start Fridge Club" : "Add to cart";
  const added0 = parseFloat(f.nut.added);

  return (
    <div className="xp-buy" ref={box}>
      <nav className="xp-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#lineup">Cold brew</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{f.name}</span>
      </nav>
      <p className="zk">
        <span className="zk-dot" style={{ background: f.sbg } as CSSProperties} />
        {f.line}
      </p>
      <h1 id="xp-h" className="xp-h" key={`h${f.id}`}>
        {f.name}
      </h1>
      <a className="xp-rate" href="#reviews">
        <RatingStars rating={f.rating} />
        <b>{f.rating.toFixed(1)}</b>
        <span>{f.reviews.toLocaleString("en-US")} reviews</span>
      </a>
      <p className="xp-desc">{f.short}</p>
      <div className="xp-pills">
        <span>{f.cal} calories</span>
        <span>{added0 ? `${f.nut.added} added sugar` : "No added sugar"}</span>
        <span>Dairy-free</span>
        <span>Vegan</span>
      </div>

      <Swatches flavor={f} onPick={onFlavor} />
      <PackPicker value={choice.pack} sub={choice.sub} onPick={(pack) => onChoice({ pack })} />
      <PurchaseType choice={choice} onChange={onChoice} />
      <AddRow qty={choice.qty} onQty={(qty) => onChoice({ qty })} label={label} total={total} done={added} onAdd={onAdd} />
      <Assurances shipsFree={choice.sub || total >= FREE_SHIP} />
      <CaffeineBar flavor={f} />
      <Details flavor={f} />
    </div>
  );
}
