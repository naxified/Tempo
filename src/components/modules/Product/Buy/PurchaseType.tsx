import { Segmented } from "@/components/modules/Home/Club/Segmented";
import { FREQS } from "@/data/flavors";
import { money2 } from "@/lib/money";
import { clubPrice, packById } from "@/lib/pricing";
import type { Choice } from "./choice";

/** One-time or Fridge Club at 20% off, with how often it comes. */
export function PurchaseType({ choice, onChange }: { choice: Choice; onChange: (c: Partial<Choice>) => void }) {
  const price = packById(choice.pack).price;
  return (
    <div className="xp-opt">
      <span className="xp-lab">Purchase</span>
      <div className="xp-pt">
        <button className={choice.sub ? "" : "on"} role="radio" aria-checked={!choice.sub} onClick={() => onChange({ sub: false })}>
          <i className="xp-radio" />
          <span className="xp-ptt">
            <b>One-time purchase</b>
          </span>
          <b className="xp-ptp">{money2(price)}</b>
        </button>
        <button className={choice.sub ? "on" : ""} role="radio" aria-checked={choice.sub} onClick={() => onChange({ sub: true })}>
          <i className="xp-radio" />
          <span className="xp-ptt">
            <b>
              Fridge Club <em>Save 20%</em>
            </b>
            <small>Free shipping. Skip, swap or cancel anytime.</small>
          </span>
          <b className="xp-ptp">
            {money2(clubPrice(price))}
            <s>{money2(price)}</s>
          </b>
        </button>
        {choice.sub && (
          <div className="xp-freq">
            <span>Deliver every</span>
            <Segmented label="Delivery frequency" options={FREQS} value={choice.freq} unit="weeks" onChange={(freq) => onChange({ freq })} />
          </div>
        )}
      </div>
    </div>
  );
}
