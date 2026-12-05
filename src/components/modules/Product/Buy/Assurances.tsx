import { Icon } from "@/components/shared/Icon";
import { FREE_SHIP } from "@/data/flavors";
import { money } from "@/lib/money";

/** Shipping, skip and guarantee notes under the add button. */
export function Assurances({ shipsFree }: { shipsFree: boolean }) {
  return (
    <ul className="xp-assure">
      <li>
        <Icon name="truck" small />
        <span>{shipsFree ? "This order ships free" : `Free shipping over ${money(FREE_SHIP)}`}</span>
      </li>
      <li>
        <Icon name="repeat" small />
        <span>Skip or cancel anytime</span>
      </li>
      <li>
        <Icon name="shield" small />
        <span>30-day taste guarantee</span>
      </li>
    </ul>
  );
}
