import { FLAVOR_BY_ID } from "@/data/flavors";
import { slotList, type BoxSize, type Picks } from "@/lib/clubBox";

/** A lit fridge whose shelves fill with cans as you pick them. */
export function Fridge({ picks, size }: { picks: Picks; size: BoxSize }) {
  const slots = slotList(picks);
  const cols = size === 12 ? 6 : 8;
  const rows = size / cols;
  return (
    <div className={`zfr c${size}`} role="img" aria-label={`Your box: ${slots.length} of ${size} cans picked`}>
      <span className="zfr-lamp" aria-hidden="true" />
      {Array.from({ length: rows }, (_, r) => (
        <div className="zfr-shelf" key={r}>
          {Array.from({ length: cols }, (_, k) => {
            const i = r * cols + k;
            const id = slots[i];
            return (
              <span key={i} className={`zfr-slot ${id ? "full" : ""}`}>
                {id && <img key={i + id} src={FLAVOR_BY_ID[id].img.cut} alt="" />}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
