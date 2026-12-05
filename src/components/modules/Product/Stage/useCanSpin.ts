"use client";

import { useEffect, useRef, type RefObject } from "react";
import { FLAVORS } from "@/data/flavors";
import { MEDIA } from "@/data/media";
import { createCanGl, type CanGl } from "@/lib/canGl";
import { easeInOut3 } from "@/lib/motion";
import type { FlavorId } from "@/types/flavor.types";
import { measureStage, placeStage, type StageLayout } from "./stageLayout";

const TAU = Math.PI * 2;
const LABELS = Object.fromEntries(FLAVORS.map((f) => [f.id, f.img.label]));

interface Spin {
  rot: number;
  vel: number;
  idle: number;
  last: number;
  cur: FlavorId;
  drag: { x: number; t: number } | null;
  fx: { from: FlavorId; to: FlavorId; t0: number } | null;
  layout: StageLayout | null;
  gl: CanGl | null;
}

/**
 * The can sways with its front to the camera, follows drags and springs back to the front.
 * A flavor change spins it once while the colour, the splash and the label cut over together.
 */
export function useCanSpin(
  refs: { stage: RefObject<HTMLDivElement | null>; canvas: RefObject<HTMLCanvasElement | null>; top: RefObject<HTMLElement | null> },
  flavor: FlavorId,
  photo: boolean,
) {
  const spin = useRef<Spin>({ rot: 0, vel: 0, idle: 0, last: 0, cur: flavor, drag: null, fx: null, layout: null, gl: null });
  const photoRef = useRef(photo);
  useEffect(() => {
    photoRef.current = photo;
  }, [photo]);

  // A new flavor starts the change-over spin from whatever is showing now.
  useEffect(() => {
    const s = spin.current;
    if (flavor === s.cur && !s.fx) return;
    s.fx = { from: s.fx ? s.fx.to : s.cur, to: flavor, t0: performance.now() };
    s.cur = flavor;
  }, [flavor]);

  // The WebGL can. Until it is ready (or without WebGL) the flat photo shows instead.
  useEffect(() => {
    const canvas = refs.canvas.current;
    if (!canvas) return;
    const s = spin.current;
    const gl = createCanGl(canvas, { base: MEDIA.canBase, labels: LABELS, first: s.cur });
    s.gl = gl;
    gl.ready
      .then(() => {
        canvas.parentElement?.classList.add("gl");
        gl.size();
      })
      .catch(() => {});
    return () => {
      gl.destroy();
      s.gl = null;
    };
  }, [refs.canvas]);

  // Drag to turn.
  useEffect(() => {
    const el = refs.stage.current;
    if (!el) return;
    const s = spin.current;
    const down = (e: PointerEvent) => {
      if (photoRef.current) return;
      s.drag = { x: e.clientX, t: performance.now() };
      s.vel = 0;
      el.setPointerCapture?.(e.pointerId);
      el.classList.add("grab");
    };
    const move = (e: PointerEvent) => {
      if (!s.drag) return;
      const now = performance.now();
      const d = (e.clientX - s.drag.x) * 0.012;
      s.rot += d;
      s.vel = d / Math.max(0.008, (now - s.drag.t) / 1000);
      s.drag = { x: e.clientX, t: now };
    };
    const up = () => {
      if (!s.drag) return;
      s.drag = null;
      s.vel = Math.max(-14, Math.min(14, s.vel));
      el.classList.remove("grab");
    };
    // Arrow keys give the can a flick, like a short drag.
    const key = (e: KeyboardEvent) => {
      if (photoRef.current || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      s.vel = e.key === "ArrowLeft" ? -6 : 6;
    };
    el.addEventListener("keydown", key);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("keydown", key);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [refs.stage]);

  // The frame loop.
  useEffect(() => {
    const s = spin.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const onResize = () => {
      s.layout = null;
      s.gl?.size();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (s.last || now)) / 1000);
      s.last = now;
      const rm = reduced.matches;

      if (!s.drag) {
        s.vel *= Math.pow(0.04, dt);
        s.rot += s.vel * dt;
        if (Math.abs(s.vel) < 0.6) {
          const home = Math.round(s.rot / TAU) * TAU;
          s.rot += (home - s.rot) * (1 - Math.pow(0.2, dt));
        }
        if (!rm) s.idle += dt;
      }

      const sway = rm ? 0 : Math.sin(s.idle * 0.6) * 0.4;
      let a = s.cur;
      let b = s.cur;
      let rho = 0;
      let k = 0;
      let e = 0;
      let rot = s.rot + sway;
      if (s.fx) {
        const t = Math.min(1, (now - s.fx.t0) / 1100);
        e = easeInOut3(t);
        a = s.fx.from;
        b = s.fx.to;
        rot = s.rot + sway + e * TAU;
        rho = e * TAU;
        k = s.rot + sway + Math.PI;
        if (t >= 1) {
          s.rot += TAU;
          s.fx = null;
          a = b = s.cur;
          rho = 0;
          e = 0;
          rot = s.rot + sway;
        }
      }
      if (s.gl?.ok) s.gl.set({ rot, a, b, rho, k });

      const st = refs.stage.current;
      if (st?.offsetWidth) {
        if (!s.layout || s.layout.W !== st.offsetWidth || s.layout.H !== st.offsetHeight) {
          s.layout = measureStage(st);
          s.gl?.size();
        }
        placeStage(s.layout, a, b, e, refs.top.current);
      }

      const top = refs.top.current;
      if (top) {
        // On phones the white buy box sits under the stage, inside the coloured section,
        // so once it slides under the header the header needs its dark ink back.
        const buy = top.querySelector<HTMLElement>(".xp-buy")?.getBoundingClientRect();
        const buyUnderHeader = !!buy && buy.width > window.innerWidth * 0.8 && buy.top < 74;
        document.querySelector(".t .hdr")?.classList.toggle("oncolor", top.getBoundingClientRect().bottom > 74 && !buyUnderHeader);
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.querySelector(".t .hdr")?.classList.remove("oncolor");
    };
  }, [refs.stage, refs.top]);
}
