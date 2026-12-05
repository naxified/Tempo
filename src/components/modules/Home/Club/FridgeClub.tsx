"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { FLAVOR_BY_ID, FLAVOR_IDS, FREQS } from "@/data/flavors";
import { BOX_SIZES, boxTotal, fillRest, mainFlavor, setPick, STARTER, trimTo, type BoxSize, type Picks } from "@/lib/clubBox";
import { money2 } from "@/lib/money";
import { load, save } from "@/lib/storage";
import { clubPrice, packById } from "@/lib/pricing";
import type { FlavorId } from "@/types/flavor.types";
import { ClubRows } from "./ClubRows";
import { Fridge } from "./Fridge";
import { Segmented } from "@/components/shared/Segmented";

/** Build a mixed box of 12 or 24, pick how often it comes, and add it to the cart at 20% off. */
export function FridgeClub() {
  const { add, say } = useStore();
  const [size, setSize] = useState<BoxSize>(12);
  const [freq, setFreq] = useState<(typeof FREQS)[number]>(4);
  const [picks, setPicks] = useState<Picks>(STARTER);

  // The box survives a reload, so a half-built box is still there when you come back.
  useEffect(() => {
    const saved = load<{ size: BoxSize; freq: (typeof FREQS)[number]; picks: Picks }>("club");
    if (!saved || !BOX_SIZES.includes(saved.size) || !FREQS.includes(saved.freq)) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setSize(saved.size);
    setFreq(saved.freq);
    setPicks(
      trimTo(Object.fromEntries(Object.entries(saved.picks ?? {}).filter(([id, n]) => id in FLAVOR_BY_ID && typeof n === "number" && n > 0)), saved.size),
    );
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    save("club", { size, freq, picks });
  }, [size, freq, picks]);

  const total = boxTotal(picks);
  const left = size - total;
  const full = packById(size).price;
  const price = clubPrice(full);

  const step = (id: FlavorId, delta: number) => {
    if (delta > 0 && left <= 0) {
      say("Your box is full. Remove a can or pick 24.");
      return;
    }
    setPicks((p) => setPick(p, id, (p[id] ?? 0) + delta));
  };

  const start = () => {
    if (left > 0) {
      say(`Pick ${left} more to fill your box`);
      return;
    }
    const ids = FLAVOR_IDS.filter((id) => picks[id]);
    const mix = ids.map((id) => `${picks[id]} ${FLAVOR_BY_ID[id].name}`).join(", ");
    add(mainFlavor(picks), {
      key: `club|${size}|${freq}|${mix}`,
      name: `Fridge Club · ${size} cans`,
      opt: `${mix} · Every ${freq} weeks`,
      price,
      pack: size,
      sub: freq,
      picks: ids.map((id) => ({ id, qty: picks[id] ?? 0 })),
    });
    say(`Fridge Club box added, every ${freq} weeks`);
  };

  return (
    <section className="zclub" id="club" aria-labelledby="zclub-h">
      <div className="wrap">
        <div className="zclub-box">
          <div className="zclub-l">
            <p className="zk">
              <span className="zk-dot" />
              The Fridge Club
            </p>
            <h2 id="zclub-h" className="zh2">
              Stock the fridge. <em>Save 20%.</em>
            </h2>
            <p className="zclub-p">Mix any flavors into a box of 12 or 24, delivered every 2, 4 or 6 weeks. Skip, swap or cancel in one tap.</p>
            <div className="zclub-opt">
              <span className="zopt">Box size</span>
              <Segmented
                label="Box size"
                options={BOX_SIZES}
                value={size}
                unit="cans"
                onChange={(n) => {
                  setSize(n);
                  setPicks((p) => trimTo(p, n));
                }}
              />
            </div>
            <ClubRows picks={picks} full={left <= 0} onStep={step} />
          </div>
          <div className="zclub-r">
            <Fridge picks={picks} size={size} />
            <div className="zclub-sum">
              <div className="zclub-count">
                <div>
                  <b>{total}</b>
                  <span>of {size} cans picked</span>
                </div>
                <div className="zclub-acts">
                  <button className="ztl" onClick={() => setPicks((p) => fillRest(p, size))}>
                    Fill the rest for me
                  </button>
                  <button className="ztl dim" onClick={() => setPicks({})}>
                    Clear
                  </button>
                </div>
              </div>
              <div className="zclub-bar">
                <i style={{ transform: `scaleX(${(total / size).toFixed(4)})` }} />
              </div>
              <div className="zclub-opt">
                <span className="zopt">Deliver every</span>
                <Segmented label="Delivery frequency" options={FREQS} value={freq} unit="weeks" onChange={setFreq} />
              </div>
              <div className="zclub-price">
                <div>
                  <span>Per box</span>
                  <b>{money2(price)}</b>
                  <s>{money2(full)}</s>
                </div>
                <div>
                  <span>Per can</span>
                  <b>{money2(price / size)}</b>
                </div>
                <div>
                  <span>Shipping</span>
                  <b>Free</b>
                </div>
              </div>
              <button className={`zb zb-volt zb-block ${left > 0 ? "is-off" : ""}`} onClick={start} aria-disabled={left > 0}>
                <span>{left > 0 ? `Pick ${left} more ${left === 1 ? "can" : "cans"}` : "Start my Fridge Club"}</span>
                <Icon name="arrow" small />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
