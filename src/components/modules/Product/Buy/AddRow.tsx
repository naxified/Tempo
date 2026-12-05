import { Icon } from "@/components/shared/Icon";
import { money2 } from "@/lib/money";

/** Quantity stepper and the main add button with the line total. */
export function AddRow({
  qty,
  onQty,
  label,
  total,
  done,
  onAdd,
}: {
  qty: number;
  onQty: (n: number) => void;
  label: string;
  total: number;
  done: boolean;
  onAdd: () => void;
}) {
  return (
    <div className="xp-cta">
      <div className="xp-qty">
        <button aria-label="Decrease quantity" onClick={() => onQty(Math.max(1, qty - 1))}>
          <Icon name="minus" small />
        </button>
        <output aria-live="polite">{qty}</output>
        <button aria-label="Increase quantity" onClick={() => onQty(Math.min(9, qty + 1))}>
          <Icon name="plus" small />
        </button>
      </div>
      <button className={`zb zb-volt xp-add ${done ? "done" : ""}`} onClick={onAdd}>
        <span>{label}</span>
        <span className="zf-sep" aria-hidden="true" />
        <span>{money2(total)}</span>
      </button>
    </div>
  );
}
