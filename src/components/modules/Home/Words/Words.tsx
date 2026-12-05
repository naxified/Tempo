"use client";

import { useRef, useState } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { isStatic } from "@/lib/motion";
import { Stats } from "./Stats";

const WORDS = ["Water.", "Coffee.", "Eighteen", "slow", "hours.", "Nothing", "else."];

/** The whole ingredient list of Black, lit one word at a time as you scroll. */
export function Words() {
  const box = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);

  useScrollFrame(() => {
    const el = box.current;
    if (!el) return;
    if (isStatic()) {
      setLit(WORDS.length);
      return;
    }
    const H = window.innerHeight || 800;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (H * 0.8 - r.top) / (H * 0.65)));
    setLit(Math.round(p * WORDS.length));
  });

  return (
    <section className="zw" ref={box} aria-labelledby="zw-h">
      <div className="wrap">
        <p className="zk">
          <span className="zk-dot" />
          What&apos;s inside Black
        </p>
        <h2 id="zw-h" className="zw-h">
          {WORDS.map((w, i) => (
            <span key={w} className={`zw-w ${i < lit ? "on" : ""}`}>
              {w}{" "}
            </span>
          ))}
        </h2>
        <Stats />
      </div>
    </section>
  );
}
