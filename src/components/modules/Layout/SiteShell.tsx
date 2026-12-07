"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { CartDrawer } from "./CartDrawer";
import { Header } from "./Header";
import { MobileMenu } from "./MobileMenu";
import { SearchPanel } from "./SearchPanel";
import { SmoothScroll } from "./SmoothScroll";
import { StoreProvider } from "./StoreProvider";
import { Toast } from "./Toast";

function Reveal() {
  useReveal();
  return null;
}

/** Everything around a page: header, footer slot, cart, search, menu and toasts. */
export function SiteShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  return (
    <StoreProvider>
      <div className="t">
        <a className="sr" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        {footer}
        <CartDrawer />
        <SearchPanel />
        <MobileMenu />
        <Toast />
        <Reveal />
        <SmoothScroll />
      </div>
    </StoreProvider>
  );
}
