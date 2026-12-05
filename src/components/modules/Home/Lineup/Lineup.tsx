import { FLAVOR_BY_ID } from "@/data/flavors";
import type { FlavorId } from "@/types/flavor.types";
import { FlavorCard } from "./FlavorCard";

/** Opens on red like the hero, ends on the dark espresso shot. */
const ORDER: FlavorId[] = ["cacao", "oat", "vanilla", "half", "double", "black"];

export function Lineup() {
  return (
    <section className="zl6" id="lineup" aria-labelledby="zl6-h">
      <div className="wrap">
        <div className="zhead">
          <div>
            <p className="zk">
              <span className="zk-dot" />
              The lineup
            </p>
            <h2 id="zl6-h" className="zh2">
              Six cans. <em>Three tempos.</em>
            </h2>
          </div>
          <p className="zhead-p">Every can carries a tempo marking from sheet music, so you always know how much caffeine is inside.</p>
        </div>
        <div className="zl6-grid">
          {ORDER.map((id, i) => (
            <FlavorCard key={id} flavor={FLAVOR_BY_ID[id]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
