import { cupsOfCoffee } from "@/lib/pricing";
import type { Flavor } from "@/types/flavor.types";

/** How this can sits on the 0 to 300 mg scale, and what that means in cups of hot coffee. */
export function caffeineNote(mg: number): string {
  const ratio = mg / 95;
  const cups = ratio < 0.9 ? "Less than a small cup of hot coffee." : `About ${cupsOfCoffee(mg)} cups of hot coffee, 8 oz each.`;
  return cups + (mg >= 300 ? " Not recommended for children or anyone sensitive to caffeine." : "");
}

export function CaffeineBar({ flavor: f }: { flavor: Flavor }) {
  return (
    <div className="xp-caf" aria-label="Caffeine level">
      <div className="xp-caf-top">
        <span className="xp-lab">Caffeine</span>
        <b>
          {f.mg} mg <small>per 12 oz can</small>
        </b>
      </div>
      <div className="xp-caf-bar">
        <i style={{ transform: `scaleX(${Math.min(1, f.mg / 300).toFixed(3)})` }} />
        <span style={{ left: "25%" }} />
        <span style={{ left: "50%" }} />
      </div>
      <div className="xp-caf-lab" aria-hidden="true">
        <span>0</span>
        <span>Andante 75</span>
        <span>Allegro 150</span>
        <span>Presto 300</span>
      </div>
      <p>{caffeineNote(f.mg)}</p>
    </div>
  );
}
