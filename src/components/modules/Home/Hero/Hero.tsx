"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { BEANS_BACK, BEANS_FRONT, DRINKERS, DUO } from "@/data/hero";
import { FLAVOR_BY_ID, FREE_SHIP } from "@/data/flavors";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { heroLink } from "@/lib/heroLink";
import { isStatic } from "@/lib/motion";
import { BuyDuo } from "./BuyDuo";
import { measureHero, paintHero, type HeroLayout } from "./heroScene";
import { scrollToY } from "@/lib/smoothScroll";

const PROOF = [
  { icon: "truck", text: `Free shipping over $${FREE_SHIP}` },
  { icon: "repeat", text: "Skip or cancel anytime" },
  { icon: "shield", text: "30-day taste guarantee" },
] as const;

/** Two cans in a coffee splash that rises as you scroll; the section pins for about one screen. */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<{ layout: HeroLayout | null; s: number | null; idle: number; last: number }>({ layout: null, s: null, idle: 0, last: 0 });
  const [a, b] = DUO.map((id) => FLAVOR_BY_ID[id]);

  useScrollFrame((now) => {
    const sec = section.current;
    const st = stage.current;
    if (!sec || !st) return false;
    const z = scene.current;
    const still = isStatic();
    const H = window.innerHeight || 800;
    const r = sec.getBoundingClientRect();

    // Ease toward the scroll target so a flick of the wheel still plays smoothly.
    const target = still ? 0.42 : Math.max(0, Math.min(1, -r.top / (H * 0.95)));
    z.s = z.s == null ? target : z.s + (target - z.s) * 0.12;
    if (Math.abs(target - z.s) < 0.0004) z.s = target;

    const visible = r.bottom > 0 && r.top < H;
    const dt = Math.min(0.05, (now - (z.last || now)) / 1000);
    z.last = now;
    if (visible && !still) z.idle += dt;

    // The header goes white over the red stage.
    document.querySelector(".t .hdr")?.classList.toggle("oncolor", still ? r.bottom > 74 : st.getBoundingClientRect().top > -8);

    if (!z.layout || z.layout.W !== st.offsetWidth || z.layout.H !== st.offsetHeight) {
      z.layout = measureHero(st);
    }
    // The cans and tags stay hidden until they have been sized, so a slow load never shows them at full size.
    if (!st.classList.contains("ready")) st.classList.add("ready");
    if (visible) heroLink.pose = paintHero(z.s, z.layout, still ? 0 : z.idle);
    heroLink.stage = st;
    heroLink.can = z.layout.c1;

    return z.s !== target || (visible && !still);
  });

  const toLineup = (e: MouseEvent) => {
    const el = document.getElementById("lineup");
    if (!el || isStatic()) return;
    e.preventDefault();
    scrollToY(el.getBoundingClientRect().top + window.scrollY - 40);
  };

  return (
    <section className="zs" id="top" ref={section} aria-label="Tempo cold brew">
      <div className="zs-stage" ref={stage}>
        <span className="zs-glow" aria-hidden="true" />
        <img className="zs-splash" src={b.img.splash} alt="" aria-hidden="true" />
        <div className="zs-beans" aria-hidden="true">
          {BEANS_BACK.map((bn) => (
            <img key={bn.src} className="zs-bean" src={bn.src} alt="" />
          ))}
        </div>
        <i className="zs-floor" aria-hidden="true" />
        <i className="zs-scrim" aria-hidden="true" />
        <div className="zs-duo" aria-hidden="true">
          <span className="zs-sh" />
          <img className="zs-c zs-c2" src={b.img.cut} alt="" />
          <img className="zs-c zs-c1" src={a.img.cut} alt="" />
        </div>
        <div className="zs-beans zs-front" aria-hidden="true">
          {BEANS_FRONT.map((bn) => (
            <img key={bn.src} className="zs-bean" src={bn.src} alt="" />
          ))}
        </div>
        <ul className="zs-tags" aria-label="In the duo">
          {[a, b].map((f) => (
            <li key={f.id} className="zs-tag" style={{ "--c": f.id === "black" ? "#1A1A1A" : f.sgl } as CSSProperties}>
              <i />
              <span>
                <b>{f.name}</b>
                <small>
                  {f.tempo} · {f.mg} mg · {f.cal} cal
                </small>
              </span>
            </li>
          ))}
        </ul>

        <div className="zs-hero wrap">
          <h1 className="zs-h">
            <span className="zl">
              <span style={{ "--d": ".12s" } as CSSProperties}>Slow coffee</span>
            </span>
            <span className="zl">
              <span style={{ "--d": ".22s" } as CSSProperties}>
                for <em className="zs-grad">fast days.</em>
              </span>
            </span>
          </h1>
          <p className="zs-p zs-in" style={{ "--d": ".4s" } as CSSProperties}>
            Arabica steeped in cold water for 18 hours, never heated and canned the same day. Smooth enough to drink black, strong enough to carry your day.
          </p>
          <div className="zs-ctas zs-in" style={{ "--d": ".5s" } as CSSProperties}>
            <a className="zb zb-volt" href="#lineup" onClick={toLineup}>
              <span>Shop the lineup</span>
              <Icon name="arrow" small />
            </a>
            <a className="zb zb-ghost" href="#club">
              Build your box
            </a>
          </div>
          <div className="zs-trust zs-in" style={{ "--d": ".6s" } as CSSProperties}>
            <span className="zs-avs" aria-hidden="true">
              {DRINKERS.map((d) => (
                <i key={d.src} style={{ backgroundImage: `url(${d.src})`, "--z": d.z, "--fx": d.fx, "--fy": d.fy, "--ar": d.ar } as CSSProperties} />
              ))}
              <i className="more">12k+</i>
            </span>
            <div>
              <Stars />
              <p>
                <b>4.8 out of 5</b> from 12,400+ reviews
              </p>
            </div>
          </div>
        </div>

        <div className="zs-base zs-in" style={{ "--d": ".75s" } as CSSProperties}>
          <ul className="zs-proof">
            {PROOF.map((p) => (
              <li key={p.text}>
                <Icon name={p.icon} small />
                {p.text}
              </li>
            ))}
          </ul>
          <BuyDuo />
        </div>
      </div>
    </section>
  );
}
