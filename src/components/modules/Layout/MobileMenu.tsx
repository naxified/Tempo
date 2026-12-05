"use client";

import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { LightLogo } from "@/components/shared/Logo";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { MENU } from "@/lib/nav";
import { useStore } from "./StoreProvider";

const MENU_CANS = ["half", "black", "cacao"] as const;

/** Full-screen phone menu with three cans peeking from the bottom. */
export function MobileMenu() {
  const { panel, open } = useStore();
  if (panel !== "menu") return null;
  const close = () => open(null);

  return (
    <div className="mnav" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mnav-top">
        <LightLogo />
        <button className="round light" aria-label="Close menu" onClick={close}>
          <Icon name="close" />
        </button>
      </div>
      <nav>
        {MENU.map((m) => (
          <Link key={m.label} href={m.href} onClick={close}>
            {m.label} <Icon name="arrow" />
          </Link>
        ))}
      </nav>
      <div className="mnav-cans" aria-hidden="true">
        {MENU_CANS.map((id) => (
          <img key={id} src={FLAVOR_BY_ID[id].img.cut} alt="" />
        ))}
      </div>
      <p className="small">Free shipping on every 12-pack · Skip or cancel anytime</p>
    </div>
  );
}
