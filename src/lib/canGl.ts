/**
 * Renders a Tempo can in WebGL from the blank can photo and a 360 degree label texture.
 * The label is wrapped on the cylinder (asin mapping) and the photo supplies the metal lighting,
 * so the can can turn to any angle and change flavor with the new label wrapping on as it spins.
 */

const VS = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";

const FS = `precision highp float;varying vec2 v;
uniform sampler2D B,LA,LB;uniform float rot,rho,k,y0,y1,cx,R,ph,pw;
const float PI=3.14159265,TAU=6.2831853;
void main(){
 vec4 b=texture2D(B,v);
 if(b.a<.004){gl_FragColor=vec4(0.);return;}
 float y=v.y*ph,x=v.x*pw;
 float pm=clamp((y-y0)/2.5,0.,1.)*clamp((y1-y)/2.5,0.,1.);
 vec3 c=b.rgb;
 if(pm>0.){
  float u=clamp((x-cx)/R,-1.,1.),th=asin(u),phi=th+rot;
  vec2 t=vec2(fract(.5+phi/TAU),(y-y0)/(y1-y0));
  vec3 la=texture2D(LA,t).rgb,lb=texture2D(LB,t).rgb;
  float d=mod(phi-k,TAU);
  float m=rho<=0.?0.:rho>=TAU?1.:smoothstep(rho+.05,rho-.05,d)*smoothstep(-.02,.06,d);
  vec3 l=mix(la,lb,m);
  float L=dot(b.rgb,vec3(.299,.587,.114)),s=L/.796;
  if(s<1.){l*=pow(s,1.3);}else{l=mix(l,vec3(1.),min(1.,(s-1.)*1.76));}
  l=mix(l,vec3(1.),max(0.,L-.804)/.196*.22);
  c=mix(c,l,pm);
 }
 gl_FragColor=vec4(c*b.a,b.a);
}`;

/** Where the printable band sits on the blank can photo, in its pixels. */
export const CAN_META = { w: 495, h: 1142, yp0: 94, yp1: 1077, cx: 247.585, R: 241.05 };

/** rot: turn in radians. a, b: the labels before and after a flavor change; rho: how far b has wrapped on, from angle k. */
export interface CanState {
  rot: number;
  a: string;
  b: string;
  rho: number;
  k: number;
}

export interface CanGl {
  ok: boolean;
  ready: Promise<CanGl>;
  set: (n: Partial<CanState>) => void;
  size: () => void;
  destroy: () => void;
}

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, no) => {
    const i = new Image();
    i.crossOrigin = "anonymous";
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });
}

export function createCanGl(canvas: HTMLCanvasElement, o: { base: string; labels: Record<string, string>; first: string }): CanGl {
  const st: CanState = { rot: 0, a: o.first, b: o.first, rho: 0, k: 0 };
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: true });
  } catch {
    gl = null;
  }

  const api: CanGl = {
    ok: !!gl,
    ready: Promise.reject(new Error("no webgl")),
    set: (n) => {
      Object.assign(st, n);
      draw();
    },
    size: () => size(),
    destroy: () => gl?.getExtension("WEBGL_lose_context")?.loseContext(),
  };
  api.ready.catch(() => {});
  if (!gl) return api;
  const g = gl;

  const shader = (type: number, src: string) => {
    const h = g.createShader(type)!;
    g.shaderSource(h, src);
    g.compileShader(h);
    if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h) ?? "shader failed");
    return h;
  };
  const pr = g.createProgram()!;
  g.attachShader(pr, shader(g.VERTEX_SHADER, VS));
  g.attachShader(pr, shader(g.FRAGMENT_SHADER, FS));
  g.linkProgram(pr);
  g.useProgram(pr);

  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
  const ap = g.getAttribLocation(pr, "p");
  g.enableVertexAttribArray(ap);
  g.vertexAttribPointer(ap, 2, g.FLOAT, false, 0, 0);

  const U = Object.fromEntries(["B", "LA", "LB", "rot", "rho", "k", "y0", "y1", "cx", "R", "ph", "pw"].map((n) => [n, g.getUniformLocation(pr, n)]));
  const M = CAN_META;
  g.uniform1f(U.y0, M.yp0);
  g.uniform1f(U.y1, M.yp1);
  g.uniform1f(U.cx, M.cx);
  g.uniform1f(U.R, M.R);
  g.uniform1f(U.ph, M.h);
  g.uniform1f(U.pw, M.w);
  g.uniform1i(U.B, 0);
  g.uniform1i(U.LA, 1);
  g.uniform1i(U.LB, 2);

  const tex = (img: HTMLImageElement, unit: number) => {
    const t = g.createTexture();
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(g.TEXTURE_2D, t);
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    return t;
  };

  const labels: Record<string, WebGLTexture | null> = {};
  let baseT: WebGLTexture | null = null;
  let live = false;

  function size() {
    const r = canvas.getBoundingClientRect();
    const d = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * d));
    const h = Math.max(1, Math.round(r.height * d));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    draw();
  }

  function draw() {
    if (!live) return;
    g.viewport(0, 0, canvas.width, canvas.height);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, baseT);
    g.activeTexture(g.TEXTURE1);
    g.bindTexture(g.TEXTURE_2D, labels[st.a]);
    g.activeTexture(g.TEXTURE2);
    g.bindTexture(g.TEXTURE_2D, labels[st.b] ?? labels[st.a]);
    g.uniform1f(U.rot, st.rot);
    g.uniform1f(U.rho, st.rho);
    g.uniform1f(U.k, st.k);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }

  const ids = Object.keys(o.labels);
  api.ready = Promise.all([load(o.base), ...ids.map((id) => load(o.labels[id]))]).then(([base, ...imgs]) => {
    baseT = tex(base, 0);
    ids.forEach((id, i) => {
      labels[id] = tex(imgs[i], 1);
    });
    live = true;
    size();
    return api;
  });
  api.ready.catch(() => {});
  return api;
}
