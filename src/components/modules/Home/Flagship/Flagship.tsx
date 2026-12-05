"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { AddPackButton } from "@/components/shared/AddPackButton";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { FLAVOR_BY_ID, PACKS } from "@/data/flavors";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { money, money2 } from "@/lib/money";
import { isStatic } from "@/lib/motion";
import { flavorHref } from "@/lib/nav";
import { flyFrame } from "./flyScene";

const CALLOUTS = [
  { b: "100% arabica", s: "Brazil and Colombia" },
  { b: "Steeped 18 hours", s: "Never heated" },
  { b: "12 fl oz can", s: "Endlessly recyclable" },
];

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** Black, the can the company is built around. The hero can lands here as you scroll. */
export function Flagship() {
  const f = FLAVOR_BY_ID.black;
  const pack = PACKS[1];
  const card = useRef<HTMLElement>(null);
  const fly = useRef<HTMLImageElement>(null);

  useScrollFrame(() => {
    if (card.current && fly.current) flyFrame(card.current, fly.current, isStatic());
  });

  return (
    <>
      <img className="zf1-fly" ref={fly} src={f.img.cut} alt="" aria-hidden="true" />
      <section className="zf1" id="flagship" aria-labelledby="zf1-h">
        <div className="wrap">
          <article className="zf1-card" ref={card}>
            <div className="zf1-copy">
              <p className="zk rv">
                <span className="zk-dot" />
                The flagship · No. 01
              </p>
              <h2 id="zf1-h" className="zf1-h rv" style={d(".06s")}>
                Black cold brew. <em>Nothing else.</em>
              </h2>
              <p className="zf1-p rv" style={d(".12s")}>
                {f.short} Two ingredients, one slow method, and the can we built the whole company around.
              </p>
              <ul className="zf1-stats rv" style={d(".18s")}>
                <li>
                  <b>{f.mg}</b>
                  <span>mg caffeine</span>
                </li>
                <li>
                  <b>{f.cal}</b>
                  <span>calories</span>
                </li>
                <li>
                  <b>0 g</b>
                  <span>sugar</span>
                </li>
                <li>
                  <b>18 h</b>
                  <span>cold steep</span>
                </li>
              </ul>
              <div className="zf1-notes rv" style={d(".24s")}>
                <span>Tasting notes</span>
                {f.notes.map((n) => (
                  <i key={n}>{n}</i>
                ))}
              </div>
              <div className="zf1-buy rv" style={d(".3s")}>
                <AddPackButton flavor={f} className="zb zf1-add">
                  {(done) => (
                    <>
                      <span>{done ? "Added" : "Add"} 12 cans</span>
                      <span className="zf-sep" aria-hidden="true" />
                      <span>{money(pack.price)}</span>
                    </>
                  )}
                </AddPackButton>
                <Link className="zf1-more" href={flavorHref(f.id)}>
                  See the details <Icon name="arrow" small />
                </Link>
              </div>
              <p className="zf1-rate rv" style={d(".36s")}>
                <Stars size="sm" />
                <b>{f.rating.toFixed(1)}</b> from {f.reviews.toLocaleString("en-US")} reviews · {money2(pack.price / pack.id)} a can
              </p>
            </div>
            <div className="zf1-stage">
              <span className="zf1-glow" aria-hidden="true" />
              <svg className="zf1-ring" viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <path id="zf1-arc" d="M200 200 m-170 0 a170 170 0 1 1 340 0 a170 170 0 1 1 -340 0" />
                </defs>
                <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="1" opacity=".35" />
                <text>
                  <textPath href="#zf1-arc">SMALL BATCH • STEEPED 18 HOURS • AUSTIN, TEXAS • COLD BREW CO. • SMALL BATCH • STEEPED 18 HOURS •</textPath>
                </text>
              </svg>
              <i className="zf1-floor" aria-hidden="true" />
              <img className="zf1-can" src={f.img.cut} alt="Tempo Black cold brew can" />
              <ul className="zf1-call" aria-label="About the can">
                {CALLOUTS.map((c, i) => (
                  <li key={c.b} style={{ "--i": i } as CSSProperties}>
                    <b>{c.b}</b>
                    <small>{c.s}</small>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
