import type { CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVORS } from "@/data/flavors";
import type { Picks } from "@/lib/clubBox";
import type { FlavorId } from "@/types/flavor.types";

/** One row per flavor with a minus and plus stepper. */
export function ClubRows({ picks, full, onStep }: { picks: Picks; full: boolean; onStep: (id: FlavorId, delta: number) => void }) {
  return (
    <ul className="zclub-rows">
      {FLAVORS.map((f) => {
        const n = picks[f.id] ?? 0;
        return (
          <li key={f.id} className={`zr ${n ? "has" : ""}`}>
            <span className="zr-sw" style={{ "--c": f.sbg } as CSSProperties}>
              <img src={f.img.cut} alt="" />
            </span>
            <span className="zr-n">
              <b>{f.name}</b>
              <small>
                {f.tempo} · {f.mg} mg
              </small>
            </span>
            <span className="zstep">
              <button className={n ? "" : "off"} onClick={() => n && onStep(f.id, -1)} aria-label={`Remove one ${f.name}`}>
                <Icon name="minus" small />
              </button>
              <output aria-live="polite">{n}</output>
              <button className={full ? "off" : ""} onClick={() => onStep(f.id, 1)} aria-label={`Add one ${f.name}`}>
                <Icon name="plus" small />
              </button>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
