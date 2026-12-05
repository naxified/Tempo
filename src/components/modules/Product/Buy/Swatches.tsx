import type { CSSProperties } from "react";
import { FLAVORS } from "@/data/flavors";
import type { Flavor, FlavorId } from "@/types/flavor.types";

/** One round swatch per flavor; picking one turns the can over to it. */
export function Swatches({ flavor, onPick }: { flavor: Flavor; onPick: (id: FlavorId) => void }) {
  return (
    <div className="xp-opt">
      <span className="xp-lab">
        Flavor <b>{flavor.name}</b>
      </span>
      <div className="xp-sw" role="radiogroup" aria-label="Flavor">
        {FLAVORS.map((x) => (
          <button
            key={x.id}
            className={x.id === flavor.id ? "on" : ""}
            role="radio"
            aria-checked={x.id === flavor.id}
            aria-label={x.name}
            onClick={() => onPick(x.id)}
            style={{ "--c": x.sbg } as CSSProperties}
          >
            <img src={x.img.cut} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
