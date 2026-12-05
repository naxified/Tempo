import { Icon } from "@/components/shared/Icon";
import { FREE_SHIP } from "@/data/flavors";
import { money } from "@/lib/money";
import type { Flavor } from "@/types/flavor.types";

/** Ingredients, storage and shipping, folded. Ingredients start open. */
export function Details({ flavor }: { flavor: Flavor }) {
  const items = [
    { title: "What's inside", body: flavor.inside, open: true },
    {
      title: "Storage and shelf life",
      body: "Keep cold for the best taste. Unopened cans stay fresh for 9 months thanks to nitrogen flushing, no preservatives needed. Once open, drink within a day.",
    },
    {
      title: "Shipping and returns",
      body: `Ships in 1 to 2 business days from Austin, Texas. Free US shipping on orders over ${money(FREE_SHIP)}. If a can arrives dented or leaking, we replace it, no photos needed.`,
    },
  ];
  return (
    <div className="xp-acc">
      {items.map((d) => (
        <details key={d.title} open={d.open}>
          <summary>
            {d.title} <Icon name="plus" small />
          </summary>
          <p>{d.body}</p>
        </details>
      ))}
    </div>
  );
}
