"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { AddPackButton } from "@/components/shared/AddPackButton";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { FLAVOR_BY_ID, PACKS } from "@/data/flavors";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { money, money2 } from "@/lib/money";
import { clamp01, isStatic } from "@/lib/motion";
import { flavorHref } from "@/lib/nav";
import { flyFrame } from "./flyScene";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** The coffee splash behind the can, served as a 1200px copy from the image optimizer. */
const SPLASH = `/_next/image?url=${encodeURIComponent("/images/splash/black.jpg")}&w=1200&q=75`;

/** Beans thrown out from behind the can as the splash opens: end offset (in stage widths/heights), size, spin. */
const BURST = [
  { n: 1, x: -0.36, y: -0.3, s: 0.09, r: -40 },
  { n: 4, x: 0.34, y: -0.36, s: 0.08, r: 60, front: true },
  { n: 6, x: -0.42, y: 0.08, s: 0.07, r: 120 },
  { n: 8, x: 0.4, y: 0.12, s: 0.1, r: -80, front: true },
  { n: 3, x: -0.22, y: -0.42, s: 0.06, r: 30 },
  { n: 9, x: 0.2, y: 0.3, s: 0.07, r: 150 },
];

/** Black, the can the company is built around, on a clean white stage. The hero can lands here as you scroll. */
export function Flagship() {
  const f = FLAVOR_BY_ID.black;
  const pack = PACKS[1];
  const card = useRef<HTMLElement>(null);
  const fly = useRef<HTMLImageElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    if (card.current && fly.current) flyFrame(card.current, fly.current, isStatic());
    // The splash opens and the beans fly out while the stage scrolls from the bottom of the screen to its middle.
    const st = stage.current;
    if (!st) return;
    const H = window.innerHeight || 800;
    const r = st.getBoundingClientRect();
    const sp = isStatic() ? 1 : clamp01((H - r.top) / (H * 0.75));
    st.style.setProperty("--sp", sp.toFixed(3));
  });

  return (
    <>
      <img className="zf1-fly" ref={fly} src={f.img.cut} alt="" aria-hidden="true" />
      <section className="zf1" id="flagship" aria-labelledby="zf1-h">
        <div className="wrap">
          <article className="zf1-card" ref={card}>
            <div className="zf1-copy">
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
              <p className="zf1-notes rv" style={d(".24s")}>
                <b>Tastes like</b>
                {f.notes.map((n) => (
                  <i key={n}>{n}</i>
                ))}
              </p>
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
            <div className="zf1-stage" ref={stage}>
              <div className="zf1-burst" aria-hidden="true">
                <img src={SPLASH} alt="" loading="lazy" />
              </div>
              {BURST.map((b, i) => (
                <img
                  key={i}
                  className={b.front ? "zf1-bean front" : "zf1-bean"}
                  src={`/images/beans/bean-${b.n}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  style={{ "--bx": b.x, "--by": b.y, "--bs": b.s, "--br": `${b.r}deg` } as CSSProperties}
                />
              ))}
              <i className="zf1-floor" aria-hidden="true" />
              <img className="zf1-can" src={f.img.cut} alt="Tempo Black cold brew can" />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
