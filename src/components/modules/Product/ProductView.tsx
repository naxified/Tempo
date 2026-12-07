"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";
import type { FlavorId } from "@/types/flavor.types";
import { BuyBox } from "./Buy/BuyBox";
import { choiceLabel, FIRST_CHOICE, unitPrice, type Choice } from "./Buy/choice";
import { FlavorReviews } from "./Sections/FlavorReviews";
import { NutritionLabel } from "./Sections/NutritionLabel";
import { PairsWell } from "./Sections/PairsWell";
import { Serves } from "./Sections/Serves";
import { StickyBar } from "./Sections/StickyBar";
import { TastingNotes } from "./Sections/TastingNotes";
import { CanStage } from "./Stage/CanStage";
import { scrollToY } from "@/lib/smoothScroll";

/**
 * One flavor page. Picking another flavor stays on the page so the can can turn over to it;
 * the address bar follows along.
 */
export function ProductView({ initial }: { initial: FlavorId }) {
  const { add, added } = useStore();
  const [id, setId] = useState(initial);
  const [view, setView] = useState(0);
  const [choice, setChoice] = useState<Choice>(FIRST_CHOICE);
  const [sticky, setSticky] = useState(false);
  const top = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const f = FLAVOR_BY_ID[id];

  const pick = (next: FlavorId) => {
    if (next === id) return;
    setId(next);
    setView(0);
    window.history.replaceState(null, "", flavorHref(next));
    document.title = `${FLAVOR_BY_ID[next].name} · Tempo Cold Brew`;
  };

  // The sticky bar shows once the buy box has scrolled up under the header.
  useEffect(() => {
    const onScroll = () => {
      const r = box.current?.getBoundingClientRect();
      if (r) setSticky(r.bottom < 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addMain = () => add(f.id, { pack: choice.pack, sub: choice.sub ? choice.freq : 0, qty: choice.qty });
  const done = added === f.id;
  const total = unitPrice(choice) * choice.qty;
  const label = done ? "Added to cart" : choice.sub ? "Start Fridge Club" : "Add to cart";

  return (
    <div className="z xp">
      <section className="xp-top" ref={top} style={{ backgroundColor: f.sbg }} aria-labelledby="xp-h">
        <div className="wrap xp-grid">
          <CanStage flavor={f} view={view} onView={setView} top={top} />
          <BuyBox flavor={f} choice={choice} onChoice={(c) => setChoice((p) => ({ ...p, ...c }))} onFlavor={pick} onAdd={addMain} added={done} box={box} />
        </div>
      </section>
      <TastingNotes flavor={f} />
      <NutritionLabel flavor={f} />
      <Serves flavor={f} />
      <FlavorReviews flavor={f} />
      <PairsWell
        flavor={f}
        onOpen={(next) => {
          pick(next);
          scrollToY(0);
        }}
      />
      <StickyBar flavor={f} show={sticky} option={choiceLabel(choice)} label={label} total={total} done={done} onAdd={addMain} />
    </div>
  );
}
