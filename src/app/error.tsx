"use client";

import Link from "next/link";

/** Shown when a page fails to render. "Try again" re-renders the page without a full reload. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="wrap py-40 text-center">
      <h1 className="font-display text-5xl uppercase">Something spilled</h1>
      <p className="mt-3 text-ink-2">This page failed to load. Try again, or head back home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button className="zb zb-volt" onClick={reset}>
          <span>Try again</span>
        </button>
        <Link className="zb zb-ghost" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
