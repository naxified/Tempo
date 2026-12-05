import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVORS } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";

/** The panel under "Shop": every can on its own colour, plus the variety pack. */
export function MegaMenu() {
  return (
    <div className="mega" role="group" aria-label="Shop by flavor">
      <div className="wrap mega-in">
        <div className="mega-list">
          {FLAVORS.map((f) => (
            <Link key={f.id} href={flavorHref(f.id)} className="mega-can" style={{ "--mc": f.sbg, "--mg": f.sgl } as CSSProperties}>
              <span className="mega-shot">
                <img src={f.img.cut} alt="" />
              </span>
              <span className="mega-t">
                <b>{f.name}</b>
                <small>
                  {f.tempo} · {f.mg} mg
                </small>
              </span>
            </Link>
          ))}
        </div>
        <Link href="/#lineup" className="mega-all">
          <span className="mega-k">Not sure yet?</span>
          <b>Variety 12-pack</b>
          <small>Two of every flavor. Free shipping.</small>
          <span className="mega-go">
            Shop all flavors <Icon name="arrow" />
          </span>
        </Link>
      </div>
    </div>
  );
}
