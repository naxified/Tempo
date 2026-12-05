"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { FLAVORS } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";
import type { Flavor } from "@/types/flavor.types";
import { useStore } from "./StoreProvider";

/** Everything a shopper might type for a can: name, tempo, caffeine and notes. */
function haystack(f: Flavor): string {
  return [f.name, f.line, f.tempo, `${f.mg} mg`, ...f.notes, f.id === "half" ? "half caf decaf" : ""].join(" ").toLowerCase();
}

/** Search by flavor, tempo or caffeine, with live results. */
export function SearchPanel() {
  const { panel, open } = useStore();
  const [q, setQ] = useState("");
  const router = useRouter();
  if (panel !== "search") return null;

  const term = q.trim().toLowerCase();
  const found = FLAVORS.filter((f) => !term || haystack(f).includes(term));
  const close = () => open(null);

  return (
    <>
      <div className="scrim" onClick={close} />
      <div className="search" role="dialog" aria-modal="true" aria-label="Search">
        <div className="wrap">
          <div className="s-row">
            <Icon name="search" />
            <label className="sr" htmlFor="tempo-q">
              Search cold brew
            </label>
            <input
              id="tempo-q"
              autoFocus
              placeholder="Search flavors, tempo or caffeine"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                // Enter opens the best match.
                if (e.key !== "Enter" || !found[0]) return;
                close();
                router.push(flavorHref(found[0].id));
              }}
              autoComplete="off"
            />
            <button className="round" aria-label="Close search" onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <p className="small" style={{ marginTop: 18 }}>
            {term ? `${found.length} ${found.length === 1 ? "flavor" : "flavors"} found` : "All flavors"}
          </p>
          <div className="s-res">
            {found.map((f) => (
              <Link key={f.id} href={flavorHref(f.id)} onClick={close} style={{ "--c": f.stage } as CSSProperties}>
                <span className="s-img">
                  <img src={f.img.cut} alt="" />
                </span>
                <b>{f.name}</b>
                <small>
                  {f.tempo} · {f.mg} mg
                </small>
              </Link>
            ))}
          </div>
          {term && found.length === 0 && <p className="s-none">No flavors match “{q}”. Try “oat”, “half caf” or “300 mg”.</p>}
        </div>
      </div>
    </>
  );
}
