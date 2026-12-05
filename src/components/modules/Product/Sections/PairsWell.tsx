import Link from "next/link";
import { FlavorCard } from "@/components/modules/Home/Lineup/FlavorCard";
import { Icon } from "@/components/shared/Icon";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { PAIR } from "@/data/product";
import type { Flavor, FlavorId } from "@/types/flavor.types";

/** Three cans that go well with this one. Opening one swaps the page over to it. */
export function PairsWell({ flavor, onOpen }: { flavor: Flavor; onOpen: (id: FlavorId) => void }) {
  return (
    <section className="zl6 xm" aria-labelledby="xm-h">
      <div className="wrap">
        <div className="zhead">
          <div className="rv">
            <p className="zk">
              <span className="zk-dot" />
              Keep the fridge interesting
            </p>
            <h2 id="xm-h" className="zh2">
              Pairs well <em>with.</em>
            </h2>
          </div>
          <Link className="zb zb-ghost rv" href="/#lineup">
            <span>See all six flavors</span>
            <Icon name="arrow" small />
          </Link>
        </div>
        <div className="zl6-grid">
          {PAIR[flavor.id].map((id, i) => (
            <FlavorCard key={id} flavor={FLAVOR_BY_ID[id]} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
