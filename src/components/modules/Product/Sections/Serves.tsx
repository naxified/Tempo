import type { CSSProperties } from "react";
import { SERVES } from "@/data/product";
import type { Flavor } from "@/types/flavor.types";

/** Three quick ways to drink the can. */
export function Serves({ flavor: f }: { flavor: Flavor }) {
  return (
    <section className="xs" aria-labelledby="xs-h">
      <div className="wrap">
        <div className="zhead">
          <div className="rv">
            <p className="zk">
              <span className="zk-dot" />
              How to drink it
            </p>
            <h2 id="xs-h" className="zh2">
              Three ways <em>with {f.name}.</em>
            </h2>
          </div>
          <p className="zhead-p rv" style={{ "--d": ".1s" } as CSSProperties}>
            Straight from the fridge is the classic. These take a minute and taste like you made an effort.
          </p>
        </div>
        <div className="xs-grid">
          {SERVES.map((s, i) => (
            <article key={s.title} className="xs-c rv" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
              <div className="xs-img">
                <img src={s.img} alt={s.alt} loading="lazy" />
                <span className="xs-time">{s.time}</span>
              </div>
              <div className="xs-b">
                <span className="xs-n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text.replaceAll("{name}", f.name)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
