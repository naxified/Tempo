"use client";

import type { ReactNode } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { PACKS } from "@/data/flavors";
import { money } from "@/lib/money";
import type { Flavor } from "@/types/flavor.types";

/** "+ Add" for a 12-pack of one flavor. Says "Added" for a moment after a tap. */
export function AddPackButton({ flavor, className, children }: { flavor: Flavor; className: string; children?: (added: boolean) => ReactNode }) {
  const { add, added } = useStore();
  const done = added === flavor.id;
  return (
    <button
      className={`${className} ${done ? "done" : ""}`}
      onClick={() => add(flavor.id)}
      aria-label={`Add ${flavor.name} 12-pack to cart, ${money(PACKS[1].price)}`}
    >
      <Icon name="plus" small />
      {children ? children(done) : <span>{done ? "Added" : "Add"}</span>}
    </button>
  );
}
