import { heroLink } from "@/lib/heroLink";
import { easeInOut3, px } from "@/lib/motion";

const show = (el: HTMLElement, on: boolean) => {
  el.style.opacity = on ? "" : "0";
};

/**
 * The hero's Black can flies down and lands in the flagship card.
 * f = 0 while the card is below the screen, 1 once it has scrolled up to the middle. In between a fixed copy
 * of the can travels from the hero can's exact pose to the card's can slot; then the real can takes over.
 */
export function flyFrame(card: HTMLElement, fly: HTMLElement, still: boolean) {
  const slot = card.querySelector<HTMLElement>(".zf1-can");
  const { can, pose, stage } = heroLink;
  if (!slot) return;
  if (still || !can || !pose || !stage) {
    fly.style.visibility = "hidden";
    show(slot, true);
    card.classList.add("landed");
    return;
  }

  const H = window.innerHeight || 800;
  const r = card.getBoundingClientRect();
  const end = Math.max(96, (H - r.height) / 2);
  const f = Math.min(1, Math.max(0, (H - r.top) / Math.max(1, H - end)));
  card.classList.toggle("landed", f >= 0.97);
  if (f <= 0 || f >= 1) {
    fly.style.visibility = "hidden";
    show(can, f <= 0);
    show(slot, f >= 1);
    return;
  }

  show(can, false);
  show(slot, false);
  fly.style.visibility = "visible";
  const sr = stage.getBoundingClientRect();
  const tr = slot.getBoundingClientRect();
  const e = easeInOut3(f);
  const ax = sr.left + pose.bx;
  const ay = sr.top + pose.by;
  const bx = tr.left + tr.width / 2;
  const by = tr.bottom;
  // A small hop on the way, and a tilt that settles upright.
  const x = ax + (bx - ax) * e;
  const y = ay + (by - ay) * e - Math.sin(Math.PI * f) * H * 0.04;
  const sc = 1 + (tr.height / pose.h - 1) * e;
  const a = pose.a * (1 - e) - Math.sin(Math.PI * f) * 7;
  if (fly.dataset.w !== String(pose.w)) {
    fly.dataset.w = String(pose.w);
    fly.style.width = px(pose.w);
    fly.style.height = px(pose.h);
  }
  fly.style.transform = `translate3d(${px(x - pose.w / 2)},${px(y - pose.h)},0) rotate(${a.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
}
