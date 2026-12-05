import type { CSSProperties } from "react";
import { money2 } from "@/lib/money";
import type { Flavor } from "@/types/flavor.types";

/** A slim add bar that slides up once the buy box has scrolled away. */
export function StickyBar({
  flavor: f,
  show,
  option,
  label,
  total,
  done,
  onAdd,
}: {
  flavor: Flavor;
  show: boolean;
  option: string;
  label: string;
  total: number;
  done: boolean;
  onAdd: () => void;
}) {
  return (
    <div className={`xp-sticky ${show ? "show" : ""}`} aria-hidden={!show}>
      <div className="wrap xp-sticky-in">
        <div className="xp-st-l">
          <span className="xp-st-th" style={{ "--c": f.sbg } as CSSProperties}>
            <img src={f.img.cut} alt="" />
          </span>
          <div>
            <b>{f.name}</b>
            <span>{option}</span>
          </div>
        </div>
        <button className={`zb zb-volt ${done ? "done" : ""}`} onClick={onAdd} tabIndex={show ? 0 : -1}>
          <span>{label}</span>
          <span className="zf-sep" aria-hidden="true" />
          <span>{money2(total)}</span>
        </button>
      </div>
    </div>
  );
}
