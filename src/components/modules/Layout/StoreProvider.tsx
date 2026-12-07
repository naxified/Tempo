"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addLine, bumpLine, cartCount, cartSubtotal, cleanCart, removeLine } from "@/lib/cartLines";
import { getLenis } from "@/lib/smoothScroll";
import { load, save } from "@/lib/storage";
import type { AddOptions, CartLine } from "@/types/cart.types";
import type { FlavorId } from "@/types/flavor.types";

type Panel = "cart" | "search" | "menu" | null;

interface Store {
  cart: CartLine[];
  /** False until the saved cart has been read from the browser. */
  ready: boolean;
  count: number;
  subtotal: number;
  /** Goes up on every cart change so the header badge can bounce. */
  bump: number;
  /** The flavor just added, for a short "Added" state on its button. */
  added: string | null;
  panel: Panel;
  open: (panel: Panel) => void;
  add: (id: FlavorId, o?: AddOptions) => void;
  /** Marks a button as just added without opening anything, for the duo and box buttons. */
  flash: (tag: string) => void;
  change: (key: string, delta: number) => void;
  remove: (key: string) => void;
  /** Empties the cart, after an order is placed. */
  clear: () => void;
  toast: { msg: string; key: number } | null;
  say: (msg: string) => void;
}

const StoreContext = createContext<Store | null>(null);

/** Cart, panels and toasts shared by every page. The cart lives in the browser so it survives a reload. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCartState] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);
  const [added, setAdded] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<Store["toast"]>(null);
  const timers = useRef<{ toast?: number; added?: number }>({});
  const path = usePathname();

  // Moving to another page closes any open panel.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setPanel(null);
  }

  // Another tab changed the cart: follow it.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "tempo1:cart") return;
      setCartState(cleanCart(load<unknown>("cart")));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    // Only keep lines for flavors that still exist.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartState(cleanCart(load<unknown>("cart")));
    setReady(true);
  }, []);

  const setCart = useCallback((next: (c: CartLine[]) => CartLine[]) => {
    setCartState((c) => {
      const n = next(c);
      save("cart", n);
      return n;
    });
    setBump((b) => b + 1);
  }, []);

  const say = useCallback((msg: string) => {
    window.clearTimeout(timers.current.toast);
    setToast((t) => ({ msg, key: (t?.key ?? 0) + 1 }));
    timers.current.toast = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const flash = useCallback((tag: string) => {
    window.clearTimeout(timers.current.added);
    setAdded(tag);
    timers.current.added = window.setTimeout(() => setAdded(null), 1600);
  }, []);

  const add = useCallback(
    (id: FlavorId, o?: AddOptions) => {
      setCart((c) => addLine(c, id, o));
      flash(o?.bundle ?? id);
      setPanel("cart");
    },
    [setCart, flash],
  );

  const change = useCallback((key: string, delta: number) => setCart((c) => bumpLine(c, key, delta)), [setCart]);
  const remove = useCallback((key: string) => setCart((c) => removeLine(c, key)), [setCart]);
  const clear = useCallback(() => setCart(() => []), [setCart]);

  // Escape closes whichever panel is open, and the page behind it stops scrolling.
  // Focus goes back to the button that opened the panel once it closes.
  useEffect(() => {
    if (!panel) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [panel]);

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearTimeout(t.toast);
      window.clearTimeout(t.added);
    };
  }, []);

  const value = useMemo<Store>(
    () => ({
      cart,
      ready,
      count: cartCount(cart),
      subtotal: cartSubtotal(cart),
      bump,
      added,
      panel,
      open: setPanel,
      add,
      flash,
      change,
      remove,
      clear,
      toast,
      say,
    }),
    [cart, ready, bump, added, panel, add, flash, change, remove, clear, toast, say],
  );

  return <StoreContext value={value}>{children}</StoreContext>;
}

export function useStore(): Store {
  const s = useContext(StoreContext);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
