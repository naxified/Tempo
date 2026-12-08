/**
 * A live cold brew splash drawn on a canvas behind the flagship can.
 * `sp` (0..1) is how far the section has scrolled in: the crown rises and the drops fly out with it.
 * `t` (seconds) keeps the crown rippling and the drops drifting once it is up.
 */

type Drop = { a: number; v: number; r: number; ph: number; c: number; sp: number };
type Spike = { a: number; h: number; w: number; ph: number };

const BROWNS = ["#2B1407", "#4A230C", "#6E3A14", "#94561F", "#B9772F"];

let drops: Drop[] = [];
let spikes: Spike[] = [];

/** A small seeded random so the splash looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function build() {
  const rnd = seeded(18);
  spikes = Array.from({ length: 22 }, (_, i) => ({
    a: (i / 22) * Math.PI * 2 + rnd() * 0.12,
    h: 0.45 + rnd() * 0.55,
    w: 0.6 + rnd() * 0.6,
    ph: rnd() * Math.PI * 2,
  }));
  drops = Array.from({ length: 90 }, () => ({
    // Thrown up and outwards, mostly sideways so they clear the can.
    a: -Math.PI / 2 + (rnd() < 0.5 ? -1 : 1) * (0.25 + rnd() * 1.05),
    v: 0.55 + rnd() * 0.75,
    r: 2 + rnd() * rnd() * 11,
    ph: rnd(),
    c: Math.floor(rnd() * BROWNS.length),
    sp: 0.5 + rnd() * 0.8,
  }));
}

const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

export function drawSplash(cv: HTMLCanvasElement, sp: number, t: number) {
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  if (!drops.length) build();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.clientWidth;
  const H = cv.clientHeight;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (sp <= 0.01) return;

  const u = Math.min(W, H);
  const ox = W / 2;
  const oy = H * 0.86;
  const grow = ease(sp / 0.7);
  const rx = u * (0.1 + 0.14 * grow);
  const ry = rx * 0.22;

  // The pool the can stands in, with a bright rim where the light catches the liquid.
  const pool = ctx.createRadialGradient(ox, oy, 0, ox, oy, rx * 1.35);
  pool.addColorStop(0, "#1E0D04");
  pool.addColorStop(0.75, "#3A1A08");
  pool.addColorStop(1, "rgba(58, 26, 8, 0)");
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.ellipse(ox, oy, rx * 1.35, ry * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // The crown: one thin wall of coffee thrown up around the can, its rim broken into fingers that end in beads.
  const crownH = u * 0.3 * grow;
  const n = spikes.length;
  const rim: { x: number; y: number; s: Spike; ca: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const s = spikes[i % n];
    const a = Math.PI + (i / n) * Math.PI; // the half of the ring that shows behind the can
    const ca = Math.cos(a);
    const flare = 1.1 + 0.18 * grow;
    const wob = 1 + 0.06 * Math.sin(t * 2 + s.ph);
    const h = crownH * (0.55 + 0.3 * s.h) * wob * (0.7 + 0.3 * Math.sin((i / n) * Math.PI));
    rim.push({ x: ox + ca * rx * flare, y: oy + Math.sin(a) * ry - h, s, ca });
  }
  const wall = ctx.createLinearGradient(ox - rx * 1.5, 0, ox + rx * 1.5, 0);
  wall.addColorStop(0, "rgba(30, 13, 4, .96)");
  wall.addColorStop(0.3, "rgba(120, 64, 22, .9)");
  wall.addColorStop(0.5, "rgba(170, 104, 40, .82)");
  wall.addColorStop(0.7, "rgba(120, 64, 22, .9)");
  wall.addColorStop(1, "rgba(30, 13, 4, .96)");
  ctx.fillStyle = wall;
  ctx.beginPath();
  ctx.moveTo(ox - rx, oy);
  ctx.quadraticCurveTo(ox - rx * 1.02, oy - crownH * 0.3, rim[0].x, rim[0].y);
  for (let i = 1; i < rim.length; i++) {
    const p = rim[i - 1];
    const q = rim[i];
    // Each stretch of the rim dips between two fingers.
    ctx.quadraticCurveTo((p.x + q.x) / 2, Math.max(p.y, q.y) + crownH * 0.12, q.x, q.y);
  }
  ctx.quadraticCurveTo(ox + rx * 1.02, oy - crownH * 0.3, ox + rx, oy);
  ctx.ellipse(ox, oy, rx, ry, 0, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();

  // Light running along the rim.
  ctx.strokeStyle = "rgba(255, 214, 160, .55)";
  ctx.lineWidth = Math.max(1, u * 0.004);
  ctx.beginPath();
  ctx.moveTo(rim[0].x, rim[0].y);
  for (let i = 1; i < rim.length; i++) {
    const p = rim[i - 1];
    const q = rim[i];
    ctx.quadraticCurveTo((p.x + q.x) / 2, Math.max(p.y, q.y) + crownH * 0.12, q.x, q.y);
  }
  ctx.stroke();

  // Fingers: thin streams pulled out of the rim, each ending in a bead.
  const tips: { x: number; y: number }[] = [];
  for (const p of rim) {
    const len = crownH * (0.35 + 0.65 * p.s.h) * (1 + 0.05 * Math.sin(t * 2.6 + p.s.ph));
    const tx = p.x + p.ca * len * 0.32 * p.s.w;
    const ty = p.y - len;
    const wd = u * 0.007 * (0.6 + p.s.w);
    const st = ctx.createLinearGradient(p.x, p.y, tx, ty);
    st.addColorStop(0, "rgba(120, 64, 22, .9)");
    st.addColorStop(1, "rgba(185, 119, 47, .95)");
    ctx.fillStyle = st;
    ctx.beginPath();
    ctx.moveTo(p.x - wd, p.y + wd);
    ctx.quadraticCurveTo(p.x + (tx - p.x) * 0.2 - wd * 0.4, p.y - len * 0.6, tx, ty);
    ctx.quadraticCurveTo(p.x + (tx - p.x) * 0.2 + wd * 0.4, p.y - len * 0.6, p.x + wd, p.y + wd);
    ctx.closePath();
    ctx.fill();
    bead(ctx, tx, ty, wd * 1.5, 2);
    tips.push({ x: tx, y: ty });
  }

  // Drops thrown off the crown. They follow a ballistic arc and loop, so the splash never stops.
  const g = u * 1.6;
  for (let i = 0; i < drops.length; i++) {
    const d = drops[i];
    const tip = tips[i % tips.length];
    // Scroll drives the burst: each drop leaves a moment after the last and hangs in the air at the end, drifting a little.
    const go = Math.min(1, Math.max(0, (sp - d.ph * 0.35) / 0.65));
    const tau = ease(go) * 0.5 * d.sp + 0.012 * Math.sin(t * 1.4 + d.ph * 9) * go;
    const life = go;
    const vx = Math.cos(d.a) * d.v * u * 1.25;
    const vy = Math.sin(d.a) * d.v * u * 1.6;
    const x = tip.x + vx * tau;
    const y = tip.y + vy * tau + 0.5 * g * tau * tau;
    const fade = Math.min(1, life * 8) * grow;
    if (fade <= 0.02 || y > oy + ry) continue;
    const dvx = vx;
    const dvy = vy + g * tau;
    const ang = Math.atan2(dvy, dvx);
    const stretch = 1 + Math.min(2.2, Math.hypot(dvx, dvy) / (u * 1.2));
    const r = d.r * 0.6 * (u / 700);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.globalAlpha = fade;
    ctx.scale(stretch, 1);
    bead(ctx, 0, 0, r, d.c);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/** A glossy drop of coffee: dark body, warm edge light and a small white highlight. */
function bead(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: number) {
  const grd = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.05, x, y, r);
  grd.addColorStop(0, BROWNS[Math.min(BROWNS.length - 1, c + 2)]);
  grd.addColorStop(0.55, BROWNS[Math.min(BROWNS.length - 1, c)]);
  grd.addColorStop(1, "#1E0D04");
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 244, 226, .85)";
  ctx.beginPath();
  ctx.arc(x - r * 0.35, y - r * 0.38, Math.max(0.6, r * 0.22), 0, Math.PI * 2);
  ctx.fill();
}
