"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Chevron, Icon } from "@/components/shared/Icon";
import { Mark } from "@/components/shared/Logo";
import { CLUB, FREE_SHIP } from "@/data/flavors";
import { useScrolled } from "@/hooks/useScrolled";
import { flavorHref, NAV } from "@/lib/nav";
import { MegaMenu } from "./MegaMenu";
import { useStore } from "./StoreProvider";

/**
 * Promo bar, nav with the Shop mega menu, centred logo and cart.
 * Goes solid and slim once the page scrolls. Pages over a coloured stage add "oncolor" themselves.
 */
export function Header() {
  const { count, bump, open, say } = useStore();
  const path = usePathname();
  const scrolled = useScrolled();
  const solid = scrolled || path !== "/";
  const onShop = path.startsWith("/cold-brew");

  // The mega menu stays open while it holds focus, so let go of the clicked link once the page changes.
  useEffect(() => {
    const el = document.activeElement;
    if (el instanceof HTMLElement && el.closest(".nav-dd")) el.blur();
  }, [path]);

  return (
    <header className={["hdr hdr3", solid ? "solid" : "", scrolled ? "slim" : ""].join(" ").trim()}>
      <div className="hbar">
        <div className="wrap hbar-in">
          <span className="hbar-l">Brewed in Austin, Texas</span>
          <Link className="hbar-c" href="/#club">
            <span className="hb1">Free cold shipping over ${FREE_SHIP}</span> <i aria-hidden="true">·</i> Fridge Club saves {Math.round((1 - CLUB) * 100)}%{" "}
            <b>
              Join <Icon name="arrow" />
            </b>
          </Link>
          <span className="hbar-r">
            <a href="#" onClick={(e) => (e.preventDefault(), say("Store finder is coming soon"))}>
              Find a store
            </a>
            <a href="#" onClick={(e) => (e.preventDefault(), say("Wholesale opens next year"))}>
              Wholesale
            </a>
            <Link href="/orders">Help</Link>
          </span>
        </div>
      </div>
      <div className="wrap hdr-in">
        <div className="hdr-l">
          <button className="tool menu-btn" aria-label="Open menu" onClick={() => open("menu")}>
            <Icon name="menu" />
          </button>
          <nav className="nav" aria-label="Main">
            <Link href="/" aria-current={path === "/" ? "page" : undefined} className={path === "/" ? "on" : undefined}>
              Home
            </Link>
            <div className="nav-dd">
              <Link href={flavorHref("black")} aria-haspopup="true" className={onShop ? "on" : undefined}>
                Shop
                <Chevron />
              </Link>
              <MegaMenu />
            </div>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <Link href="/" aria-label="Tempo Cold Brew, home" className="logo-link hlogo">
          <Mark />
          <span className="hlogo-t">
            <span className="word">TEMPO</span>
            <span className="hlogo-s">Cold Brew Co.</span>
          </span>
        </Link>
        <div className="tools">
          <button className="tool hide-m" onClick={() => open("search")} aria-label="Search">
            <Icon name="search" />
          </button>
          <button className="tool hide-m" onClick={() => say("Accounts are turned off in this design concept")} aria-label="Account">
            <Icon name="user" />
          </button>
          <button className="cart-btn" onClick={() => open("cart")} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <Icon name="bag" />
            <span className="cart-t">Cart</span>
            <span className={`cnt ${bump ? "bump" : ""}`} key={`b${bump}`}>
              <span>{count}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
