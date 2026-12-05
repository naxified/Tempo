"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds "in" to every .rv element the first time it scrolls into view, which plays its rise-in. */
export function useReveal() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    const t = window.setTimeout(
      () => document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el)),
      60,
    );
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [path]);
}
