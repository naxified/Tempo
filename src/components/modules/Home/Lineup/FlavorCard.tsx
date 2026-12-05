import Link from "next/link";
import type { CSSProperties } from "react";
import { AddPackButton } from "@/components/shared/AddPackButton";
import { Stars } from "@/components/shared/Stars";
import { BIG_WORD, PACKS } from "@/data/flavors";
import { money, money2 } from "@/lib/money";
import { flavorHref } from "@/lib/nav";
import type { Flavor } from "@/types/flavor.types";

/**
 * One can on its splash colour, with a giant flavor word behind it and a quick add.
 * With `onOpen` the card swaps the flavor in place instead of loading its page.
 */
export function FlavorCard({ flavor: f, index, onOpen }: { flavor: Flavor; index: number; onOpen?: (id: Flavor["id"]) => void }) {
  const pack = PACKS[1];
  const style = { "--bg": f.sbg, "--gl": f.sgl, "--d": `${(index % 3) * 0.07}s`, "--fl": f.fl } as CSSProperties;
  return (
    <article className="zc rv" style={style}>
      <Link
        className="zc-link"
        href={flavorHref(f.id)}
        aria-label={`${f.name}, view flavor`}
        onClick={
          onOpen &&
          ((e) => {
            e.preventDefault();
            onOpen(f.id);
          })
        }
      />
      <div className="zc-shot">
        <span className="zc-w" aria-hidden="true">
          {BIG_WORD[f.id]}
        </span>
        <img className="zc-can" src={f.img.cut} alt={`Tempo ${f.name} cold brew can`} loading="lazy" />
        <span className="zc-tag">
          {f.tempo} · {f.mg} mg
        </span>
      </div>
      <div className="zc-body">
        <div className="zc-top">
          <h3 className="zc-h">{f.name}</h3>
          <span className="zc-rate">
            <Stars size="sm" />
            {f.rating.toFixed(1)} <small>({f.reviews.toLocaleString("en-US")})</small>
          </span>
        </div>
        <p className="zc-line">{f.notes.join(" · ")}</p>
        <div className="zc-buy">
          <span className="zc-price">
            <b>{money(pack.price)}</b>
            <small>12 cans · {money2(pack.price / pack.id)} each</small>
          </span>
          <AddPackButton flavor={f} className="zc-add" />
        </div>
      </div>
    </article>
  );
}
