import type { CSSProperties } from "react";
import { BIG_WORD } from "@/data/flavors";
import type { Flavor } from "@/types/flavor.types";

/** The three tasting notes, set huge beside the can. */
export function TastingNotes({ flavor: f }: { flavor: Flavor }) {
  return (
    <section className="xn" aria-labelledby="xn-h">
      <div className="wrap xn-in">
        <div className="xn-copy rv">
          <p className="zk">
            <span className="zk-dot" />
            Tastes like
          </p>
          <h2 id="xn-h" className="sr">
            Tasting notes
          </h2>
          <ul className="xn-big">
            {f.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="xn-p">Brewed from a medium roast of Brazilian and Colombian arabica. Best served very cold, straight from the can or over ice.</p>
        </div>
        <div className="xn-can zc-shot rv" style={{ "--d": ".1s", "--bg": f.sbg, "--fl": f.fl } as CSSProperties}>
          <span className="zc-w" aria-hidden="true">
            {BIG_WORD[f.id]}
          </span>
          <img className="zc-can" src={f.img.cut} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
