import type { CSSProperties } from "react";
import { Stars } from "@/components/shared/Stars";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { QUOTES } from "@/data/quotes";

/** Two rows of quotes drifting in opposite directions. Each row is doubled so the loop has no seam. */
export function Reviews() {
  const rows = [0, 1].map((r) => QUOTES.filter((_, i) => i % 2 === r));
  return (
    <section className="zrv" aria-labelledby="zrv-h">
      <div className="wrap zhead">
        <div>
          <p className="zk">
            <span className="zk-dot" />
            Reviews
          </p>
          <h2 id="zrv-h" className="zh2">
            On repeat in <em>12,400 fridges.</em>
          </h2>
        </div>
        <div className="zrv-score">
          <b>4.8</b>
          <div>
            <Stars />
            <span>Average rating across all six flavors</span>
          </div>
        </div>
      </div>
      <div className="zrv-rows" aria-label="Customer reviews">
        {rows.map((list, r) => (
          <div key={r} className={`zrv-row ${r ? "rev" : ""}`}>
            <div className="zrv-track">
              {[...list, ...list].map((q, i) => {
                const f = FLAVOR_BY_ID[q.can];
                return (
                  <figure key={i} className="zq" aria-hidden={i >= list.length}>
                    <Stars />
                    <blockquote>“{q.text}”</blockquote>
                    <figcaption>
                      <span className="zq-can" style={{ "--c": f.sbg } as CSSProperties}>
                        <img src={f.img.cut} alt="" />
                      </span>
                      <span>
                        <b>{q.name}</b>
                        <small>
                          {q.meta} · {f.name}
                        </small>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="wrap zsample">Sample reviews written for this design concept.</p>
    </section>
  );
}
