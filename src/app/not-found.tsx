import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-40 text-center">
      <p className="font-mono text-xs tracking-widest text-ink-3 uppercase">404 · Off tempo</p>
      <h1 className="mt-4 font-display text-6xl uppercase">This can is empty</h1>
      <p className="mt-3 text-ink-2">The link may be old, or it has a typo.</p>
      <Link className="zb zb-volt mt-8" href="/">
        <span>Back home</span>
      </Link>
    </section>
  );
}
