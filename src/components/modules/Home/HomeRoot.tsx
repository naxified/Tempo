"use client";

import { useEffect, useState, type ReactNode } from "react";
import { isStatic } from "@/lib/motion";

/** The home page wrapper. Adds "static" when motion should stay still, which unpins every scene. */
export function HomeRoot({ children }: { children: ReactNode }) {
  const [still, setStill] = useState(false);

  useEffect(() => {
    const check = () => setStill(isStatic());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    check();
    window.addEventListener("resize", check);
    mq.addEventListener("change", check);
    return () => {
      window.removeEventListener("resize", check);
      mq.removeEventListener("change", check);
    };
  }, []);

  return <div className={still ? "z static" : "z"}>{children}</div>;
}
