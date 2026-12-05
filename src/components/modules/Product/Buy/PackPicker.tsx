import { PACKS } from "@/data/flavors";
import { money2 } from "@/lib/money";
import { clubPrice } from "@/lib/pricing";
import type { Pack } from "@/types/flavor.types";

/** 4, 12 or 24 cans, with the price per can. Prices follow the Fridge Club switch. */
export function PackPicker({ value, sub, onPick }: { value: Pack["id"]; sub: boolean; onPick: (id: Pack["id"]) => void }) {
  return (
    <div className="xp-opt">
      <span className="xp-lab">Pack size</span>
      <div className="xp-packs" role="radiogroup" aria-label="Pack size">
        {PACKS.map((k) => {
          const price = sub ? clubPrice(k.price) : k.price;
          return (
            <button key={k.id} className={k.id === value ? "on" : ""} role="radio" aria-checked={k.id === value} onClick={() => onPick(k.id)}>
              {k.best && <em>Best value</em>}
              <b>{k.label}</b>
              <span>{money2(price)}</span>
              <small>{money2(price / k.id)} a can</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
