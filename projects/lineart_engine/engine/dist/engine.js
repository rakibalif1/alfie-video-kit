(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/core.ts
  var NS = "http://www.w3.org/2000/svg";
  var PAPER = "#fdfcf8";
  var W = 960;
  var H = 540;
  function el(tag, attrs = {}, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, String(attrs[k]));
    if (parent) parent.appendChild(n);
    return n;
  }
  var f = (n) => (Math.round(n * 100) / 100).toString();
  var pt = (p) => `${f(p[0])} ${f(p[1])}`;
  function setD(n, d) {
    if (n.__d !== d) {
      n.setAttribute("d", d);
      n.__d = d;
    }
  }
  function setA(n, k, v) {
    const key = "__" + k;
    const s = String(v);
    if (n[key] !== s) {
      n.setAttribute(k, s);
      n[key] = s;
    }
  }
  var sw = (w) => `stroke-width:calc(var(--k,1)*var(--ps,1)*${w}px)`;
  var pen = (parent, w = 0.8, col = "currentColor") => el("path", { fill: "none", stroke: col, style: sw(w), "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
  var shape = (parent, w = 0.8, fill = PAPER) => el("path", { fill, stroke: "currentColor", style: sw(w), "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
  var paint = (parent, colour, w = 0.8) => shape(parent, w, colour);
  var blot = (parent, col = "currentColor") => el("path", { fill: col }, parent);
  var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  var lerp = (a, b, t) => a + (b - a) * t;
  var smooth = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  var ease = (t) => smooth(0, 1, t);
  var easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  var backOut = (t, s = 1.7) => {
    t = clamp(t, 0, 1) - 1;
    return t * t * ((s + 1) * t + s) + 1;
  };
  function seeded(seed = 11) {
    let s = (seed * 9301 + 49297) % 2147483647 || 7;
    return (a = 0, b = 1) => {
      s = s * 16807 % 2147483647;
      return a + (s - 1) / 2147483646 * (b - a);
    };
  }
  var hash = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % 1e5;
  };
  var TWOS = 12;
  var onTwos = (t) => Math.floor(t * TWOS + 1e-6) / TWOS;
  var Spring = class {
    constructor(k = 60, c = 9, x = 0) {
      __publicField(this, "k", k);
      __publicField(this, "c", c);
      __publicField(this, "x");
      __publicField(this, "v", 0);
      this.x = x;
    }
    step(target, dt) {
      this.v += (this.k * (target - this.x) - this.c * this.v) * dt;
      this.x += this.v * dt;
      return this.x;
    }
    reset(x) {
      this.x = x;
      this.v = 0;
    }
  };
  function taperPath(P, w0, w1, bulge = 1) {
    const n = P.length;
    if (n < 2) return "";
    const L2 = [], R2 = [];
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const u = i / (n - 1);
      const w = (lerp(w0, w1, u) + Math.sin(Math.PI * u) * bulge * Math.max(w0, w1) * 0.5) / 2;
      L2.push([P[i][0] - dy * w, P[i][1] + dx * w]);
      R2.push([P[i][0] + dy * w, P[i][1] - dx * w]);
    }
    return "M" + L2.map(pt).join("L") + "L" + R2.reverse().map(pt).join("L") + "Z";
  }
  function quad(a, c, b, n = 8) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      o.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
    }
    return o;
  }
  function limb(parent, width, w = 0.8) {
    const g = el("g", {}, parent);
    const fill = el("path", { fill: PAPER }, g);
    const a = pen(g, w), b = pen(g, w);
    const half = width / 2;
    return {
      g,
      fillNode: fill,
      draw(joints, endGap = [0.4, 0.9]) {
        const s = joints[0], e = joints[joints.length - 1];
        let c = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
        if (joints.length === 3) {
          const m = joints[1];
          c = [m[0] + 0.55 * (m[0] - c[0]), m[1] + 0.55 * (m[1] - c[1])];
        }
        const P = quad(s, c, e, 14);
        const side = (sg) => P.map((p, i) => {
          const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)];
          const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
          return [p[0] - dy / l * half * sg, p[1] + dx / l * half * sg];
        });
        const Lf = side(1), Rt = side(-1);
        setD(fill, "M" + Lf.map(pt).join("L") + "L" + Rt.slice().reverse().map(pt).join("L") + "Z");
        const cut = (arr, gap) => arr.slice(0, arr.length - Math.round(gap * 2));
        setD(a, "M" + cut(Lf, endGap[0]).map(pt).join("L"));
        setD(b, "M" + cut(Rt, endGap[1]).map(pt).join("L"));
      }
    };
  }
  function solid(l, colour) {
    l.fillNode.setAttribute("fill", colour);
    return l;
  }
  function joint(a, b, l1, l2, bend = 1) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 0.01;
    const th = Math.atan2(dy, dx);
    const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    const c1 = [a[0] + l1 * Math.cos(th - al), a[1] + l1 * Math.sin(th - al)];
    const c2 = [a[0] + l1 * Math.cos(th + al), a[1] + l1 * Math.sin(th + al)];
    return (c1[0] - c2[0]) * bend > 0 ? c1 : c2;
  }
  function shoe(node, ankle, toe = 0) {
    const r = toe * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const S = (x, y) => [ankle[0] + x * c - y * s, ankle[1] + x * s + y * c];
    setD(node, `M${pt(S(-1.6, -0.6))} L${pt(S(4.6, -0.2))} Q${pt(S(6.6, 0.4))} ${pt(S(5.6, 1.6))} L${pt(S(-1.4, 1.5))} Q${pt(S(-2.2, 0.5))} ${pt(S(-1.6, -0.6))}Z`);
  }
  var toRGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  var hex = (c) => "#" + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  var mixHex = (a, b, t) => {
    const A = toRGB(a), B = toRGB(b);
    return hex(A.map((v, i) => v + (B[i] - v) * t));
  };
  var wash = (n, colour, k = 0.3) => {
    n.setAttribute("fill", mixHex(PAPER, colour, k));
    return n;
  };
  var PS = 0.82;
  var PD = 0.5;
  var env = { wind: 0 };

  // src/props.ts
  var R = seeded(31);
  var rectD = (x0, y0, x1, y1) => `M${f(x0)} ${f(y0)} L${f(x1)} ${f(y0)} L${f(x1)} ${f(y1)} L${f(x0)} ${f(y1)}Z`;
  var box = (g, x0, y0, x1, y1, col, k = 0.4, w = PS) => {
    const n = shape(g, w);
    n.setAttribute("d", rectD(x0, y0, x1, y1));
    wash(n, col, k);
    return n;
  };
  var label = (g, txt, x, y, size, weight = 700, col = "#1c1c1c", anchor = "middle") => {
    const t = el("text", { x, y, "font-size": size, "text-anchor": anchor, fill: col, "font-family": 'Kalam, "Patrick Hand", sans-serif', "font-weight": weight }, g);
    t.textContent = txt;
    return t;
  };
  var still = (g) => ({ draw() {
  }, g });
  var bricks = (g, x0, x1, y0, y1, col, r = R) => {
    const b = box(g, x0, y0, x1, y1, col, 0.55);
    let d = "";
    for (let y = y0 + 4, k = 0; y < y1; y += 4.4, k++) {
      d += `M${x0} ${f(y)} L${x1} ${f(y)} `;
      for (let x = x0 + k % 2 * 4.5 + r(0, 6); x < x1; x += 9 + r(0, 7)) d += `M${f(x)} ${f(y)} l0 4.4 `;
    }
    const p = pen(g, PD * 0.5);
    setD(p, d);
    p.setAttribute("opacity", "0.5");
    return b;
  };
  var windowP = (g, cx, top, w, h, cols = 2, rows = 2) => {
    const x0 = cx - w / 2;
    shape(g, PS).setAttribute("d", rectD(x0 - 2, top - 2, x0 + w + 2, top + h + 2));
    const pane = el("path", { d: rectD(x0, top, x0 + w, top + h) }, g);
    wash(pane, "#b8d0df", 0.55);
    let d = "";
    for (let i = 1; i < cols; i++) d += `M${f(x0 + w * i / cols)} ${f(top)} l0 ${h} `;
    for (let j = 1; j < rows; j++) d += `M${f(x0)} ${f(top + h * j / rows)} l${w} 0 `;
    pen(g, PD * 1.1).setAttribute("d", d);
    pen(g, PD * 0.7).setAttribute("d", `M${f(x0 + w * 0.15)} ${f(top + h * 0.8)} l${f(w * 0.2)} ${f(-h * 0.35)} M${f(x0 + w * 0.3)} ${f(top + h * 0.85)} l${f(w * 0.18)} ${f(-h * 0.3)}`);
    pen(g, PS * 1.2).setAttribute("d", `M${f(x0 - 3.5)} ${f(top + h + 3)} L${f(x0 + w + 3.5)} ${f(top + h + 3)}`);
  };
  var doorP = (g, x, base, w = 34, h = 62, col = "#8a5a3c") => {
    box(g, x - w / 2, base - h, x + w / 2, base, col, 0.55);
    pen(g, PD).setAttribute("d", `M${x - w / 2 + 5} ${base - h + 6} l${w - 10} 0 l0 ${h * 0.4} l${-(w - 10)} 0Z M${x - w / 2 + 5} ${base - h * 0.45} l${w - 10} 0 l0 ${h * 0.38} l${-(w - 10)} 0Z`);
    el("circle", { cx: x + w / 2 - 6, cy: base - h * 0.45, r: 1.6, fill: "#c9a24a", stroke: "#1c1c1c", "stroke-width": 0.4 }, g);
  };
  function steam(g, x, y, n = 3, big = 1) {
    const ps = Array.from({ length: n }, () => pen(g, PD * 1.1));
    return { draw(t) {
      ps.forEach((p, i) => {
        const u = (t * 0.5 + i / n) % 1;
        const yy = y - u * 26 * big, xx = x + Math.sin(u * 6 + i * 2) * 3 * big + (i - 1) * 4;
        setD(p, `M${f(xx)} ${f(yy)} q${f(3 * big)} ${f(-4)} 0 ${f(-8)} q${f(-3 * big)} ${f(-4)} 0 ${f(-8)}`);
        p.setAttribute("opacity", f(Math.sin(u * Math.PI) * 0.8));
      });
    } };
  }
  function plant(g, x, base, s = 1, col = "#8db279") {
    const pot = paint(g, "#c9704f", PS);
    setD(pot, `M${x - 7 * s} ${base - 14 * s} L${x + 7 * s} ${base - 14 * s} L${x + 5 * s} ${base} L${x - 5 * s} ${base}Z`);
    wash(pot, "#c9704f", 0.6);
    const lv = Array.from({ length: 6 }, (_, i) => {
      const p = paint(g, col, PS * 0.9);
      wash(p, col, 0.6);
      return p;
    });
    return { draw(t, wd = 0) {
      lv.forEach((p, i) => {
        const a = -60 + i * 24 + Math.sin(t * 1.2 + i) * 2.5 + wd * 2, r = a * Math.PI / 180, L2 = (26 + i % 2 * 8) * s;
        const tx = x + Math.sin(r) * L2, ty = base - 14 * s - Math.cos(r) * L2;
        setD(p, `M${f(x)} ${f(base - 14 * s)} Q${f(x + Math.sin(r) * L2 * 0.4 + 6 * s * (i % 2 ? 1 : -1))} ${f(ty + L2 * 0.3)} ${f(tx)} ${f(ty)} Q${f(x + Math.sin(r) * L2 * 0.5 - 5 * s * (i % 2 ? 1 : -1))} ${f(ty + L2 * 0.5)} ${f(x)} ${f(base - 14 * s)}Z`);
      });
    } };
  }
  function clock(g, x, y, r = 11, stuckAt) {
    el("circle", { cx: x, cy: y, r, fill: PAPER, stroke: "#1c1c1c", "stroke-width": PS * 1.2 }, g);
    let d = "";
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      d += `M${f(x + (r - 2.2) * Math.sin(a))} ${f(y - (r - 2.2) * Math.cos(a))} L${f(x + (r - 0.8) * Math.sin(a))} ${f(y - (r - 0.8) * Math.cos(a))} `;
    }
    pen(g, PD).setAttribute("d", d);
    const hh = pen(g, PS * 1.3), mh = pen(g, PS);
    if (stuckAt) label(g, stuckAt, x, y + r + 8, 7, 700);
    return { draw(t) {
      const m = stuckAt ? 0 : 52 + t * 0.6;
      const am = m / 60 * Math.PI * 2, ah = (10 + m / 60) / 12 * Math.PI * 2;
      setD(mh, `M${x} ${y} L${f(x + (r - 3) * Math.sin(am))} ${f(y - (r - 3) * Math.cos(am))}`);
      setD(hh, `M${x} ${y} L${f(x + (r - 5.5) * Math.sin(ah))} ${f(y - (r - 5.5) * Math.cos(ah))}`);
    } };
  }
  function cat(g, x, base, s = 1, sleeping = false) {
    const body = shape(g, PS * 0.9, "#e8c9a0");
    const head = shape(g, PS * 0.9, "#e8c9a0");
    const tail = pen(g, PS * 2.2, "#c9996a");
    const face = pen(g, PD);
    return { draw(t) {
      const br = Math.sin(t * 1.6) * 0.7 * s;
      setD(body, `M${f(x - 14 * s)} ${f(base)} Q${f(x - 15 * s)} ${f(base - 14 * s + br)} ${f(x)} ${f(base - 15 * s + br)} Q${f(x + 15 * s)} ${f(base - 14 * s)} ${f(x + 14 * s)} ${f(base)}Z`);
      const hx = x + 12 * s, hy = base - 15 * s + br;
      setD(head, `M${f(hx - 6 * s)} ${f(hy + 4 * s)} Q${f(hx - 7 * s)} ${f(hy - 5 * s)} ${f(hx - 4 * s)} ${f(hy - 8 * s)} L${f(hx - 2 * s)} ${f(hy - 5 * s)} Q${f(hx + 1 * s)} ${f(hy - 6 * s)} ${f(hx + 3 * s)} ${f(hy - 5 * s)} L${f(hx + 5 * s)} ${f(hy - 8 * s)} Q${f(hx + 8 * s)} ${f(hy - 3 * s)} ${f(hx + 6 * s)} ${f(hy + 4 * s)}Z`);
      setD(face, sleeping ? `M${f(hx - 2 * s)} ${f(hy)} q1.4 1 2.8 0 M${f(hx + 2 * s)} ${f(hy)} q1.4 1 2.8 0` : `M${f(hx - 1 * s)} ${f(hy)} l0.1 0 M${f(hx + 3.4 * s)} ${f(hy)} l0.1 0`);
      const sw2 = sleeping ? Math.sin(t * 0.9) * 1.5 : Math.sin(t * 2.4) * 7;
      setD(tail, `M${f(x - 13 * s)} ${f(base - 2 * s)} Q${f(x - 24 * s)} ${f(base - 4 * s)} ${f(x - 26 * s)} ${f(base - 14 * s + sw2 * s)}`);
    } };
  }
  function zzz(g, x, y) {
    const ps = [0, 1, 2].map(() => el("text", { "font-family": "Kalam, sans-serif", "font-weight": 700, fill: "#1c1c1c", "text-anchor": "middle" }, g));
    ps.forEach((p) => p.textContent = "z");
    return { draw(t) {
      ps.forEach((p, i) => {
        const u = (t * 0.4 + i / 3) % 1;
        p.setAttribute("x", f(x + u * 14 + i * 2));
        p.setAttribute("y", f(y - u * 26));
        p.setAttribute("font-size", f(6 + u * 6));
        p.setAttribute("opacity", f(Math.sin(u * Math.PI)));
      });
    } };
  }
  function bird(g, x, y, s = 1, dir = 1, seed = 1, mode = "peck") {
    const body = paint(g, "#a7a9b0", PS * 0.8), head = paint(g, "#8f9199", PS * 0.8), legs = pen(g, PS * 0.7), beak = blot(g, "#e6853a"), eye = blot(g);
    return { draw(t) {
      const pk = mode === "peck" ? Math.max(0, Math.sin(t * 4.2 + seed * 2.1)) ** 3 : 0, wob2 = Math.sin(t * 3 + seed) * 0.6;
      const X2 = (v) => x + dir * v * s, Y = (v) => y + v * s;
      setD(body, `M${f(X2(-8))} ${f(Y(-6))} Q${f(X2(-2))} ${f(Y(-13))} ${f(X2(7))} ${f(Y(-8))} Q${f(X2(8))} ${f(Y(-2))} ${f(X2(0))} ${f(Y(-1))} Q${f(X2(-8))} ${f(Y(-1))} ${f(X2(-8))} ${f(Y(-6))}Z`);
      const hx = 7 + pk * 3, hy = -10 + pk * 7;
      setD(head, `M${f(X2(hx - 3))} ${f(Y(hy))} a${f(3 * s)} ${f(3 * s)} 0 1 1 ${f(dir * 6 * s)} 0 a${f(3 * s)} ${f(3 * s)} 0 1 1 ${f(-dir * 6 * s)} 0Z`);
      setD(beak, `M${f(X2(hx + 2.6))} ${f(Y(hy - 0.6))} L${f(X2(hx + 6.4))} ${f(Y(hy + 0.6))} L${f(X2(hx + 2.6))} ${f(Y(hy + 1.4))}Z`);
      setD(eye, `M${f(X2(hx + 1))} ${f(Y(hy - 1))} a0.7 0.7 0 1 0 0.1 0Z`);
      setD(legs, `M${f(X2(-1))} ${f(Y(-1))} l${f(-wob2)} 0 ${f(0)} ${f(1)} M${f(X2(2))} ${f(Y(-1))} l0 1.8`);
    } };
  }
  function toaster(g, x, base) {
    box(g, x - 13, base - 14, x + 13, base, "#c9ccd2", 0.55);
    const toast = paint(g, "#d9b27a", PS * 0.8);
    const sl = pen(g, PD);
    setD(sl, `M${x - 8} ${base - 14} l16 0`);
    return { draw(t) {
      const c = t % 6, up = c > 4.6 ? Math.sin(Math.min(1, (c - 4.6) / 0.25) * Math.PI / 2) : c < 0.6 ? 1 - c / 0.6 : 0;
      setD(toast, `M${f(x - 7)} ${f(base - 14 - up * 12)} q0 -4 3.5 -4 q3.5 0 3.5 4 l0 ${f(8 + (1 - up) * 0)} l-7 0Z M${f(x + 1)} ${f(base - 14 - up * 12)} q0 -4 3.5 -4 q3.5 0 3.5 4 l0 8 l-7 0Z`);
      toast.setAttribute("opacity", f(up > 0.02 ? 1 : 0));
    } };
  }
  function kettle(g, x, base) {
    const k = paint(g, "#c9ccd2", PS);
    setD(k, `M${x - 9} ${base} L${x - 8} ${base - 16} Q${x} ${base - 22} ${x + 8} ${base - 16} L${x + 9} ${base}Z`);
    wash(k, "#b8bcc6", 0.7);
    pen(g, PS).setAttribute("d", `M${x + 9} ${base - 12} q8 -2 6 -9 M${x - 9} ${base - 14} q-6 -1 -9 -6 l4 -3`);
    const lid = pen(g, PS * 1.3);
    const st = steam(g, x - 17, base - 24, 3, 1);
    return { draw(t) {
      const r = Math.sin(t * 22) * (t % 7 > 5 ? 0.9 : 0);
      setD(lid, `M${f(x - 3)} ${f(base - 20.4 + r)} l6 0`);
      st.draw(t);
    } };
  }
  function noteBoard(g, x, y, w = 70, h = 50, notes = ["milk?", "RENT", "bins!"]) {
    box(g, x - w / 2, y - h / 2, x + w / 2, y + h / 2, "#c9a77c", 0.5);
    const cols = ["#fff1a8", "#ffd1c1", "#c9e7c0"];
    const ns = notes.map((tx, i) => {
      const gg = el("g", {}, g);
      const px = x - w / 2 + 6 + i % 2 * (w / 2 - 2), py = y - h / 2 + 5 + Math.floor(i / 2) * (h / 2 - 2);
      paint(gg, cols[i % 3], PD).setAttribute("d", rectD(0, 0, w / 2 - 8, h / 2 - 8));
      label(gg, tx, (w / 2 - 8) / 2, (h / 2 - 8) / 2 + 3, 7, 700);
      return { gg, px, py, i };
    });
    return { draw(t, wd = 0) {
      ns.forEach((n) => setA(n.gg, "transform", `translate(${f(n.px)} ${f(n.py)}) rotate(${f(Math.sin(t * 1.1 + n.i) * 1.2 + (n.i % 2 ? 2 : -2))})`));
    } };
  }
  function sandwichBoard(g, x, base, txt) {
    const gg = el("g", {}, g);
    paint(gg, "#f4efe0", PS).setAttribute("d", `M-14 0 L-11 -34 L11 -34 L14 0Z`);
    pen(gg, PS * 1.2).setAttribute("d", "M-12 0 l-4 5 M12 0 l4 5");
    txt.forEach((s, i) => label(gg, s, 0, -24 + i * 8, 6.4 - i * 0.2, 700));
    return { draw(t, wd = 0) {
      setA(gg, "transform", `translate(${x} ${base}) rotate(${f(Math.sin(t * 2.3) * 1.4 + wd * 1.5)} 0 0)`);
    } };
  }
  function dog(g, x, base, s = 1, dir = 1) {
    const body = paint(g, "#d9b27a", PS), head = paint(g, "#d9b27a", PS), ear = paint(g, "#a6783f", PS * 0.8), tail = pen(g, PS * 1.8, "#a6783f"), legs = pen(g, PS * 1.3), eye = blot(g), nose = blot(g);
    return { draw(t) {
      const X2 = (v) => x + dir * v * s, Y = (v) => base + v * s, wag = Math.sin(t * 11) * 6, pant = Math.sin(t * 2.2) * 0.8;
      setD(body, `M${f(X2(-14))} ${f(Y(-12))} Q${f(X2(0))} ${f(Y(-20 + pant))} ${f(X2(12))} ${f(Y(-14))} L${f(X2(12))} ${f(Y(-4))} L${f(X2(-14))} ${f(Y(-4))}Z`);
      setD(head, `M${f(X2(10))} ${f(Y(-20))} Q${f(X2(16))} ${f(Y(-26))} ${f(X2(22))} ${f(Y(-20))} L${f(X2(27))} ${f(Y(-16))} L${f(X2(21))} ${f(Y(-11))} Q${f(X2(12))} ${f(Y(-9))} ${f(X2(10))} ${f(Y(-20))}Z`);
      setD(ear, `M${f(X2(13))} ${f(Y(-24))} q${f(dir * -4 * s)} ${f(8 * s)} ${f(dir * 1 * s)} ${f(10 * s)}`);
      setD(tail, `M${f(X2(-14))} ${f(Y(-12))} q${f(dir * -8 * s)} ${f(-4 * s + wag * 0.2)} ${f(dir * -9 * s)} ${f(-12 * s + wag * s * 0.4)}`);
      setD(legs, `M${f(X2(-10))} ${f(Y(-4))} L${f(X2(-10))} ${f(Y(0))} M${f(X2(-5))} ${f(Y(-4))} L${f(X2(-5))} ${f(Y(0))} M${f(X2(6))} ${f(Y(-4))} L${f(X2(6))} ${f(Y(0))} M${f(X2(10))} ${f(Y(-4))} L${f(X2(10))} ${f(Y(0))}`);
      setD(eye, `M${f(X2(19))} ${f(Y(-19))} a0.9 0.9 0 1 0 0.1 0Z`);
      setD(nose, `M${f(X2(26))} ${f(Y(-17))} a1.4 1.2 0 1 0 0.1 0Z`);
    } };
  }
  function bus(g, lane, dur = 26, sc = 0.9) {
    const gg = el("g", {}, g);
    gg.style.setProperty("--ps", String(1 / sc));
    paint(gg, "#c4574f", PS).setAttribute("d", "M0 0 L0 -44 Q0 -48 4 -48 L96 -48 Q100 -48 100 -44 L100 0Z");
    wash(gg.lastChild, "#c4574f", 0.75);
    pen(gg, PS).setAttribute("d", "M0 -22 L100 -22 M0 -3 L100 -3");
    for (let i = 0; i < 5; i++) {
      const wx = 6 + i * 15;
      const r = shape(gg, PD);
      r.setAttribute("d", rectD(wx, -44, wx + 11, -27));
      wash(r, "#b8d0df", 0.6);
      const r2 = shape(gg, PD);
      r2.setAttribute("d", rectD(wx, -20, wx + 11, -6));
      wash(r2, "#b8d0df", 0.6);
    }
    {
      const dr = shape(gg, PS);
      dr.setAttribute("d", rectD(82, -35, 95, -2));
      wash(dr, "#b8d0df", 0.6);
      pen(gg, PD).setAttribute("d", "M88.5 -35 L88.5 -2");
    }
    [18, 80].forEach((wx) => {
      el("circle", { cx: wx, cy: 0, r: 6, fill: "#2d303b", stroke: "#1c1c1c", "stroke-width": 0.6 / sc }, gg);
    });
    label(gg, "23 TOWN CENTRE", 50, -49.5, 5.5, 700);
    return { draw(t) {
      const u = (t + lane) % dur / dur, x = -130 + u * (W + 260);
      setA(gg, "transform", `translate(${f(x)} ${lane}) scale(${f(sc)})`);
      gg.setAttribute("opacity", f(1));
    } };
  }
  function lampPost(g, x, base, h = 70) {
    pen(g, PS * (1.5 + Math.max(0, h - 90) / 160)).setAttribute("d", `M${x} ${base} L${x} ${base - h} Q${x} ${base - h - 8} ${x + 8} ${base - h - 8}`);
    const hd = shape(g, PS);
    hd.setAttribute("d", `M${x + 3} ${base - h - 10} L${x + 16} ${base - h - 10} L${x + 14} ${base - h - 5} L${x + 5} ${base - h - 5}Z`);
    wash(hd, "#d9d6cc", 0.4);
    pen(g, PS).setAttribute("d", `M${x - 3} ${base} L${x + 3} ${base}`);
  }
  function tree(g, x, base, cy, r, seed, col = "#a9ca8a") {
    const Rr = seeded(seed), gg = el("g", {}, g);
    const trunk = shape(gg, PS);
    setD(trunk, `M${x - 7} ${base} Q${x - 5} ${(base + cy) / 2} ${x - 3.4} ${cy + r * 0.3} L${x + 3.4} ${cy + r * 0.3} Q${x + 5.5} ${(base + cy) / 2} ${x + 7.5} ${base}Z`);
    wash(trunk, "#b99f84", 0.5);
    pen(gg, PD).setAttribute("d", `M${x - 2} ${base - 4} q1 -22 -1 -44 M${x + 3} ${base - 6} q0 -20 1 -36`);
    const N = 15, pts = Array.from({ length: N }, (_, i) => {
      const th = i / N * Math.PI * 2, rr = r * (0.88 + Rr(0, 0.22));
      return { th, x: x + rr * 1.1 * Math.cos(th), y: cy + rr * 0.86 * Math.sin(th) };
    });
    const can = shape(gg, PS);
    wash(can, col, 0.5);
    const curls = Array.from({ length: 11 }, () => {
      const a = Rr(0, 6.28), rr = Rr(0.1, 0.78) * r;
      return { x: x + rr * 1.05 * Math.cos(a), y: cy + rr * 0.8 * Math.sin(a) - 4, p: Rr(0, 6) };
    });
    const cp = pen(gg, PD * 1.2);
    return { g: gg, draw(t, wv = 0) {
      const P2 = pts.map((p, i) => {
        const k = (1 - Math.sin(p.th)) / 2;
        return [p.x + (wv * 3.4 + Math.sin(t * 2.3 + i * 1.7) * 0.7) * k, p.y + Math.sin(t * 1.9 + i * 2.1) * 0.7 * k];
      });
      const mid = (a, b) => {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - x, dy = my - cy, l = Math.hypot(dx, dy) || 1;
        return [mx + dx / l * r * 0.18, my + dy / l * r * 0.18];
      };
      let d = `M${f(P2[0][0])} ${f(P2[0][1])}`;
      for (let i = 1; i <= P2.length; i++) {
        const a = P2[i - 1], b = P2[i % P2.length], m = mid(a, b);
        d += ` Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}`;
      }
      setD(can, d + "Z");
      let cd = "";
      for (const c of curls) {
        const k = clamp((cy - c.y) / r * 0.5 + 0.5, 0, 1);
        cd += `M${f(c.x + (wv * 3.4 + Math.sin(t * 2.6 + c.p) * 0.9) * k)} ${f(c.y)} q4 -5 8 0 q-3 -1.5 -5.5 2 `;
      }
      setD(cp, cd);
    } };
  }
  function bench(g, x, y, back = 1) {
    const w = 54, sy = y - 20;
    box(g, back > 0 ? x + 14 : x - 18, sy - 22, back > 0 ? x + 18 : x - 14, sy, "#c9a77c", 0.5, PS);
    box(g, x - w / 2, sy, x + w / 2, sy + 3.6, "#c9a77c", 0.5);
    pen(g, PS * 1.3).setAttribute("d", `M${x - w / 2 + 6} ${sy + 3.6} L${x - w / 2 + 6} ${y - 1} M${x + w / 2 - 6} ${sy + 3.6} L${x + w / 2 - 6} ${y - 1}`);
  }
  function shelf(g, x0, x1, y, rows = 3, rowH = 26, seed = 4) {
    const r = seeded(seed);
    const cols = ["#c4574f", "#4c7399", "#8a9a62", "#e0a43e", "#7a6aa8", "#6f9a8e", "#d27a3a"];
    box(g, x0, y - rows * rowH, x1, y, "#b99f84", 0.45);
    for (let k = 0; k < rows; k++) {
      const by = y - k * rowH - 2;
      let x = x0 + 3;
      while (x < x1 - 6) {
        const w = r(3.2, 6.4), h = r(14, 22);
        const b = paint(g, cols[Math.floor(r(0, 6.99))], PD * 1.1);
        wash(b, cols[Math.floor(r(0, 6.99))], 0.7);
        setD(b, rectD(x, by - h, x + w, by));
        x += w + 0.6;
        if (r() < 0.12) x += 7;
      }
      pen(g, PS).setAttribute("d", `M${x0} ${by + 2} L${x1} ${by + 2}`);
    }
    return still(g);
  }
  function rain(g, n = 70) {
    const p = pen(g, 0.5, "#7a8a9a");
    const r = seeded(9);
    const D2 = Array.from({ length: n }, () => [r(0, W), r(0, H), r(0.7, 1.3)]);
    return { draw(t) {
      let d = "";
      for (const [x, y, k] of D2) {
        const yy = (y + t * 520 * k) % (H + 30) - 15, xx = (x - t * 90 * k + W * 2) % (W + 20);
        d += `M${f(xx)} ${f(yy)} l-3 10 `;
      }
      setD(p, d);
      p.setAttribute("opacity", "0.55");
    } };
  }
  function birds(g, seed = 1, n = 0) {
    const r = seeded(seed * 7 + 3);
    const N = n || 2 + Math.floor(r(0, 2.99));
    const B = Array.from({ length: N }, (_, i) => ({ x0: r(0, W + 120), y: 44 + r(0, 80), v: 11 + r(0, 9), s: 1.15 + r(0, 0.6), ph: r(0, 6.28), fl: 3.2 + r(0, 1.2), dir: 1 }));
    const p = pen(g, PS * 1.5);
    return { draw(t) {
      let d = "";
      for (const b of B) {
        const x = (b.x0 + t * b.v) % (W + 120) - 60, y = b.y + Math.sin(t * 0.7 + b.ph) * 5, w = 8 * b.s, up = Math.sin(t * b.fl * 2 + b.ph);
        const tip = -up * 5.5 * b.s;
        d += `M${f(x - w)} ${f(y + tip)} Q${f(x - w * 0.45)} ${f(y + tip * 0.3 - 1.5 * b.s)} ${f(x)} ${f(y)} Q${f(x + w * 0.45)} ${f(y + tip * 0.3 - 1.5 * b.s)} ${f(x + w)} ${f(y + tip)} `;
      }
      setD(p, d);
    } };
  }
  function chair(g, x, y, dir, s) {
    const X2 = (lx) => x + dir * (lx - 40) * s, Y = (ly) => y + (ly - 120) * s;
    const x0 = Math.min(X2(25), X2(53)), x1 = Math.max(X2(25), X2(53));
    pen(g, PS * 1.2).setAttribute("d", `M${f(X2(28))} ${f(Y(96))} L${f(X2(28))} ${f(Y(119))} M${f(X2(50))} ${f(Y(96))} L${f(X2(50))} ${f(Y(119))} M${f(X2(26.5))} ${f(Y(96))} L${f(X2(26))} ${f(Y(60))}`);
    const bk = shape(g, PS);
    setD(bk, `M${f(X2(24.5))} ${f(Y(62))} L${f(X2(27.5))} ${f(Y(62))} L${f(X2(28.2))} ${f(Y(84))} L${f(X2(25.2))} ${f(Y(84))}Z`);
    wash(bk, "#c9a77c", 0.5);
    const st = shape(g, PS);
    setD(st, `M${f(x0)} ${f(Y(96))} L${f(x1)} ${f(Y(96))} L${f(x1)} ${f(Y(99.2))} L${f(x0)} ${f(Y(99.2))}Z`);
    wash(st, "#c9a77c", 0.5);
  }

  // src/stage.ts
  var svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet" });
  svg.style.color = "#1c1c1c";
  svg.style.setProperty("--k", "1");
  var defs = el("defs", {}, svg);
  var flt = el("filter", { id: "ink-edge", x: "-1%", y: "-1%", width: "102%", height: "102%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.55", numOctaves: 1, seed: 7, result: "n" }, flt);
  el("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: 0.55, xChannelSelector: "R", yChannelSelector: "G" }, flt);
  var hb = el("filter", { id: "hblur", x: "-15%", y: "-5%", width: "130%", height: "110%" }, defs);
  var hblur = el("feGaussianBlur", { stdDeviation: "0 0" }, hb);
  var fx = el("g", {}, svg);
  var scene = el("g", { filter: "url(#ink-edge)" }, fx);
  var camA = el("g", {}, scene);
  var cam = el("g", { id: "camInner" }, camA);
  var camB = el("g", { style: "display:none" }, scene);
  el("use", { href: "#camInner" }, camB);
  for (const [id, x] of [["clipL", 0], ["clipR", W / 2 + 3]]) el("rect", { x: x === 0 ? 0 : x, y: 0, width: W / 2 - 3, height: H }, el("clipPath", { id }, defs));
  var splitLine = el("rect", { x: W / 2 - 3, y: 0, width: 6, height: H, fill: "#fdfcf8", stroke: "#1c1c1c", "stroke-width": 1.6, opacity: 0, "pointer-events": "none" }, svg);
  var L = {};
  for (const k of ["sky", "bg", "ground", "mid", "bgActors", "veil", "fgActors", "air"]) L[k] = el("g", {}, cam);
  var veilRect = el("rect", { x: -400, y: -300, width: W + 800, height: H + 600, fill: PAPER, opacity: 0 }, L.veil);
  var ui = el("g", {}, svg);
  var uiCards = el("g", {}, ui);
  var uiCollage = el("g", {}, ui);
  var uiTags = el("g", {}, ui);
  var uiCaps = el("g", {}, ui);
  var flash = el("rect", { x: 0, y: 0, width: W, height: H, fill: "#ffffff", opacity: 0, "pointer-events": "none" }, svg);
  var fade = el("rect", { x: 0, y: 0, width: W, height: H, fill: PAPER, opacity: 0, "pointer-events": "none" }, svg);
  function mount() {
    document.getElementById("stage").appendChild(svg);
  }

  // src/figure.ts
  var EXPR_KEYS = ["bL", "bR", "ang", "lid", "big", "ring", "curve", "skew", "mo", "gape", "happy", "blush", "sweat", "vein", "puff"];
  var X = (o) => ({ bL: 0, bR: 0, ang: 0, lid: 1, big: 1, ring: 0, curve: 0.08, skew: 0, mo: 1, gape: 0, happy: 0, blush: 0, sweat: 0, vein: 0, puff: 0, ...o });
  var EXPRESSIONS = {
    neutral: X({}),
    polite: X({ bL: 0.25, bR: 0.25, lid: 0.9, curve: 0.95, mo: 0.9 }),
    worried: X({ bL: 0.45, bR: 0.55, ang: 0.95, curve: -0.55, sweat: 1, mo: 0.9, lid: 1.05 }),
    shocked: X({ bL: 1, bR: 1, big: 1.55, ring: 1, curve: 0, mo: 1.5, gape: 0.85, lid: 1.1 }),
    relieved: X({ bL: 0.35, bR: 0.4, ang: 0.55, lid: 0.55, curve: 0.85, puff: 1, mo: 0.85 }),
    sly: X({ bL: 0.95, bR: -0.25, ang: -0.25, lid: 0.55, curve: 0.5, skew: 1, mo: 0.85 }),
    happy: X({ bL: 0.45, bR: 0.45, happy: 1, curve: 1, blush: 1, mo: 1.25 }),
    angry: X({ bL: -0.65, bR: -0.65, ang: -1, lid: 0.78, curve: -0.75, vein: 1, mo: 1.2 }),
    sad: X({ bL: 0.25, bR: 0.3, ang: 1, lid: 0.8, curve: -0.85, mo: 0.8 }),
    thinking: X({ bL: 0.5, bR: -0.1, ang: -0.1, lid: 0.85, curve: -0.1, skew: -0.6, mo: 0.8 })
  };
  var blendExpr = (a, b, u) => {
    const o = {};
    for (const k of EXPR_KEYS) o[k] = lerp(a[k], b[k], u);
    return o;
  };
  var A1 = 17;
  var A2 = 16;
  function trainerD(node, ankle, toe = 0) {
    const r = toe * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
    const S = (x, y) => [ankle[0] + x * c - y * sn, ankle[1] + x * sn + y * c];
    setD(node, `M${pt(S(-2, -1))} L${pt(S(4.4, -0.5))} Q${pt(S(8, 0.4))} ${pt(S(7, 2.6))} L${pt(S(-2.2, 2.5))} Q${pt(S(-3.2, 1))} ${pt(S(-2, -1))}Z M${pt(S(-2.3, 1.5))} L${pt(S(7.4, 1.6))} M${pt(S(1.4, -0.4))} L${pt(S(3.6, 0.6))}`);
  }
  var hairCol = (l) => l.hair.color;
  var HP = {
    open: { fl: [3.8, 4.3, 3.9, 3], fa: [-14, -5, 4, 13], fb: [4, 2, 4, 6], tl: 3.2, ta: -58, tb: -8, wrist: -10 },
    palm: { fl: [4.3, 4.8, 4.4, 3.4], fa: [-6, -2, 2, 6], fb: [0, 0, 0, 0], tl: 3.4, ta: -42, tb: -6, wrist: -4 },
    point: { fl: [5, 2.6, 2.4, 2], fa: [-3, 58, 62, 66], fb: [0, 78, 80, 80], tl: 2.8, ta: -28, tb: 18, thumbFront: true, wrist: -8 },
    fist: { fl: [2.6, 2.7, 2.6, 2.3], fa: [66, 70, 74, 78], fb: [92, 92, 92, 92], tl: 3, ta: 20, tb: 40, thumbFront: true, wrist: 8 },
    hold: { fl: [3, 3.2, 3, 2.5], fa: [22, 26, 30, 34], fb: [58, 60, 62, 64], tl: 3, ta: -18, tb: 32, thumbFront: true, wrist: 0 },
    rest: { fl: [3.4, 3.7, 3.4, 2.8], fa: [16, 20, 25, 30], fb: [22, 24, 26, 28], tl: 2.8, ta: 38, tb: 10, wrist: 12 }
  };
  function makeHand(parent, pw, skin) {
    const g = el("g", {}, parent);
    const inkW = (fw) => `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw * 1.75}px + ${fw}px)`;
    const mk2 = (fw) => ({ ink: el("path", { fill: "none", stroke: "currentColor", "stroke-linecap": "round", "stroke-linejoin": "round", style: inkW(fw) }, g), paper: el("path", { fill: "none", stroke: skin, "stroke-linecap": "round", "stroke-linejoin": "round", style: `stroke-width:${fw}px` }, g), fw });
    const fingers = [mk2(1.15), mk2(1.2), mk2(1.15), mk2(1)];
    const thumb = mk2(1.25), thumbF = mk2(1.25);
    const palm = shape(g, pw * 0.9, skin);
    setD(palm, "M0 -2.3 Q1.2 -2.7 2.6 -2.5 L4.2 -2.2 Q4.9 0 4.2 2.2 L2.6 2.5 Q1.2 2.7 0 2.3 Q-0.5 0 0 -2.3Z");
    const seg = (bx, by, len, a, b) => {
      const r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
      const p1 = [bx + Math.cos(r1) * len * 0.5, by + Math.sin(r1) * len * 0.5];
      const p2 = [p1[0] + Math.cos(r2) * len * 0.5, p1[1] + Math.sin(r2) * len * 0.5];
      return `M${f(bx)} ${f(by)} L${pt(p1)} L${pt(p2)}`;
    };
    return {
      g,
      draw(style, pos, ang) {
        const P = HP[style] || HP.rest;
        setA(g, "transform", `translate(${f(pos[0])} ${f(pos[1])}) rotate(${f(ang + P.wrist)})`);
        const ys = [-1.65, -0.55, 0.55, 1.65];
        for (let i = 0; i < 4; i++) {
          const d = seg(4, ys[i], P.fl[i], P.fa[i], P.fb[i]);
          setD(fingers[i].ink, d);
          setD(fingers[i].paper, d);
        }
        const td = seg(1.3, -2, P.tl, P.ta, P.tb);
        const front = !!P.thumbFront;
        setD(thumb.ink, front ? "" : td);
        setD(thumb.paper, front ? "" : td);
        setD(thumbF.ink, front ? td : "");
        setD(thumbF.paper, front ? td : "");
        g.insertBefore(palm, thumbF.ink);
      }
    };
  }
  function createFigure(parent, look, opts = {}) {
    const pw = 0.82;
    const g = el("g", {}, parent);
    const shadow = el("path", { d: "M8 120 Q40 124 74 120 Q40 117 8 120Z", fill: "#1c1c1c", opacity: 0.16 }, g);
    const lowerSkirt = look.lower === "skirt";
    const legs = [limb(g, lowerSkirt ? 3.4 : 4.6, pw), limb(g, lowerSkirt ? 3.4 : 4.6, pw)];
    if (!lowerSkirt) legs.forEach((l) => solid(l, look.trousers));
    const trainer = look.shoeStyle === "trainer";
    const shoes = trainer ? [paint(g, look.shoes || "#f4f1ea", pw), paint(g, look.shoes || "#f4f1ea", pw)] : [blot(g, look.shoes || "#1c1c1c"), blot(g, look.shoes || "#1c1c1c")];
    const skirt = lowerSkirt ? paint(g, look.trousers, pw) : null;
    const ug = el("g", {}, g);
    const topCol = look.top.color;
    const armW = look.top.kind === "puffer" ? 5 : look.top.kind === "hoodie" ? 4.3 : look.top.kind === "zip" ? 4.1 : 3.8;
    const pack = look.bag?.kind === "backpack" ? paint(ug, look.bag.color, pw) : null;
    const packStrap = pack ? pen(ug, pw * 1.6, look.bag.color) : null;
    const farArm = limb(ug, armW, pw);
    solid(farArm, topCol);
    const farHand = makeHand(ug, pw, look.skin || PAPER);
    const hoodP = look.top.kind === "hoodie" ? paint(ug, topCol, pw) : null;
    const neck = shape(ug, pw, look.skin || PAPER);
    const collar = pen(ug, pw * 0.85);
    const body = paint(ug, topCol, pw);
    const accent = look.top.accent ? paint(ug, look.top.accent, pw * 0.7) : null;
    const shirt = shape(ug, pw * 0.7, look.top.kind === "puffer" || look.top.kind === "zip" ? look.top.color : look.top.shirt || "#f4f1ea");
    const lapel = pen(ug, pw * 0.7);
    const detail = pen(ug, pw * 0.6);
    const stripesP = look.stripes ? pen(ug, pw * 0.35, "rgba(255,255,255,0.45)") : null;
    const tie = look.tie ? paint(ug, look.tie, pw * 0.6) : null;
    const lany = look.lanyard ? pen(ug, pw * 0.9, look.lanyard) : null;
    const badge = look.lanyard ? paint(ug, "#fffdf4", pw * 0.5) : null;
    const pocketSq = look.pocketSquare ? paint(ug, look.pocketSquare, pw * 0.5) : null;
    const hg = el("g", {}, ug);
    const hairB = blot(hg, hairCol(look));
    const hairBun = look.hair.style === "bun" || look.hair.style === "pony" ? blot(hg, hairCol(look)) : null;
    const head = el("ellipse", { rx: 4.9, ry: 5.8, fill: look.skin || PAPER, stroke: "currentColor", style: `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw}px)` }, hg);
    const ear = pen(hg, pw * 0.8);
    const beard = look.facial === "beard" ? blot(hg, hairCol(look)) : null;
    const stache = look.facial === "stache" ? blot(hg, hairCol(look)) : null;
    const stub = look.facial === "stubble" ? pen(hg, pw * 0.45) : null;
    const hairF = blot(hg, hairCol(look));
    const hairLine = pen(hg, pw * 0.5, "rgba(255,255,255,0.55)");
    const nose = pen(hg, pw * 0.8);
    const eyeSc = [el("path", { fill: PAPER, stroke: "currentColor", style: `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw * 0.7}px)` }, hg), el("path", { fill: PAPER, stroke: "currentColor", style: `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw * 0.7}px)` }, hg)];
    const eyes = [blot(hg), blot(hg)];
    const eyeLine = pen(hg, pw * 0.8);
    const brows = [blot(hg, look.browCol || "#1c1c1c"), blot(hg, look.browCol || "#1c1c1c")];
    const glasses = look.glasses ? pen(hg, pw * (look.glasses === "shades" ? 1.2 : 0.85)) : null;
    const shades = look.glasses === "shades" ? blot(hg, "rgba(20,20,20,0.88)") : null;
    const mouth = el("path", { fill: "none", stroke: "currentColor", style: `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw * 0.9}px)`, "stroke-linecap": "round", "stroke-linejoin": "round" }, hg);
    const blushP = pen(hg, pw * 0.5, "#c4574f");
    const hat = look.hat ? paint(hg, look.hat.color, pw) : null;
    const hatLine = look.hat ? pen(hg, pw * 0.5) : null;
    const headset = look.headset ? pen(hg, pw * 0.9) : null;
    const fxSweat = [0, 1].map(() => el("path", { fill: "#cfe6f2", stroke: "currentColor", style: `stroke-width:calc(var(--k,1)*var(--ps,1)*${pw * 0.7}px)`, opacity: 0 }, ug));
    const fxVein = pen(ug, pw * 0.9, "#c4574f");
    const fxPuff = pen(ug, pw * 0.8);
    const tote = look.bag?.kind === "tote" ? paint(ug, look.bag.color, pw * 0.9) : null;
    const toteStrap = tote ? pen(ug, pw * 1.1, "#1c1c1c") : null;
    const toteArt = tote ? pen(ug, pw * 0.6, "#c4574f") : null;
    const nearArm = limb(ug, armW, pw);
    solid(nearArm, topCol);
    const nearHand = makeHand(ug, pw, look.skin || PAPER);
    const heldG = el("g", {}, ug);
    const heldKinds = {};
    function makeHeld(kind) {
      const h = el("g", { opacity: 0 }, heldG);
      const pw2 = pw * 0.8;
      if (kind === "letter") {
        paint(h, "#fffdf4", pw2).setAttribute("d", "M-6.5 -9 L6.5 -9 L6.5 6 L-6.5 6Z");
        pen(h, pw * 0.5).setAttribute("d", "M-4.5 -6 L4.5 -6 M-4.5 -3.4 L4.5 -3.4 M-4.5 -0.8 L4.5 -0.8 M-4.5 1.8 L1 1.8");
        el("path", { d: "M1.4 -9.4 l3.6 0 l0 3.6Z", fill: "#e6853a" }, h);
      } else if (kind === "clipboard") {
        paint(h, "#c9a77c", pw2).setAttribute("d", "M-6 -10 L6 -10 L6 8 L-6 8Z");
        shape(h, pw * 0.5, "#fffdf4").setAttribute("d", "M-4.6 -7.6 L4.6 -7.6 L4.6 6.6 L-4.6 6.6Z");
        pen(h, pw * 0.45).setAttribute("d", "M-3.2 -4.6 L3.2 -4.6 M-3.2 -2.2 L3.2 -2.2 M-3.2 0.2 L3.2 0.2 M-3.2 2.6 L0.6 2.6");
        paint(h, "#8a8f98", pw * 0.5).setAttribute("d", "M-2.4 -11.4 L2.4 -11.4 L2.4 -8.6 L-2.4 -8.6Z");
      } else if (kind === "mug") {
        paint(h, "#e8e2d2", pw2).setAttribute("d", "M-3.6 -5 L3.6 -5 L3.2 3.6 Q0 4.6 -3.2 3.6Z");
        pen(h, pw2).setAttribute("d", "M3.6 -3.4 q3.2 0.2 2.6 2.4 q-0.6 1.6 -3 1.4");
        pen(h, pw * 0.4).setAttribute("d", "M-1 -9 q1.4 -1.4 0 -2.8 M1.4 -8.6 q1.2 -1.2 0 -2.4");
      } else if (kind === "phone") {
        paint(h, "#2d303b", pw2).setAttribute("d", "M-2.6 -4.6 L2.6 -4.6 L2.6 4.6 L-2.6 4.6Z");
        el("path", { d: "M-1.8 -3.6 L1.8 -3.6 L1.8 3 L-1.8 3Z", fill: "#bcd6e4" }, h);
      } else if (kind === "folder") {
        paint(h, "#e0c27a", pw2).setAttribute("d", "M-6 -8 L6 -8 L6 6 L-6 6Z");
        pen(h, pw * 0.5).setAttribute("d", "M-6 -5 L6 -5 M-4 -2 L3 -2");
      } else if (kind === "tablet") {
        paint(h, "#2d303b", pw2).setAttribute("d", "M-6 -7 L6 -7 L6 6 L-6 6Z");
        el("path", { d: "M-5 -6 L5 -6 L5 5 L-5 5Z", fill: "#cfdbe4" }, h);
        pen(h, pw * 0.4).setAttribute("d", "M-3.4 -3.4 L3.4 -3.4 M-3.4 -1 L3.4 -1 M-3.4 1.4 L0 1.4");
      } else if (kind === "shield") {
        paint(h, "#c9a77c", pw2).setAttribute("d", "M-11 -14 L11 -14 L11 14 L-11 14Z");
        pen(h, pw * 0.7).setAttribute("d", "M-11 -3 l22 0 M-6 -14 l0 28 M6 -14 l0 28");
        el("circle", { cx: 8, cy: 4, r: 1.2, fill: "#1c1c1c" }, h);
        pen(h, pw * 0.6, "#c4574f").setAttribute("d", "M-7 -11 l14 0");
      } else if (kind === "cardmachine") {
        paint(h, "#2d303b", pw2).setAttribute("d", "M-3.6 -7 L3.6 -7 L3.2 7 L-3.2 7Z");
        el("rect", { x: -2.6, y: -6, width: 5.2, height: 3.4, fill: "#bcd6e4" }, h);
        for (let i = 0; i < 6; i++) el("rect", { x: -2.4 + i % 3 * 1.8, y: -1.4 + Math.floor(i / 3) * 2, width: 1.2, height: 1.2, fill: "#9aa0a8" }, h);
      } else if (kind === "form") {
        paint(h, "#fffdf4", pw2).setAttribute("d", "M-6 -9 L6 -9 L6 8 L-6 8Z");
        pen(h, pw * 0.45).setAttribute("d", "M-4 -6 L4 -6 M-4 -3.4 L4 -3.4 M-4 -0.8 L4 -0.8");
        pen(h, pw * 0.6, "#4c7399").setAttribute("d", "M-4 4 q1 -3 2 0 q1 3 2 0 q1 -3 3 0");
      } else if (kind === "trolley") {
        pen(h, pw * 1.3, "#6c7076").setAttribute("d", "M-2 -2 L2 -2 L5 -16 M5 -16 L38 -16 L33 6 L8 6 L5 -16 M8 -9 L36 -9 M16 -16 L18 6 M26 -16 L27 6 M10 6 l-2 8 M31 6 l2 8");
        el("circle", { cx: 8, cy: 15, r: 2.4, fill: "#2d303b" }, h);
        el("circle", { cx: 33, cy: 15, r: 2.4, fill: "#2d303b" }, h);
        paint(h, "#d9a064", pw * 0.8).setAttribute("d", "M18 -17 q-6 -2 -4 -8 q5 -3 8 0 q4 6 -4 8Z");
      } else if (kind === "basket") {
        pen(h, pw * 1.1).setAttribute("d", "M-8 -2 Q0 -20 8 -2");
        paint(h, "#c9a77c", pw * 0.9).setAttribute("d", "M-11 -2 L11 -2 L8 10 L-8 10Z");
        pen(h, pw * 0.5).setAttribute("d", "M-9 2 l18 0 M-8 6 l16 0");
        paint(h, "#d9a064", pw * 0.7).setAttribute("d", "M-3 -2 q-4 -6 1 -8 q5 0 4 8Z");
      } else if (kind === "cup") {
        paint(h, "#f4f1ea", pw2).setAttribute("d", "M-3.2 -5 L3.2 -5 L2.4 5 L-2.4 5Z");
        paint(h, "#8a5a3c", pw2).setAttribute("d", "M-3 -1.2 L3 -1.2 L2.8 2.2 L-2.8 2.2Z");
        paint(h, "#1c1c1c", pw2).setAttribute("d", "M-3.8 -6.8 L3.8 -6.8 L3.4 -5 L-3.4 -5Z");
      } else if (kind === "stamp") {
        paint(h, "#8a5a3c", pw2).setAttribute("d", "M-1.4 -8 L1.4 -8 L1.4 -2 L-1.4 -2Z");
        el("circle", { cx: 0, cy: -9, r: 2, fill: "#8a5a3c", stroke: "#1c1c1c", "stroke-width": 0.5 }, h);
        paint(h, "#c4574f", pw2).setAttribute("d", "M-4.6 -2 L4.6 -2 L4.6 1 L-4.6 1Z");
      } else if (kind === "idcard") {
        paint(h, "#fffdf4", pw2).setAttribute("d", "M-5 -3.4 L5 -3.4 L5 3.4 L-5 3.4Z");
        el("rect", { x: -4, y: -2.4, width: 3.2, height: 3.4, fill: "#bcd6e4", stroke: "#1c1c1c", "stroke-width": 0.3 }, h);
        pen(h, pw * 0.4).setAttribute("d", "M0 -1.6 L3.8 -1.6 M0 0 L3.8 0 M0 1.6 L2.6 1.6");
      } else if (kind === "keys") {
        pen(h, pw * 0.8, "#8a7a3c").setAttribute("d", "M0 -4 l0 3 M-2 -1 l4 0 M-1.6 1 l0 3 M1.6 1 l0 3");
        el("circle", { cx: 0, cy: -5, r: 1.8, fill: "none", stroke: "#8a7a3c", "stroke-width": 0.6 }, h);
      }
      return h;
    }
    const getHeld = (k) => heldKinds[k] || (heldKinds[k] = makeHeld(k));
    const hairPaths = (hc, style) => {
      const [cx, cy] = hc;
      let back = "", front = "", bun = "", line = "";
      switch (style) {
        case "short":
          back = `M${f(cx - 5.4)} ${f(cy + 2)} Q${f(cx - 6.4)} ${f(cy - 6)} ${f(cx + 0.4)} ${f(cy - 6.6)} Q${f(cx + 5.8)} ${f(cy - 6.2)} ${f(cx + 5.4)} ${f(cy - 2.2)} Q${f(cx + 2.6)} ${f(cy - 4.6)} ${f(cx - 0.6)} ${f(cy - 4)} Q${f(cx - 3.8)} ${f(cy - 3.4)} ${f(cx - 4.2)} ${f(cy + 2.4)}Z`;
          break;
        case "curly": {
          const n = 9, pts = [];
          for (let i = 0; i <= n; i++) {
            const th = (205 - i * (185 / n)) * Math.PI / 180;
            pts.push([cx + 6.9 * Math.cos(th), cy - 7.4 * Math.sin(th)]);
          }
          back = `M${pt(pts[0])}`;
          for (let i = 1; i < pts.length; i++) back += ` A2.6 2.6 0 0 1 ${pt(pts[i])}`;
          back += ` Q${f(cx + 3.6)} ${f(cy - 3.4)} ${f(cx - 0.4)} ${f(cy - 3.4)} Q${f(cx - 4.2)} ${f(cy - 2.4)} ${f(cx - 4.4)} ${f(cy + 2.4)}Z`;
          front = `M${f(cx - 1)} ${f(cy - 6.4)} A2.2 2.2 0 0 1 ${f(cx + 3.2)} ${f(cy - 5.8)} A2 2 0 0 1 ${f(cx + 5)} ${f(cy - 4.2)} Q${f(cx + 2.6)} ${f(cy - 5.3)} ${f(cx - 1)} ${f(cy - 5.1)}Z`;
          break;
        }
        case "slick":
          back = `M${f(cx - 5.6)} ${f(cy + 3)} Q${f(cx - 7.2)} ${f(cy - 5.6)} ${f(cx + 1)} ${f(cy - 7.4)} Q${f(cx + 7)} ${f(cy - 6.4)} ${f(cx + 5.6)} ${f(cy - 1.6)} Q${f(cx + 3)} ${f(cy - 5.4)} ${f(cx - 1)} ${f(cy - 4.8)} Q${f(cx - 3.6)} ${f(cy - 3.8)} ${f(cx - 4.2)} ${f(cy + 2.6)}Z`;
          line = `M${f(cx - 3)} ${f(cy - 5.6)} Q${f(cx)} ${f(cy - 6.8)} ${f(cx + 3.6)} ${f(cy - 5.6)}`;
          break;
        case "bald":
          back = `M${f(cx - 5)} ${f(cy + 1.2)} Q${f(cx - 5.8)} ${f(cy - 1.4)} ${f(cx - 4.6)} ${f(cy - 2.6)} Q${f(cx - 4.4)} ${f(cy - 0.6)} ${f(cx - 3.8)} ${f(cy + 2)}Z`;
          break;
        case "grey":
          back = `M${f(cx - 5.2)} ${f(cy + 2.6)} Q${f(cx - 6.4)} ${f(cy - 4.6)} ${f(cx - 1)} ${f(cy - 5.6)} Q${f(cx + 3.6)} ${f(cy - 5.8)} ${f(cx + 4)} ${f(cy - 3.4)} Q${f(cx + 0.6)} ${f(cy - 4)} ${f(cx - 2.4)} ${f(cy - 2.6)} Q${f(cx - 3.8)} ${f(cy - 1.4)} ${f(cx - 4.2)} ${f(cy + 2.6)}Z`;
          break;
        case "bun":
          back = `M${f(cx - 5.4)} ${f(cy + 2)} Q${f(cx - 6.4)} ${f(cy - 6)} ${f(cx + 0.4)} ${f(cy - 6.8)} Q${f(cx + 5.6)} ${f(cy - 6.4)} ${f(cx + 5.2)} ${f(cy - 2)} Q${f(cx + 1.4)} ${f(cy - 4.6)} ${f(cx - 4.2)} ${f(cy - 1.6)}Z`;
          bun = `M${f(cx - 6.6)} ${f(cy - 4.6)} a3 3 0 1 1 6 0 a3 3 0 1 1 -6 0Z`;
          break;
        case "bob":
          back = `M${f(cx - 6.4)} ${f(cy + 5.8)} Q${f(cx - 8)} ${f(cy - 6)} ${f(cx + 0.4)} ${f(cy - 7.2)} Q${f(cx + 6.4)} ${f(cy - 6.6)} ${f(cx + 5.6)} ${f(cy - 2)} Q${f(cx + 1.4)} ${f(cy - 4.8)} ${f(cx - 3.6)} ${f(cy - 2.4)} Q${f(cx - 4.2)} ${f(cy + 2)} ${f(cx - 3)} ${f(cy + 5.8)}Z`;
          break;
        case "pony":
          back = `M${f(cx - 5.4)} ${f(cy + 2)} Q${f(cx - 6.6)} ${f(cy - 6)} ${f(cx + 0.4)} ${f(cy - 7)} Q${f(cx + 6)} ${f(cy - 6.6)} ${f(cx + 5.4)} ${f(cy - 2)} Q${f(cx + 2)} ${f(cy - 5)} ${f(cx - 1)} ${f(cy - 4.4)} Q${f(cx - 3.8)} ${f(cy - 3.4)} ${f(cx - 4.2)} ${f(cy + 2.4)}Z`;
          bun = `M${f(cx - 5.2)} ${f(cy - 3.6)} Q${f(cx - 12)} ${f(cy - 2)} ${f(cx - 10.4)} ${f(cy + 6.4)} Q${f(cx - 8.4)} ${f(cy + 1)} ${f(cx - 4.6)} ${f(cy - 1.4)}Z`;
          break;
      }
      return { back, front, bun, line };
    };
    const mouthShape = (m, shapeLetter, E, energy, dir = 1) => {
      const [mx, my] = m, w = 2.6 + (shapeLetter === "D" ? 0.4 : 0), c = E.curve, sk = E.skew;
      const cl = [mx - w / 2, my - 0.15 - c * 0.7 + sk * 0.2], cr = [mx + w / 2, my - 0.15 - c * 0.7 - sk * 0.9];
      const sag = 0.4 + c * 0.9;
      if (shapeLetter === "A" && E.gape < 0.05) return { d: `M${pt(cl)} Q${f(mx)} ${f(my + sag + 0.2 + sk * 0.2)} ${pt(cr)}`, open: false };
      const open = shapeLetter === "A" ? E.gape : shapeLetter === "B" ? 0.32 : shapeLetter === "C" ? 0.62 : shapeLetter === "D" ? 0.95 : shapeLetter === "E" ? 0.8 : 0.5;
      const hh = (0.2 + open * 2.4) * E.mo * (0.7 + energy * 0.5) + (shapeLetter === "A" ? E.gape * 2 : 0);
      const ww = shapeLetter === "E" ? 1.8 : shapeLetter === "F" ? 1.3 : w * (0.9 + open * 0.15);
      const l = [mx - ww / 2, my - 0.2 - c * 0.5], r = [mx + ww / 2, my - 0.2 - c * 0.5 - sk * 0.5];
      return { d: `M${pt(l)} Q${f(mx)} ${f(my - 0.9 - c * 0.4)} ${pt(r)} Q${f(mx + ww * 0.34)} ${f(my + hh)} ${f(mx)} ${f(my + hh + 0.25)} Q${f(mx - ww * 0.34)} ${f(my + hh)} ${pt(l)}Z`, open: true };
    };
    let windOn = false;
    const self = { g, look, ug, heldKinds, pw };
    const getHandNode = (n) => n;
    self.draw = (S) => {
      const E = S.expr;
      const dir = S.dir;
      g.setAttribute("opacity", S.hidden ? 0 : S.alpha ?? 1);
      const sc = S.s * (look.hgt ?? 1);
      g.setAttribute("transform", `translate(${f(S.x)} ${f(S.y)}) scale(${f(dir * sc)} ${f(sc)}) translate(-40 -120)`);
      g.style.setProperty("--ps", String(1 / sc));
      if (S.hidden) return;
      const tx = Math.sin(S.trem * 0 + 0) * 0;
      let hip = [40 + S.sway * 0.4, 72], ank = [[35.2, 118.4], [46.4, 118.4]], knees = null;
      if (S.pose === "sit") {
        hip = [37 + S.sway * 0.3, 92];
        ank = [[57, 118.4], [62, 118.4]];
      } else if (S.pose === "walk" && S.walk) {
        hip = S.walk.hip;
        ank = [S.walk.feet[0].ankle, S.walk.feet[1].ankle];
        knees = [S.walk.feet[0].knee, S.walk.feet[1].knee];
      }
      const dy = hip[1] - 72, dx = hip[0] - 40;
      for (let i = 0; i < 2; i++) {
        const k = knees ? knees[i] : joint(hip, ank[i], 24.2, 24.2, 1);
        legs[i].draw([hip, k, ank[i]], [0.3, 0.8]);
        const pitch = S.pose === "walk" && S.walk ? S.walk.feet[i].pitch : 0;
        if (trainer) trainerD(shoes[i], ank[i], pitch);
        else shoe(shoes[i], ank[i], pitch);
      }
      const front = S.pose === "walk" && S.walk ? S.walk.front : 0;
      const backI = 1 - front;
      g.insertBefore(legs[backI].g, ug);
      g.insertBefore(shoes[backI], ug);
      g.insertBefore(legs[front].g, ug);
      g.insertBefore(shoes[front], ug);
      if (skirt) {
        const kneeY = S.pose === "sit" ? hip[1] + 8 : hip[1] + 18;
        setD(skirt, `M${f(hip[0] - 6.4)} ${f(hip[1] - 4)} L${f(hip[0] + 6.4)} ${f(hip[1] - 4)} L${f(hip[0] + 8.6)} ${f(kneeY)} Q${f(hip[0])} ${f(kneeY + 2)} ${f(hip[0] - 8.6)} ${f(kneeY)}Z`);
        g.insertBefore(skirt, ug);
      }
      const leanA = S.lean + (S.pose === "walk" ? 2 : 0);
      const sx = S.sway * 0.8 + dx;
      ug.setAttribute("transform", `translate(${f(sx)} ${f(dy)}) rotate(${f(leanA)} ${f(hip[0])} ${f(hip[1])})`);
      const tr = S.trem;
      const jx = Math.sin(S.x * 0 + (tr ? _clock : 0) * 41) * 0.45 * tr, jy = Math.sin(_clock * 53 + 1) * 0.3 * tr;
      const shy = 43.5 - S.shLift + S.breathe * 0.35 + jy;
      const sh = [41 + jx, shy];
      const sw2 = look.sw ?? 7.6, hemY = look.top.kind === "jumper" || look.top.kind === "polo" ? 83 : look.top.kind === "shirt" ? 82 : look.top.kind === "hoodie" ? 85 : look.top.kind === "puffer" ? 84 : look.top.kind === "zip" ? 86 : 88;
      const wL = sw2 + 0.9 + S.breathe * 0.2, wR = sw2 - 0.1 + S.breathe * 0.2, spread = look.hem ?? 0;
      const hemL = 30.8 - spread, hemR = 50.2 + spread;
      const edgeL = (y) => lerp(sh[0] - wL, hemL, (y - sh[1]) / (hemY - sh[1]));
      const edgeR = (y) => lerp(sh[0] + wR, hemR, (y - sh[1]) / (hemY - sh[1]));
      setD(body, `M${f(sh[0] - wL)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.8)} ${f(sh[0] + wR)} ${f(sh[1] + 1)} Q${f(edgeR(66) + 0.6)} ${f(66)} ${f(hemR)} ${f(hemY)} Q${f((hemL + hemR) / 2)} ${f(hemY + 1.6)} ${f(hemL)} ${f(hemY)} Q${f(edgeL(66) - 0.4)} ${f(66)} ${f(sh[0] - wL)} ${f(sh[1] + 1)}Z`);
      const nx = sh[0] + 0.5;
      setD(neck, `M${f(nx - 2.2)} ${f(sh[1] - 9)} Q${f(nx - 2.5)} ${f(sh[1] - 3)} ${f(nx - 3.1)} ${f(sh[1] + 1.6)} L${f(nx + 3.3)} ${f(sh[1] + 1.6)} Q${f(nx + 2.6)} ${f(sh[1] - 3)} ${f(nx + 2.3)} ${f(sh[1] - 9)}Z`);
      setD(collar, `M${f(nx - 3.4)} ${f(sh[1] - 0.6)} Q${f(nx)} ${f(sh[1] + 2.4)} ${f(nx + 3.6)} ${f(sh[1] - 0.7)}`);
      const kind = look.top.kind;
      let det = "", lap = "", shd = "", acc = "";
      if (kind === "jumper") {
        if (accent) {
          const y1 = 62, y2 = 68;
          acc = `M${f(edgeL(y1) - 0.2)} ${y1} L${f(edgeR(y1) + 0.2)} ${y1} L${f(edgeR(y2) + 0.2)} ${y2} L${f(edgeL(y2) - 0.2)} ${y2}Z`;
        }
        det = `M${f(sh[0] - 3.4)} ${f(sh[1] + 1.2)} Q${f(sh[0] + 0.4)} ${f(sh[1] + 4)} ${f(sh[0] + 3.6)} ${f(sh[1] + 1.2)} M${f(edgeL(hemY - 2.4) + 0.4)} ${f(hemY - 2.4)} Q${f((hemL + hemR) / 2)} ${f(hemY - 0.8)} ${f(edgeR(hemY - 2.4) - 0.4)} ${f(hemY - 2.4)}`;
      } else if (kind === "blazer" || kind === "suit" || kind === "coat") {
        shd = `M${f(sh[0] - 2.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 1.4)} ${f(sh[1] + 19)}Z`;
        lap = `M${f(sh[0] - 2.4)} ${f(sh[1] - 0.8)} L${f(sh[0] - 0.4)} ${f(sh[1] + 12)} L${f(sh[0] + 1.4)} ${f(sh[1] + 19)} M${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 5.2)} ${f(sh[1] + 11)} L${f(sh[0] + 1.6)} ${f(sh[1] + 19)}`;
        det = `M${f(sh[0] + 5.2)} 76 L${f(sh[0] + 8.6)} 76.8`;
        if (kind === "suit") det += ` M${f(sh[0] - 5.4)} ${f(sh[1] + 11)} L${f(sh[0] - 2.4)} ${f(sh[1] + 11.6)}`;
      } else if (kind === "cardigan") {
        shd = `M${f(sh[0] - 3)} ${f(sh[1] - 0.8)} L${f(sh[0] + 3.6)} ${f(sh[1] - 0.8)} L${f(sh[0] + 2.4)} ${f(hemY - 4)} L${f(sh[0] - 1.2)} ${f(hemY - 4)}Z`;
        lap = `M${f(sh[0] - 3)} ${f(sh[1] - 0.8)} L${f(sh[0] - 1.2)} ${f(hemY - 3)} M${f(sh[0] + 3.6)} ${f(sh[1] - 0.8)} L${f(sh[0] + 2.4)} ${f(hemY - 3)}`;
        det = [58, 66, 74].map((y) => `M${f(sh[0] + 3)} ${y} l0.1 0`).join(" ");
      } else if (kind === "polo") {
        shd = `M${f(sh[0] - 2.6)} ${f(sh[1] - 0.6)} L${f(sh[0] + 3.2)} ${f(sh[1] - 0.6)} L${f(sh[0] + 0.4)} ${f(sh[1] + 5)}Z`;
        det = `M${f(sh[0] + 0.4)} ${f(sh[1] + 4)} l0 4 M${f(sh[0] + 0.2)} ${f(sh[1] + 6)} l0.2 0`;
      } else if (kind === "vest") {
        acc = `M${f(edgeL(58) - 0.2)} 58 L${f(edgeR(58) + 0.2)} 58 L${f(edgeR(61.4) + 0.2)} 61.4 L${f(edgeL(61.4) - 0.2)} 61.4Z M${f(edgeL(73) - 0.2)} 73 L${f(edgeR(73) + 0.2)} 73 L${f(edgeR(76.4) + 0.2)} 76.4 L${f(edgeL(76.4) - 0.2)} 76.4Z`;
        lap = `M${f(sh[0] - 3)} ${f(sh[1] - 0.8)} L${f(sh[0] - 2)} ${f(hemY)} M${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 3)} ${f(hemY)}`;
        shd = "";
      } else if (kind === "shirt") {
        shd = `M${f(sh[0] - 2.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 1.4)} ${f(sh[1] + 5)}Z`;
        det = `M${f(sh[0] + 1)} ${f(sh[1] + 4)} L${f(sh[0] + 1)} ${f(hemY)}`;
      } else if (kind === "hoodie") {
        if (accent) {
          const y1 = 56, y2 = 61;
          acc = `M${f(edgeL(y1) - 0.2)} ${y1} L${f(edgeR(y1) + 0.2)} ${y1} L${f(edgeR(y2) + 0.2)} ${y2} L${f(edgeL(y2) - 0.2)} ${y2}Z`;
        }
        const x1 = edgeL(70) + 4.4, x2 = edgeR(70) - 4.4;
        det = `M${f(sh[0] - 0.6)} ${f(sh[1] + 1)} l-0.4 8 M${f(sh[0] + 2.8)} ${f(sh[1] + 1)} l0.4 7.4 M${f(x1)} 69 L${f(x1 + 2.4)} 79 L${f(x2 - 2.4)} 79 L${f(x2)} 69 M${f(edgeL(hemY - 2.4) + 0.4)} ${f(hemY - 2.4)} L${f(edgeR(hemY - 2.4) - 0.4)} ${f(hemY - 2.4)}`;
        shd = `M${f(sh[0] - 3.4)} ${f(sh[1] - 1)} Q${f(sh[0] + 0.6)} ${f(sh[1] + 5)} ${f(sh[0] + 4.4)} ${f(sh[1] - 1)}`;
        shd = "";
      } else if (kind === "zip") {
        const zx = sh[0] + 2.2;
        det = `M${f(zx)} ${f(sh[1] - 2)} L${f(zx + 0.2)} ${f(hemY)} M${f(zx + 0.2)} ${f(sh[1] + 3)} l1.2 2.4 M${f(edgeL(hemY - 2.6) + 0.4)} ${f(hemY - 2.6)} L${f(edgeR(hemY - 2.6) - 0.4)} ${f(hemY - 2.6)} M${f(edgeL(68) + 3)} 66 l1 9 M${f(edgeR(68) - 5)} 66 l1 9`;
        shd = `M${f(sh[0] - 3.8)} ${f(sh[1] + 0.2)} L${f(sh[0] - 3.6)} ${f(sh[1] - 4.2)} Q${f(sh[0] + 0.4)} ${f(sh[1] - 5.4)} ${f(sh[0] + 4.4)} ${f(sh[1] - 4.2)} L${f(sh[0] + 4.6)} ${f(sh[1] + 0.2)}Z`;
        lap = `M${f(zx - 0.4)} ${f(sh[1] - 4.4)} L${f(zx - 0.2)} ${f(sh[1] + 0.4)}`;
      } else if (kind === "puffer") {
        for (let y = 52; y < hemY - 2; y += 7.2) det += `M${f(edgeL(y) + 0.5)} ${f(y)} Q${f((edgeL(y) + edgeR(y)) / 2)} ${f(y + 1.8)} ${f(edgeR(y) - 0.5)} ${f(y)} `;
        det += `M${f(sh[0] + 2)} ${f(sh[1] + 3)} L${f(sh[0] + 2.3)} ${f(hemY - 1)}`;
        shd = `M${f(sh[0] - 4.6)} ${f(sh[1] + 1.4)} Q${f(sh[0] - 5.2)} ${f(sh[1] - 4.8)} ${f(sh[0] - 1.6)} ${f(sh[1] - 5.6)} L${f(sh[0] + 4.4)} ${f(sh[1] - 5.2)} Q${f(sh[0] + 6)} ${f(sh[1] - 4)} ${f(sh[0] + 5.6)} ${f(sh[1] + 1.6)}Z`;
      }
      if (accent) setD(accent, acc);
      if (hoodP) setD(hoodP, `M${f(sh[0] - 7.2)} ${f(sh[1] + 2)} Q${f(sh[0] - 8.4)} ${f(sh[1] - 6)} ${f(sh[0] + 0.4)} ${f(sh[1] - 7.4)} Q${f(sh[0] + 8.6)} ${f(sh[1] - 6)} ${f(sh[0] + 7.6)} ${f(sh[1] + 2)}Z`);
      if (pack) {
        setD(pack, `M${f(sh[0] - 15)} ${f(sh[1] + 1)} Q${f(sh[0] - 15.6)} ${f(sh[1] - 1.4)} ${f(sh[0] - 12)} ${f(sh[1] - 1.6)} L${f(sh[0] - 5)} ${f(sh[1] - 0.6)} L${f(sh[0] - 4.6)} ${f(sh[1] + 27)} Q${f(sh[0] - 9)} ${f(sh[1] + 29)} ${f(sh[0] - 14)} ${f(sh[1] + 27)}Z`);
        setD(packStrap, `M${f(sh[0] - 3)} ${f(sh[1] - 0.6)} Q${f(sh[0] + 2.4)} ${f(sh[1] + 12)} ${f(sh[0] - 1.4)} ${f(sh[1] + 24)}`);
      }
      if (tote) {
        const tx0 = sh[0] + 3.4, ty0 = sh[1] + 26;
        setD(tote, `M${f(tx0)} ${f(ty0)} L${f(tx0 + 12.6)} ${f(ty0)} L${f(tx0 + 13.4)} ${f(ty0 + 15)} L${f(tx0 - 0.8)} ${f(ty0 + 15)}Z`);
        setD(toteStrap, `M${f(tx0 + 2.6)} ${f(ty0)} Q${f(tx0 + 0.6)} ${f(sh[1] + 8)} ${f(sh[0] + 3)} ${f(sh[1] + 1.4)} M${f(tx0 + 10)} ${f(ty0)} Q${f(tx0 + 12)} ${f(sh[1] + 12)} ${f(sh[0] + 4.6)} ${f(sh[1] + 2)}`);
        setD(toteArt, `M${f(tx0 + 3.4)} ${f(ty0 + 6)} q2 -3.4 4 0 q2 3.4 4 0`);
      }
      setD(shirt, shd);
      setD(lapel, lap);
      setD(detail, det);
      if (stripesP) {
        let sd = "";
        for (let x = sh[0] - wL + 2; x < sh[0] + wR + 8; x += 3) {
          const y0 = sh[1] + 3, y1b = hemY - 1;
          const xl = edgeL(y1b) + 1, xr = edgeR(y1b) - 1;
          if (x > xl && x < xr) sd += `M${f(x)} ${f(y0)} L${f(x - 0.4)} ${f(y1b)} `;
        }
        setD(stripesP, sd);
      }
      if (tie) setD(tie, `M${f(sh[0] + 0.4)} ${f(sh[1] + 1)} l1.6 0 l0.7 3 l1.2 10.5 l-2.6 2.4 l-2.4 -2.4 l1.2 -10.5 l0.7 -3Z`);
      if (lany) setD(lany, `M${f(sh[0] - 2.2)} ${f(sh[1] - 1.8)} Q${f(sh[0] - 0.8)} ${f(sh[1] + 12)} ${f(sh[0] + 1.4)} ${f(sh[1] + 18)} M${f(sh[0] + 3.2)} ${f(sh[1] - 1.8)} Q${f(sh[0] + 3.4)} ${f(sh[1] + 12)} ${f(sh[0] + 1.4)} ${f(sh[1] + 18)}`);
      if (badge) setD(badge, `M${f(sh[0] - 1.4)} ${f(sh[1] + 17.5)} l5.6 0 l0 5.4 l-5.6 0Z`);
      if (pocketSq) setD(pocketSq, `M${f(sh[0] + 4.6)} ${f(sh[1] + 9.6)} l2.6 -1.8 l1.4 1.8 l0 1.4 l-4 0Z`);
      const hc = [42 + jx * 1.4, 31.4 + jy * 1.4 + S.nod];
      const sc2 = 1.2;
      setA(hg, "transform", `rotate(${f(S.tilt)} ${f(sh[0])} ${f(sh[1] - 1)}) translate(${f(sh[0] + 0.5)} ${f(sh[1] - 3)}) scale(${sc2}) translate(${f(-(sh[0] + 0.5))} ${f(-(sh[1] - 3))})`);
      setA(head, "cx", f(hc[0]));
      setA(head, "cy", f(hc[1]));
      setD(ear, `M${f(hc[0] - 1.2)} ${f(hc[1] - 0.4)} q-2.2 -0.4 -1.8 2.2 q0.4 1.4 1.8 1`);
      const hp = hairPaths(hc, look.hair.style);
      setD(hairB, hp.back);
      setD(hairF, hp.front);
      setD(hairLine, hp.line);
      if (hairBun) setD(hairBun, hp.bun);
      if (env.wind) {
        const hw = Math.sin(_clock * 2.1 + 0.6) * 0.35 + 0.45;
        hairB.setAttribute("transform", `translate(${f(-hw * 0.7)} ${f(hw * 0.12)})`);
        if (hairBun) hairBun.setAttribute("transform", `translate(${f(-hw * 1.1)} 0)`);
        windOn = true;
      } else if (windOn) {
        hairB.removeAttribute("transform");
        if (hairBun) hairBun.removeAttribute("transform");
        windOn = false;
      }
      setD(nose, `M${f(hc[0] + 4.8)} ${f(hc[1] - 0.6)} Q${f(hc[0] + 6.4)} ${f(hc[1] + 1.4)} ${f(hc[0] + 4.6)} ${f(hc[1] + 2)}`);
      const eyeY = hc[1] - 0.2 + (S.lookY || 0) * 0.3;
      const ex = [hc[0] + 0.9 + S.lookX * 0.5, hc[0] + 3.7 + S.lookX * 0.6];
      const open = E.lid * S.blink;
      const r = 0.82 * E.big;
      eyes.forEach((e, i) => {
        const happy = E.happy > 0.5, ring = E.ring > 0.5;
        eyeSc[i].setAttribute("opacity", ring ? 1 : 0);
        if (ring) {
          const rr = 1.5;
          setD(eyeSc[i], `M${f(ex[i] - rr)} ${f(eyeY)} a${rr} ${rr * Math.max(0.15, S.blink)} 0 1 0 ${f(2 * rr)} 0 a${rr} ${rr * Math.max(0.15, S.blink)} 0 1 0 ${f(-2 * rr)} 0Z`);
        } else setD(eyeSc[i], "");
        if (happy) {
          setD(e, "");
        } else if (ring) {
          const pr = 0.42;
          setD(e, `M${f(ex[i] + S.lookX * 0.4 - pr)} ${f(eyeY)} a${pr} ${f(pr * Math.max(0.2, S.blink))} 0 1 0 ${f(2 * pr)} 0 a${pr} ${f(pr * Math.max(0.2, S.blink))} 0 1 0 ${f(-2 * pr)} 0Z`);
        } else {
          const ry = Math.max(0.05, r * open);
          setD(e, `M${f(ex[i] - r)} ${f(eyeY)} a${f(r)} ${f(ry)} 0 1 0 ${f(2 * r)} 0 a${f(r)} ${f(ry)} 0 1 0 ${f(-2 * r)} 0Z`);
        }
      });
      let el_ = "";
      if (E.happy > 0.5) for (const x of ex) el_ += `M${f(x - 1.1)} ${f(eyeY + 0.5)} Q${f(x)} ${f(eyeY - 1.4)} ${f(x + 1.1)} ${f(eyeY + 0.5)} `;
      else if (E.lid < 0.7) for (const x of ex) el_ += `M${f(x - 1.1)} ${f(eyeY - r * E.lid * 0.9)} L${f(x + 1.1)} ${f(eyeY - r * E.lid * 0.9 - E.skew * 0.1)} `;
      if (S.blink < 0.2 && E.happy <= 0.5 && E.ring < 0.5) for (const x of ex) el_ += `M${f(x - 1)} ${f(eyeY)} L${f(x + 1)} ${f(eyeY)} `;
      setD(eyeLine, el_);
      const bh = [E.bL, E.bR];
      for (let i = 0; i < 2; i++) {
        const cxx = ex[i], by = eyeY - 2.2 - bh[i] * 1.6;
        const inner = i === 0 ? 1 : -1;
        const tilt = E.ang * 0.9;
        const a = [cxx - inner * 1.5, by + inner * tilt * -0 + (E.ang > 0 ? 0 : 0) - tilt * 0];
        const innerY = by - tilt * 0.9, outerY = by + tilt * 0.5;
        const pIn = [cxx + (i === 0 ? 1.5 : -1.5), innerY], pOut = [cxx - (i === 0 ? 1.5 : -1.5), outerY];
        const mid = [cxx, (innerY + outerY) / 2 - 0.5 - Math.max(0, bh[i]) * 0.4];
        setD(brows[i], taperPath(quad(pOut, mid, pIn, 6), 0.1, 0.9 + (look.hair.style === "grey" ? 0.3 : 0), 0.6));
      }
      if (glasses) {
        const gr = look.glasses === "square" ? 2.2 : 2.2;
        const ring = (x) => look.glasses === "square" ? `M${f(x - gr)} ${f(eyeY - gr * 0.8)} L${f(x + gr)} ${f(eyeY - gr * 0.8)} L${f(x + gr)} ${f(eyeY + gr * 0.8)} L${f(x - gr)} ${f(eyeY + gr * 0.8)}Z` : `M${f(x - gr)} ${f(eyeY)} a${gr} ${gr} 0 1 0 ${f(2 * gr)} 0 a${gr} ${gr} 0 1 0 ${f(-2 * gr)} 0Z`;
        setD(glasses, ring(ex[0]) + " " + ring(ex[1]) + ` M${f(ex[0] + gr)} ${f(eyeY - 0.3)} Q${f((ex[0] + ex[1]) / 2)} ${f(eyeY - 1)} ${f(ex[1] - gr)} ${f(eyeY - 0.3)} M${f(ex[0] - gr)} ${f(eyeY - 0.4)} L${f(hc[0] - 3.8)} ${f(eyeY - 0.8)}`);
        if (shades) setD(shades, `M${f(ex[0] - gr)} ${f(eyeY - gr * 0.7)} L${f(ex[0] + gr)} ${f(eyeY - gr * 0.7)} L${f(ex[0] + gr)} ${f(eyeY + gr * 0.7)} L${f(ex[0] - gr)} ${f(eyeY + gr * 0.7)}Z M${f(ex[1] - gr)} ${f(eyeY - gr * 0.7)} L${f(ex[1] + gr)} ${f(eyeY - gr * 0.7)} L${f(ex[1] + gr)} ${f(eyeY + gr * 0.7)} L${f(ex[1] - gr)} ${f(eyeY + gr * 0.7)}Z`);
      }
      const mx = hc[0] + 2.9, my = hc[1] + 2.9;
      const ms = mouthShape([mx, my], S.mouth, E, S.mouthOpen);
      setD(mouth, ms.d);
      setA(mouth, "fill", ms.open ? "#5a2424" : "none");
      if (stache) setD(stache, `M${f(mx - 2.4)} ${f(my - 1.1)} Q${f(mx)} ${f(my - 2.4)} ${f(mx + 2.8)} ${f(my - 1.2)} Q${f(mx)} ${f(my - 0.6)} ${f(mx - 2.4)} ${f(my - 1.1)}Z`);
      if (beard) setD(beard, `M${f(hc[0] - 4.2)} ${f(hc[1] + 1.4)} Q${f(hc[0] - 3.6)} ${f(hc[1] + 6.8)} ${f(hc[0] + 1)} ${f(hc[1] + 6.6)} Q${f(hc[0] + 4.6)} ${f(hc[1] + 6)} ${f(hc[0] + 4.6)} ${f(hc[1] + 1.6)} Q${f(hc[0] + 3)} ${f(hc[1] + 3.4)} ${f(mx)} ${f(my + 0.2)} Q${f(hc[0] - 1)} ${f(hc[1] + 3.4)} ${f(hc[0] - 4.2)} ${f(hc[1] + 1.4)}Z`);
      if (stub) {
        let d = "";
        for (let i = 0; i < 9; i++) d += `M${f(hc[0] - 2.4 + i % 5 * 1.5)} ${f(hc[1] + 3.4 + (i > 4 ? 1.6 : 0))} l0.2 0.3 `;
        setD(stub, d);
      }
      setD(blushP, E.blush > 0.4 ? `M${f(hc[0] + 0.4)} ${f(hc[1] + 2.4)} l1 0.4 M${f(hc[0] - 0.1)} ${f(hc[1] + 3.2)} l1 0.4 M${f(hc[0] + 3.4)} ${f(hc[1] + 2.4)} l1 0.4` : "");
      if (hat) {
        const k = look.hat.kind;
        setD(hat, k === "hardhat" ? `M${f(hc[0] - 6.2)} ${f(hc[1] - 3.2)} Q${f(hc[0] - 6.6)} ${f(hc[1] - 9.8)} ${f(hc[0])} ${f(hc[1] - 10.4)} Q${f(hc[0] + 6.4)} ${f(hc[1] - 9.8)} ${f(hc[0] + 6)} ${f(hc[1] - 3.4)} L${f(hc[0] + 8.2)} ${f(hc[1] - 3)} L${f(hc[0] + 8)} ${f(hc[1] - 2)} L${f(hc[0] - 6.8)} ${f(hc[1] - 2.2)}Z` : k === "beanie" ? `M${f(hc[0] - 5.8)} ${f(hc[1] - 2.4)} Q${f(hc[0] - 6.8)} ${f(hc[1] - 9.8)} ${f(hc[0] + 0.2)} ${f(hc[1] - 10.2)} Q${f(hc[0] + 6.8)} ${f(hc[1] - 9.8)} ${f(hc[0] + 5.8)} ${f(hc[1] - 2.4)} Q${f(hc[0])} ${f(hc[1] - 1.6)} ${f(hc[0] - 5.8)} ${f(hc[1] - 2.4)}Z M${f(hc[0] - 1.6)} ${f(hc[1] - 10.4)} a1.8 1.8 0 1 1 3.6 0 a1.8 1.8 0 1 1 -3.6 0Z` : `M${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)} Q${f(hc[0] - 6.4)} ${f(hc[1] - 9.4)} ${f(hc[0])} ${f(hc[1] - 10.2)} Q${f(hc[0] + 6)} ${f(hc[1] - 9.8)} ${f(hc[0] + 5.8)} ${f(hc[1] - 4.2)} L${f(hc[0] + 9.4)} ${f(hc[1] - 3.4)} L${f(hc[0] + 9.2)} ${f(hc[1] - 2)} Q${f(hc[0] + 2)} ${f(hc[1] - 3)} ${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)}Z`);
        setD(hatLine, k === "hardhat" ? `M${f(hc[0])} ${f(hc[1] - 10.4)} L${f(hc[0])} ${f(hc[1] - 3)}` : k === "beanie" ? `M${f(hc[0] - 6)} ${f(hc[1] - 4.4)} Q${f(hc[0])} ${f(hc[1] - 3.2)} ${f(hc[0] + 6)} ${f(hc[1] - 4.4)} M${f(hc[0] - 3)} ${f(hc[1] - 9.6)} l0.5 5.6 M${f(hc[0] + 1)} ${f(hc[1] - 9.8)} l0 5.6 M${f(hc[0] + 4)} ${f(hc[1] - 8.6)} l-0.5 4.6` : "");
      }
      if (headset) setD(headset, `M${f(hc[0] - 3.6)} ${f(hc[1] - 1)} Q${f(hc[0] - 4)} ${f(hc[1] - 7)} ${f(hc[0] + 2)} ${f(hc[1] - 6.6)} M${f(hc[0] - 4.2)} ${f(hc[1] + 0.6)} l0 2 M${f(hc[0] - 4.2)} ${f(hc[1] + 2.6)} Q${f(hc[0] - 1)} ${f(hc[1] + 5)} ${f(mx - 0.6)} ${f(my + 0.4)}`);
      fxSweat.forEach((d, i) => {
        const k = clamp(E.sweat, 0, 1), ph = S.heldRot * 0 + (_clock * 1.3 + i * 0.5) % 1;
        const x0 = hc[0] - 5.4 + i * 1.7 - ph * 0.6, y0 = hc[1] - 6 + ph * 12 + i * 3;
        d.setAttribute("transform", `translate(0 0)`);
        setD(d, `M${f(x0)} ${f(y0 - 2.4)} Q${f(x0 + 1.5)} ${f(y0)} ${f(x0)} ${f(y0 + 1)} Q${f(x0 - 1.5)} ${f(y0)} ${f(x0)} ${f(y0 - 2.4)}Z`);
        setA(d, "opacity", f(k * Math.min(1, ph * 6) * (1 - clamp((ph - 0.7) / 0.3, 0, 1))));
      });
      setD(fxVein, E.vein > 0.5 ? `M${f(hc[0] + 3)} ${f(hc[1] - 7.4)} q1 1 0 2 M${f(hc[0] + 4.4)} ${f(hc[1] - 6.8)} q-1 0.4 -2.4 0 M${f(hc[0] + 3.2)} ${f(hc[1] - 8.8)} q1.2 0.2 1.6 1.2` : "");
      setD(fxPuff, E.puff > 0.5 ? `M${f(hc[0] + 7)} ${f(hc[1] + 3)} q2 -2 4 0 q2 -2 3.4 0.8 q1.4 2.4 -1 2.6 q-2 0.8 -3.4 -0.4 q-2 1 -3 -1.4` : "");
      const shF = [sh[0] - 1.6, sh[1] + 2.4], shN = [sh[0] + 2, sh[1] + 2.6];
      const nt = S.near, ft2 = S.far;
      const bendN = S.nearBend ?? -1;
      const elbow = (sp, h, bend) => {
        const a = joint(sp, h, A1, A2, 1), b = joint(sp, h, A1, A2, -1);
        if (h[1] > sp[1] + 18) return bend < 0 ? a[0] < b[0] ? a : b : a[0] > b[0] ? a : b;
        return a[1] > b[1] ? a : b;
      };
      const elbN = elbow(shN, nt, bendN), elbF = elbow(shF, ft2, -1);
      farArm.draw([shF, elbF, ft2], [0.2, 0.5]);
      nearArm.draw([shN, elbN, nt], [0.2, 0.4]);
      const angN = Math.atan2(nt[1] - elbN[1], nt[0] - elbN[0]) * 180 / Math.PI, angF = Math.atan2(ft2[1] - elbF[1], ft2[0] - elbF[0]) * 180 / Math.PI;
      const hN = [nt[0] + Math.cos(angN * Math.PI / 180) * 1.2, nt[1] + Math.sin(angN * Math.PI / 180) * 1.2];
      const hF = [ft2[0] + Math.cos(angF * Math.PI / 180) * 1.2, ft2[1] + Math.sin(angF * Math.PI / 180) * 1.2];
      const lag = (v) => v ? clamp(-v[1] * 0.16 + v[0] * 0.05, -16, 16) : 0;
      farHand.draw(S.farHand, hF, angF + lag(S.farVel));
      nearHand.draw(S.held && S.held !== "none" && (S.nearHand === "rest" || S.nearHand === "open") ? "hold" : S.nearHand, hN, angN + lag(S.nearVel));
      for (const k in heldKinds) heldKinds[k].setAttribute("opacity", 0);
      if (S.held && S.held !== "none") {
        const h = getHeld(S.held);
        h.setAttribute("opacity", 1);
        setA(heldG, "transform", `translate(${f(hN[0] + 1.6)} ${f(hN[1] - 4.2)}) rotate(${f(S.heldRot)})`);
      }
      if (nt[1] < 44) {
        ug.insertBefore(nearArm.g, hg);
        ug.insertBefore(nearHand.g, hg);
      } else {
        ug.appendChild(nearArm.g);
        ug.appendChild(nearHand.g);
      }
      ug.appendChild(heldG);
    };
    self.shadow = shadow;
    return self;
  }
  var _clock = 0;
  var setFigureClock = (t) => {
    _clock = t;
  };

  // src/cast.ts
  var HOSTS = {
    // ALIF: calm, dark short hair, glasses, dark puffer (palette a) or dark blazer (palette b), plain trainers. Pronounced "Aleef", always spelled ALIF.
    alif: {
      id: "alif",
      name: "ALIF",
      hgt: 1.03,
      sw: 8.1,
      hem: 1.6,
      top: { kind: "puffer", color: "#2b3140" },
      trousers: "#394560",
      shoes: "#f2efe6",
      shoeStyle: "trainer",
      hair: { style: "short", color: "#1e1a1a" },
      glasses: "round",
      variants: { b: { sw: 7.3, hem: 0, top: { kind: "blazer", color: "#2d303b", shirt: "#f4f1ea" }, trousers: "#4a4d57" } }
    },
    // SAM: curly dark hair, light hoodie with an orange stripe, a tote bag, jeans, white trainers.
    sam: {
      id: "sam",
      name: "SAM",
      hgt: 0.96,
      sw: 8.4,
      hem: 1.8,
      top: { kind: "hoodie", color: "#efe8d6", accent: "#e6853a" },
      trousers: "#3c5a8a",
      shoes: "#fbfaf5",
      shoeStyle: "trainer",
      hair: { style: "curly", color: "#2a1f1c" },
      bag: { kind: "tote", color: "#d9c9a0" },
      variants: { b: { top: { kind: "hoodie", color: "#a9c1a8", accent: "#e6853a" }, trousers: "#2f3a52", bag: { kind: "tote", color: "#f0d9a8" } } }
    }
  };
  var EXTRAS = {
    // SID: the fake benefits agent: sharp pinstripe suit, shades, slick hair, clipboard.
    slick_sid: { id: "slick_sid", name: "SLICK SID", sw: 7, top: { kind: "suit", color: "#4a3b66", shirt: "#f4f1ea" }, trousers: "#3a2f52", shoes: "#5a2424", hair: { style: "slick", color: "#1a1a1a" }, glasses: "shades", facial: "stache", tie: "#c4574f", pocketSquare: "#e6853a", stripes: true, held: "clipboard" },
    // FAKE OFFICER: hi-vis vest, cap, clipboard, a scowl of authority.
    fake_officer: { id: "fake_officer", name: "FAKE OFFICER", sw: 8.5, hem: 1.8, top: { kind: "vest", color: "#e8d23a", accent: "#e8e8dc", shirt: "#f4f1ea" }, trousers: "#33363f", shoes: "#2d303b", shoeStyle: "trainer", hair: { style: "short", color: "#3a2a22" }, hat: { kind: "cap", color: "#1c3d6b" }, facial: "stubble", held: "clipboard" },
    // COUNCIL OFFICER: the real one: council lanyard, ID card, calm.
    council_officer: { id: "council_officer", name: "COUNCIL", sw: 6.9, top: { kind: "blazer", color: "#4c7399", shirt: "#f4f1ea" }, lower: "skirt", trousers: "#3d5875", shoes: "#2d303b", hair: { style: "bob", color: "#3a2a22" }, lanyard: "#1f7a8c", held: "idcard", baseExpr: "neutral" },
    // DEBT COLLECTOR: polite smile, folder, lanyard.
    debt_collector: { id: "debt_collector", name: "COLLECTOR", hgt: 1.02, sw: 7.6, top: { kind: "blazer", color: "#55627a", shirt: "#f4f1ea" }, trousers: "#3a4050", shoes: "#3a2a22", hair: { style: "short", color: "#5a4a3a" }, tie: "#8a5a3c", lanyard: "#e0a43e", held: "folder", baseExpr: "polite" },
    // UNI ADMIN: cardigan, bun, glasses, lanyard, rubber stamp.
    uni_admin: { id: "uni_admin", name: "ADMIN", sw: 7.4, hem: 1, top: { kind: "cardigan", color: "#8a7aa8", shirt: "#f4f1ea" }, trousers: "#4a4d57", hair: { style: "bun", color: "#6b6b70" }, glasses: "round", lanyard: "#4c7399", held: "stamp" },
    // DAN: the working housemate, zip-up and jeans, a mug.
    dan: { id: "dan", name: "DAN", sw: 8, hem: 1.4, top: { kind: "zip", color: "#6f9a8e" }, trousers: "#33425e", shoes: "#e8e4da", shoeStyle: "trainer", hair: { style: "short", color: "#6b4a2c" }, facial: "stubble", held: "mug" },
    landlord: { id: "landlord", name: "LANDLORD", sw: 8.8, hem: 2.2, top: { kind: "polo", color: "#8a9a62" }, trousers: "#6b5a44", hair: { style: "grey", color: "#b9b6ae" }, facial: "beard", held: "keys" },
    warehouse_supervisor: { id: "warehouse_supervisor", name: "SUPERVISOR", sw: 8.4, hem: 1.6, top: { kind: "vest", color: "#e0a43e", accent: "#e8e8dc", shirt: "#f4f1ea" }, trousers: "#33363f", shoes: "#4a3a2a", hair: { style: "short", color: "#3a2a22" }, hat: { kind: "hardhat", color: "#f2d24a" }, facial: "stubble", held: "clipboard" },
    recruiter: { id: "recruiter", name: "RECRUITER", sw: 6.9, top: { kind: "shirt", color: "#5f9ea0", shirt: "#f4f1ea" }, trousers: "#33363f", hair: { style: "pony", color: "#7a4a2a" }, lanyard: "#e6853a", headset: true, held: "tablet" },
    // plain background folk
    student_a: { id: "student_a", name: "", sw: 8.2, hem: 1.6, top: { kind: "hoodie", color: "#c4574f" }, trousers: "#3c5a8a", shoes: "#f2efe6", shoeStyle: "trainer", hair: { style: "short", color: "#3a2a22" }, bag: { kind: "backpack", color: "#33425e" } },
    student_b: { id: "student_b", name: "", sw: 8, hem: 1.5, top: { kind: "puffer", color: "#4c7399" }, trousers: "#2f3a52", shoes: "#e8e4da", shoeStyle: "trainer", hair: { style: "bun", color: "#2a1f1c" }, hat: { kind: "beanie", color: "#e6853a" }, held: "cup" },
    student_c: { id: "student_c", name: "", sw: 7.6, top: { kind: "zip", color: "#5b5b60" }, trousers: "#40434c", shoes: "#f2efe6", shoeStyle: "trainer", hair: { style: "curly", color: "#1e1a1a" }, bag: { kind: "tote", color: "#cfe0c8" }, held: "phone" },
    shopper: { id: "shopper", name: "", top: { kind: "coat", color: "#e0a43e" }, trousers: "#40434c", hair: { style: "bob", color: "#2a1f1c" } }
  };
  var COATS = ["#c4574f", "#4c7399", "#8a9a62", "#e0a43e", "#7a6aa8", "#5b5b60", "#6f9a8e", "#d27a3a", "#9a5b7a", "#2f3a52"];
  var JEANS = ["#3c5a8a", "#2f3a52", "#33425e", "#40434c", "#5a4a3a"];
  var HAIRS = [["short", "#3a2a22"], ["curly", "#1e1a1a"], ["bun", "#2a1f1c"], ["bob", "#6b4a2c"], ["pony", "#2a1f1c"], ["grey", "#a8a6a0"], ["short", "#6b4a2c"], ["bald", "#1e1a1a"]];
  var KINDS = ["hoodie", "hoodie", "zip", "puffer", "puffer", "jumper", "coat"];
  function randomExtra(seed) {
    const R2 = seeded(seed + 101);
    const pick = (a) => a[Math.floor(R2(0, a.length - 1e-3))];
    const h = pick(HAIRS);
    const kind = pick(KINDS);
    const look = { id: "bg" + seed, name: "", hgt: R2(0.92, 1.05), sw: R2(7, 8.4), hem: kind === "puffer" || kind === "hoodie" ? 1.6 : 0, top: { kind, color: pick(COATS) }, trousers: pick(JEANS), shoes: pick(["#f2efe6", "#e8e4da", "#2d303b"]), shoeStyle: "trainer", hair: { style: h[0], color: h[1] }, glasses: R2() < 0.2 ? "round" : null };
    if (R2() < 0.22 && h[0] !== "bald") look.hat = { kind: "beanie", color: pick(COATS) };
    const r = R2();
    if (r < 0.28) look.bag = { kind: "backpack", color: pick(JEANS) };
    else if (r < 0.5) look.bag = { kind: "tote", color: "#d9c9a0" };
    if (R2() < 0.3) look.held = pick(["phone", "cup", "folder"]);
    if (kind === "jumper") look.top.accent = void 0;
    return look;
  }
  function resolveLook(key, override = {}) {
    const base = HOSTS[key] || EXTRAS[key];
    if (!base) throw new Error("unknown cast key: " + key + " (hosts: " + Object.keys(HOSTS) + "; extras: " + Object.keys(EXTRAS) + ")");
    const v = override.variant && base.variants ? base.variants[override.variant] || {} : {};
    const { variant, ...rest } = override;
    const merged = { ...base, ...v, ...rest };
    merged.top = { ...base.top, ...v.top || {}, ...rest.top || {} };
    merged.hair = { ...base.hair, ...v.hair || {}, ...rest.hair || {} };
    return merged;
  }
  var TAGS = { alif: "#4c7399", sam: "#e6853a", narrator: "#8a8f98", slick_sid: "#7a3b66", landlord: "#8a9a62", council_officer: "#1f7a8c", uni_admin: "#8a7aa8", warehouse_supervisor: "#e0a43e", recruiter: "#5f9ea0", fake_officer: "#b89a12", debt_collector: "#5f6b86", dan: "#6f9a8e" };

  // src/acting.ts
  var EMO_FACE = {
    calm: "neutral",
    story: "neutral",
    hush: "neutral",
    cheer: "happy",
    excited: "happy",
    happy: "happy",
    surprised: "shocked",
    shocked: "shocked",
    worried: "worried",
    panic: "worried",
    sad: "sad",
    angry: "angry",
    sly: "sly",
    relieved: "relieved",
    thinking: "thinking",
    neutral: "neutral"
  };
  var REACT = { worried: "worried", panic: "shocked", angry: "worried", surprised: "shocked", shocked: "shocked", excited: "happy", cheer: "happy", sad: "sad", sly: "thinking", happy: "happy", calm: "neutral", story: "neutral", relieved: "happy" };
  var STRONG = /* @__PURE__ */ new Set(["worried", "panic", "angry", "surprised", "shocked", "excited", "cheer", "happy", "sly", "relieved", "sad"]);
  var POSES = {
    down: { near: [46.5, 77], far: [37.5, 76], nh: "rest", fh: "rest" },
    clasp: { near: [47, 67], far: [43, 68], nh: "rest", fh: "rest" },
    hold: { near: [56, 57], far: [38, 72], nh: "rest", fh: "rest" },
    crossed: { near: [47, 58], far: [36, 60], nh: "rest", fh: "rest" },
    hip: { near: [52, 69], far: [38, 74], nh: "rest", fh: "rest" },
    open: { near: [61, 58], far: [39, 71], nh: "open", fh: "rest", tilt: -2 },
    open2: { near: [62, 60], far: [24, 61], nh: "open", fh: "open", tilt: -3 },
    point: { near: [67, 46], far: [38, 72], nh: "point", fh: "rest", tilt: -3, nod: 0.5 },
    count: { near: [58, 52], far: [40, 64], nh: "point", fh: "open" },
    up: { near: [57, 29], far: [26, 31], nh: "open", fh: "open", tilt: 4, lift: 1.2 },
    head: { near: [48, 30], far: [34, 32], nh: "open", fh: "open", tilt: 6, nod: 0.8 },
    chin: { near: [50, 38.5], far: [40, 62], nh: "rest", fh: "rest", tilt: 5 },
    shrug: { near: [58, 62], far: [26, 62], nh: "open", fh: "open", tilt: 8, lift: 2.6, nod: 0.4 },
    wave: { near: [59, 33], far: [38, 74], nh: "palm", fh: "rest" },
    fist: { near: [59, 54], far: [38, 70], nh: "fist", fh: "rest", tilt: -4, lean: 2 },
    stop: { near: [68, 40], far: [38, 72], nh: "palm", fh: "rest", tilt: -2, nod: 0.3 },
    present: { near: [64, 61], far: [18, 61], nh: "open", fh: "open", lift: 0.6 },
    facepalm: { near: [47, 30], far: [38, 74], nh: "open", fh: "rest", tilt: 8, nod: 1.4 },
    tremble_hold: { near: [57, 31], far: [33, 34], nh: "fist", fh: "fist", tilt: -4 }
  };
  var REST = { alif: "clasp", sam: "down" };
  var GESTURES = {
    explain: [[-0.34, "clasp"], [-0.04, "open"], [0.5, "open"], [0.95, "rest"]],
    point: [[-0.36, "clasp"], [-0.04, "point"], [0.55, "point"], [1, "rest"]],
    count: [[-0.3, "hold"], [-0.02, "count"], [0.6, "count"], [1, "rest"]],
    big: [[-0.36, "open"], [-0.04, "open2"], [0.55, "open2"], [1, "rest"]],
    panic: [[-0.3, "hold"], [-0.04, "up"], [0.9, "up"], [1.3, "rest"]],
    headhold: [[-0.3, "hold"], [-0.04, "head"], [1.1, "head"], [1.5, "rest"]],
    fist: [[-0.32, "hold"], [-0.04, "fist"], [0.6, "fist"], [1, "rest"]],
    stop: [[-0.3, "hold"], [-0.04, "stop"], [1, "stop"], [1.4, "rest"]],
    think: [[-0.4, "down"], [0, "chin"], [1, "chin"], [1.4, "rest"]],
    shrug: [[-0.34, "hold"], [-0.05, "shrug"], [0.7, "shrug"], [1.1, "rest"]],
    present: [[-0.35, "clasp"], [-0.04, "present"], [0.7, "present"], [1.1, "rest"]],
    facepalm: [[-0.3, "hold"], [-0.04, "facepalm"], [1.2, "facepalm"], [1.6, "rest"]],
    wave: [[-0.3, "hold"], [-0.04, "wave"], [0.4, "wave"], [0.8, "rest"]],
    hold: [[-0.3, "down"], [0, "hold"], [10, "hold"]]
  };
  var PERSONA = {
    alif: { calm: ["explain", "point", "count"], strong: { sly: ["shrug"], worried: ["explain"], angry: ["fist"], happy: ["present"], relieved: ["present"], excited: ["present"], sad: ["think"] }, gapMin: 1.5 },
    sam: { calm: ["explain", "big"], strong: { worried: ["panic", "headhold"], panic: ["panic", "headhold"], angry: ["fist"], happy: ["big", "present"], excited: ["big", "present"], cheer: ["big"], sly: ["shrug"], surprised: ["panic"], sad: ["headhold"], relieved: ["present"] }, gapMin: 1.1 },
    default: { calm: ["explain", "point"], strong: { sly: ["shrug"], worried: ["panic"], angry: ["fist"], happy: ["big"], excited: ["big"] }, gapMin: 1.4 }
  };
  var Actor = class {
    constructor(o) {
      __publicField(this, "key");
      __publicField(this, "fig");
      __publicField(this, "x");
      __publicField(this, "y");
      __publicField(this, "dir");
      __publicField(this, "s");
      __publicField(this, "pose");
      __publicField(this, "segs", []);
      __publicField(this, "pulses", []);
      __publicField(this, "nods", []);
      __publicField(this, "pkeys", []);
      __publicField(this, "blinks", []);
      __publicField(this, "glances", []);
      __publicField(this, "speakLines", []);
      __publicField(this, "rest");
      __publicField(this, "held", "");
      __publicField(this, "heldAt", []);
      __publicField(this, "alwaysUntil", 1e9);
      __publicField(this, "trembleSpans", []);
      __publicField(this, "sp", { nx: new Spring(70, 9), ny: new Spring(70, 9), fx: new Spring(70, 9), fy: new Spring(70, 9), tilt: new Spring(80, 10), lift: new Spring(90, 10), sway: new Spring(14, 5), nod: new Spring(120, 11) });
      __publicField(this, "simN", 0);
      __publicField(this, "alwaysHeld", "");
      __publicField(this, "baseExpr", "");
      Object.assign(this, o);
      this.rest = o.rest || REST[o.key] || "down";
    }
    // ---- pure functions of (quantised) time
    exprAt(t) {
      let cur = EXPRESSIONS[this.baseExpr || "neutral"] || EXPRESSIONS.neutral;
      for (const sg of this.segs) {
        const w = smooth(sg.t0, sg.t0 + sg.ri, t) * (1 - smooth(sg.t1, sg.t1 + sg.ro, t)) * (sg.k ?? 1);
        if (w > 1e-3) cur = blendExpr(cur, EXPRESSIONS[sg.name] || EXPRESSIONS.neutral, w);
      }
      let p = 0;
      for (const pt3 of this.pulses) {
        const u = t - pt3;
        if (u >= 0 && u < 0.5) p = Math.max(p, Math.sin(Math.PI * Math.min(1, u / 0.5)) ** 0.8);
      }
      if (p > 0) cur = { ...cur, bL: cur.bL + 0.45 * p, bR: cur.bR + 0.45 * p };
      return cur;
    }
    blinkAt(t) {
      for (const b of this.blinks) {
        const u = t - b;
        if (u >= 0 && u < 0.26) return [1, 0.45, 0.05, 0.05, 0.45, 1][Math.min(5, Math.floor(u * 24 / 1))] ?? 1;
      }
      return 1;
    }
    poseAt(t) {
      const K = this.pkeys;
      const rest = POSES[this.rest] || POSES.down;
      const P = (n) => n === "rest" ? rest : POSES[n] || rest;
      let a = rest, b = rest, u = 0, ta = -1e9, tb = 1e9;
      for (let i = 0; i < K.length; i++) {
        if (K[i].t <= t) {
          a = P(K[i].pose);
          ta = K[i].t;
          if (K[i + 1]) {
            b = P(K[i + 1].pose);
            tb = K[i + 1].t;
          } else {
            b = a;
            tb = 1e9;
          }
        }
      }
      if (ta < -1e8 && K.length) {
        a = rest;
        b = P(K[0].pose);
        ta = K[0].t - 0.4;
        tb = K[0].t;
      }
      u = tb >= 1e9 ? 0 : smooth(ta, tb, t);
      const m = (p, q) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
      return { near: m(a.near, b.near), far: m(a.far, b.far), nh: u > 0.5 ? b.nh : a.nh, fh: u > 0.5 ? b.fh : a.fh, tilt: lerp(a.tilt || 0, b.tilt || 0, u), nod: lerp(a.nod || 0, b.nod || 0, u), lift: lerp(a.lift || 0, b.lift || 0, u), lean: lerp(a.lean || 0, b.lean || 0, u) };
    }
    mouthAt(t) {
      for (const L2 of this.speakLines) {
        if (t < L2.start - 0.05 || t > L2.end + 0.25) continue;
        let cur = "A", en = 0.55;
        for (const c of L2.cues) {
          if (c.t <= t) {
            cur = c.shape;
            en = c.s ? 1 : 0.6;
          } else break;
        }
        if (t > L2.end + 0.05) cur = "A";
        return { shape: cur, energy: en };
      }
      return { shape: "A", energy: 0 };
    }
    lookAt(t) {
      for (const [a, b, lx, ly] of this.glances) if (t >= a && t < b) {
        const k = Math.min(smooth(a, a + 0.12, t), 1 - smooth(b - 0.12, b, t));
        return [lerp(0.5, lx, k), ly * k];
      }
      return [0.5, 0];
    }
    nodAt(t) {
      let n = 0;
      for (const nt of this.nods) {
        const u = t - nt;
        if (u >= 0 && u < 0.45) n = Math.max(n, Math.sin(Math.PI * u / 0.45) * 1.2);
      }
      return n;
    }
    swayTarget(t) {
      return Math.sin(t * 0.37 + hash(this.key) % 7) * 0.9;
    }
    tremAt(t) {
      for (const [a, b] of this.trembleSpans) if (t >= a - 0.2 && t <= b + 0.2) return smooth(a - 0.2, a + 0.2, t) * (1 - smooth(b, b + 0.2, t));
      return 0;
    }
    heldAt_(t) {
      let h = t < this.alwaysUntil ? this.alwaysHeld : "";
      for (const [a, n, u] of this.heldAt) if (t >= a) h = u !== void 0 && t >= u ? "" : n;
      return h;
    }
    // props from acts auto-drop at [2]=until
    /** advance the follow-through springs by fixed 1/48 s steps up to time t (deterministic) */
    simTo(t) {
      const target = Math.round(t * 48);
      if (target < this.simN) this.simReset();
      while (this.simN < target) {
        const ts = onTwos(this.simN / 48);
        const p = this.poseAt(ts);
        const dt = 1 / 48;
        this.sp.nx.step(p.near[0], dt);
        this.sp.ny.step(p.near[1], dt);
        this.sp.fx.step(p.far[0], dt);
        this.sp.fy.step(p.far[1], dt);
        this.sp.tilt.step(p.tilt + this.exprTilt(ts), dt);
        this.sp.lift.step(p.lift, dt);
        this.sp.sway.step(this.swayTarget(ts), dt);
        this.sp.nod.step(p.nod + this.nodAt(ts), dt);
        this.simN++;
      }
    }
    exprTilt(t) {
      const e = this.exprAt(t);
      return (e.skew > 0.5 ? 5 : 0) + (e.ang > 0.5 ? -3 : 0) + (e.ang < -0.5 ? -2 : 0) + e.happy * 2;
    }
    simReset() {
      const p = this.poseAt(0);
      this.sp.nx.reset(p.near[0]);
      this.sp.ny.reset(p.near[1]);
      this.sp.fx.reset(p.far[0]);
      this.sp.fy.reset(p.far[1]);
      this.sp.tilt.reset(0);
      this.sp.lift.reset(0);
      this.sp.sway.reset(0);
      this.sp.nod.reset(0);
      this.simN = 0;
    }
    state(t, tq, base) {
      const p = this.poseAt(tq);
      const m = this.mouthAt(t);
      const e = this.exprAt(tq);
      const [lx, ly] = this.lookAt(tq);
      const trem = this.tremAt(tq);
      const ph = hash(this.key) % 5;
      const breathe = Math.sin(tq * 2 * Math.PI * 0.27 + ph) * 1.6;
      const bob = Math.sin(tq * 2 * Math.PI * 0.62 + ph * 1.7) * 0.28 + Math.sin(tq * 2 * Math.PI * 0.23 + ph) * 0.2;
      const tw2 = Math.sin(tq * 41) * 0.7 * trem;
      return {
        ...base,
        expr: e,
        tilt: this.sp.tilt.x,
        nod: this.sp.nod.x * 0.5 + bob,
        lookX: lx,
        lookY: ly,
        sway: this.sp.sway.x,
        lean: p.lean,
        shLift: this.sp.lift.x,
        breathe,
        trem,
        near: [this.sp.nx.x + tw2, this.sp.ny.x],
        far: [this.sp.fx.x, this.sp.fy.x],
        nearHand: p.nh,
        farHand: p.fh,
        nearVel: [this.sp.nx.v, this.sp.ny.v],
        farVel: [this.sp.fx.v, this.sp.fy.v],
        mouth: m.shape,
        mouthOpen: m.energy,
        blink: this.blinkAt(tq),
        pose: this.pose,
        held: this.heldAt_(tq),
        heldRot: this.heldAt_(tq) === "letter" ? 8 + Math.sin(tq * 34) * 6 * trem : 0
      };
    }
  };
  function directCast(actors2, lines2, acts2, dur, keepCast2 = {}) {
    const keys = Object.keys(actors2);
    const R2 = seeded(77);
    for (const k of keys) {
      actors2[k].speakLines = lines2.filter((l) => l.speaker === k);
    }
    for (const k of keys) {
      const A = actors2[k], r = seeded(hash(k) + 5);
      let t = r(0.6, 2.2);
      while (t < dur) {
        A.blinks.push(+t.toFixed(3));
        t += r(2.3, 4.8);
      }
      for (const l of lines2) {
        A.blinks.push(l.end + 0.18);
        if (r() < 0.5) A.blinks.push(l.start - 0.05);
      }
      A.blinks.sort((a, b) => a - b);
    }
    const speakerKeys = (l) => l.speaker && actors2[l.speaker] ? [l.speaker] : [];
    for (const l of lines2) {
      const face = EMO_FACE[l.emotion] || "neutral";
      const sk = speakerKeys(l)[0];
      if (sk) {
        const A = actors2[sk];
        A.segs.push({ t0: l.start - 0.2, t1: l.end + 0.3, name: face, ri: 0.22, ro: 0.6, k: face === "neutral" ? 1 : 1 });
        if (l.emotion === "panic" || l.emotion === "worried" || l.emotion === "surprised") A.trembleSpans.push([l.start + 0.3, l.end]);
        const stress = l.cues.filter((c) => c.s).map((c) => c.t);
        const pts = stress.length ? stress : l.words.filter((w, i) => i === 0 || w.t0 - l.words[i - 1].t1 > 0.18).map((w) => w.t0);
        for (const tt of pts) {
          A.pulses.push(tt);
          if (R2() < 0.6) A.nods.push(tt + 0.02);
        }
        const pers = PERSONA[sk] || PERSONA.default;
        const strong = STRONG.has(l.emotion);
        let last = -9;
        const cand = pts.concat(l.words.filter((w) => /[0-9]|£|pounds|nine|hundred|exempt|never|always|only|free|must|stop/i.test(w.w)).map((w) => w.t0)).sort((a, b) => a - b);
        let n = 0;
        for (const tt of cand) {
          if (tt - last < pers.gapMin || tt > l.end - 0.35) continue;
          const pool = strong ? pers.strong[l.emotion] || pers.calm : pers.calm;
          const g = pool[Math.floor(R2(0, pool.length - 1e-3))];
          addGesture(A, g, tt);
          last = tt;
          n++;
        }
        if (l.emotion === "sly" && !A.pkeys.some((p) => p.pose === "shrug" && Math.abs(p.t - (l.end - 0.5)) < 0.8)) addGesture(A, "shrug", Math.max(l.start + 0.6, l.end - 0.55));
        if (l.pause >= 0.4 || true) {
          const g0 = l.end + 0.15;
          A.glances.push([g0, g0 + 0.7 + R2(0, 0.4), -0.3, 0.6]);
        }
      }
      const react = REACT[l.emotion] || "neutral";
      for (const k of keys) {
        if (k === sk) continue;
        if (react !== "neutral") {
          const dly = 0.55 + hash(k + l.i) % 20 / 100;
          const A = actors2[k];
          A.segs.push({ t0: l.start + dly, t1: l.end + 0.1, name: react, ri: 0.25, ro: 0.6, k: react === "worried" && l.emotion === "worried" ? 0.7 : 0.85 });
          A.nods.push(l.end - 0.1);
        } else if (sk) {
          actors2[k].nods.push(l.start + 1.1, l.end - 0.2);
        }
      }
    }
    for (const a of acts2) {
      const A = actors2[a.who];
      if (!A) continue;
      if (a.expr) A.segs.push({ t0: a.t - 0.1, t1: a.t + (a.dur ?? 1.6), name: a.expr, ri: 0.2, ro: 0.5 });
      if (a.gesture) addGesture(A, a.gesture, a.t);
      if (a.held !== void 0) {
        const nm = a.held === "none" ? "" : a.held;
        const ln = lines2.find((l) => l.end > a.t + 0.8);
        A.heldAt.push([a.t, nm, nm && !a.keep && ln ? ln.end + 0.3 : void 0]);
      }
      if (a.expr === "worried" || a.expr === "shocked") A.trembleSpans.push([a.t, a.t + (a.dur ?? 1.6)]);
    }
    for (const k of keys) if (actors2[k].alwaysHeld && !keepCast2[k] && lines2.length > 1) actors2[k].alwaysUntil = lines2[1].start;
    for (const k of keys) {
      actors2[k].pkeys.sort((a, b) => a.t - b.t);
      actors2[k].segs.sort((a, b) => a.t0 - b.t0);
      actors2[k].heldAt.sort((a, b) => a[0] - b[0]);
      actors2[k].simReset();
    }
  }
  function addGesture(A, name, at) {
    const g = GESTURES[name] || GESTURES.explain;
    const keys = g.map(([dt, pose]) => ({ t: at + dt, pose }));
    const t0 = keys[0].t - 0.1, t1 = keys[keys.length - 1].t + 0.1;
    if (A.pkeys.some((p) => p.t > t0 && p.t < t1)) return;
    A.pkeys.push(...keys);
  }
  function planCamera(lines2, cast2, dur, acts2, establish = true, fast = false) {
    const keys = planCamera0(lines2, cast2, dur, acts2, establish);
    return fast ? fastSplit(keys, lines2, cast2, dur) : keys;
  }
  function fastSplit(keys, lines2, cast2, dur, maxLen = 3.4) {
    const out = [];
    const cycle = ["single", "medium", "close", "ots"];
    let ci = 0;
    const speakerAt = (t) => {
      const l = lines2.find((x) => t >= x.start - 0.1 && t <= x.end + 0.3);
      return l && l.speaker && cast2.includes(l.speaker) ? l.speaker : null;
    };
    const starts = lines2.flatMap((l) => l.words.filter((w, j) => j > 0 && (w.t0 - l.words[j - 1].t1 > 0.1 || /[.,;!?]$/.test(l.words[j - 1].w))).map((w) => w.t0));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const end = keys[i + 1] ? keys[i + 1].t : dur;
      out.push(k);
      let t0 = k.t;
      while (end - t0 > maxLen + 0.9) {
        const c = starts.filter((t) => t > t0 + 1.7 && t < t0 + maxLen + 0.4);
        const ct = c.length ? c[Math.floor(c.length / 2)] : t0 + maxLen;
        const sp = speakerAt(ct + 0.2);
        let shot = cycle[ci++ % 4];
        if (!sp && shot !== "medium") shot = "medium";
        if (out[out.length - 1].shot === shot && out[out.length - 1].on === (shot === "medium" ? null : sp)) shot = shot === "single" ? "medium" : "single";
        out.push({ t: ct, shot, on: shot === "medium" ? null : sp, move: "cut", punch: true });
        t0 = ct;
      }
    }
    return out.sort((a, b) => a.t - b.t);
  }
  function planCamera0(lines2, cast2, dur, acts2, establish = true) {
    const out = [{ t: 0, shot: establish ? "wide" : "medium", on: null, move: "push" }];
    const hosts = cast2.filter((k) => k === "alif" || k === "sam");
    const partner = (k) => cast2.find((c) => c !== k) || k;
    let lastCut = 0, closeRun = 0;
    const push = (t, shot, on, move = "cut") => {
      const prev = out[out.length - 1];
      if (t - prev.t < 1.25 && out.length > 1) return;
      if (prev.shot === shot && prev.on === on) return;
      out.push({ t, shot, on, move });
      lastCut = t;
      closeRun = shot === "close" ? closeRun + 1 : 0;
    };
    for (const l of lines2) {
      const sk = l.speaker && cast2.includes(l.speaker) ? l.speaker : null;
      const strong = STRONG.has(l.emotion);
      const len = l.end - l.start;
      if (!sk) {
        if (establish && out.length === 1 && l.end > 2.6) push(2, "medium", null, "pan");
        if (l.start > 1.8 || !establish) push(Math.max(l.start, establish ? 2 : 0), "medium", null, "pan");
        continue;
      }
      if (strong && closeRun < 2) {
        push(l.start + 0.25, "close", sk);
        if (len > 4.2) push(l.start + len * 0.62, "medium", null);
      } else if (len > 4.5) {
        push(l.start, "medium", null);
        push(l.start + len * 0.45, "single", sk, "push");
      } else push(l.start, len > 2.2 ? "single" : "medium", len > 2.2 ? sk : null);
      const other = partner(sk);
      if (strong && other !== sk && len > 1.6 && l.pause >= 0.3 && closeRun < 3) push(Math.max(l.start + 0.4, l.end - 0.35), "close", other);
      if (closeRun >= 2) closeRun = 0;
    }
    const last = lines2[lines2.length - 1];
    if (last) push(Math.max(last.end + 0.2, dur - 1.4), "medium", null, "push");
    return out;
  }

  // src/gait.ts
  var clamp3 = (x, a, b) => Math.max(a, Math.min(b, x));
  var smooth3 = (e0, e1, x) => {
    const t = clamp3((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  var minJerk = (s) => s * s * s * (10 - 15 * s + 6 * s * s);
  function knee(hip, ankle, l1, l2) {
    const dx = ankle[0] - hip[0], dy = ankle[1] - hip[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
    const th = Math.atan2(dy, dx);
    const al = Math.acos(clamp3((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    const c1 = [hip[0] + l1 * Math.cos(th - al), hip[1] + l1 * Math.sin(th - al)];
    const c2 = [hip[0] + l1 * Math.cos(th + al), hip[1] + l1 * Math.sin(th + al)];
    return c1[0] > c2[0] ? c1 : c2;
  }
  var GAIT_PRESETS = {
    // natural adult walk, ~2 steps/s
    walk: { period: 1, duty: 0.62, stride: 24, lift: 3.4, heelOff: 15, heelKick: 0, thigh: 23, shin: 23, ankleY: 118.4, ground: 120, toe: 4.2 },
    // kimono, tight skirt, geta: shorter stride, very low lift
    shuffle: { period: 0.9, duty: 0.64, stride: 18, lift: 2.4, heelOff: 12, heelKick: 0, thigh: 23, shin: 23, ankleY: 116, ground: 120, toe: 4.2 },
    // child's or adult's run: short ground contact, flight phase, heel kick
    run: { period: 0.5, duty: 0.36, stride: 16, lift: 12, heelOff: 10, heelKick: 3.5, thigh: 13, shin: 13, ankleY: 118, ground: 120, toe: 3 }
  };
  function gait(opts = {}) {
    const kind = opts.kind ?? "walk";
    const o = { ...GAIT_PRESETS[kind], ...opts, kind };
    const { period, duty, stride: S, lift, heelOff, heelKick, thigh, shin, ankleY, ground, toe } = o;
    const reach = (thigh + shin) * 0.983;
    const restHip = ankleY - reach;
    const speed = S / (duty * period);
    const foot = (u) => {
      u = (u % 1 + 1) % 1;
      if (u < duty) {
        const x2 = 40 + S / 2 - S * u / duty;
        const peel = smooth3(duty - 0.14, duty, u);
        const th = heelOff * peel * Math.PI / 180;
        const px = x2 + toe, py = ground, ox = -toe, oy = ankleY - ground;
        return { ankle: [px + ox * Math.cos(th) - oy * Math.sin(th), py + ox * Math.sin(th) + oy * Math.cos(th)], pitch: heelOff * peel, stance: true };
      }
      const s = (u - duty) / (1 - duty);
      const x = 40 - S / 2 + S * minJerk(s) - heelKick * Math.sin(Math.PI * Math.min(1, s * 1.6));
      const y = ankleY - lift * Math.pow(Math.sin(Math.PI * Math.pow(s, heelKick ? 0.7 : 1)), 1.2);
      return { ankle: [x, y], pitch: heelOff * Math.pow(1 - smooth3(0, 0.55, s), 1.4), stance: false };
    };
    return {
      ...o,
      speed,
      pose(phase, go = 1) {
        const raw = [foot(phase), foot(phase + 0.5)];
        if (go < 1) raw.forEach((fo, i) => {
          const rest = 40 + (i ? -2 : 2);
          fo.ankle = [rest + (fo.ankle[0] - rest) * go, ankleY + (fo.ankle[1] - ankleY) * go];
          fo.pitch *= go;
          fo.stance = true;
        });
        let hipY = restHip;
        const half = (phase % 0.5 + 0.5) % 0.5;
        if (heelKick && go >= 1) {
          hipY = half < duty ? restHip + 1.4 * Math.sin(Math.PI * half / duty) : restHip - 2.6 * Math.sin(Math.PI * (half - duty) / (0.5 - duty));
        } else {
          for (const fo of raw) if (fo.stance) {
            const dx = fo.ankle[0] - 40;
            hipY = Math.max(hipY, fo.ankle[1] - Math.sqrt(Math.max(1, reach * reach - dx * dx)));
          }
        }
        const hip = [40, hipY];
        const feet = raw.map((fo) => ({ ...fo, knee: knee(hip, fo.ankle, thigh, shin) }));
        const front = feet[0].ankle[0] >= feet[1].ankle[0] ? 0 : 1;
        return { hip, feet, front, bob: hipY - restHip };
      }
    };
  }

  // src/extras.ts
  var CYCLE = (S, duty) => S / duty;
  function plan(x0, x1, t0, v, zones2, ri0 = 0, wait = 1.1) {
    const segs = [];
    let pos = x0, t = t0, dirv = x1 >= x0 ? 1 : -1, target = x1, ri = ri0;
    const exitFor = (d) => d > 0 ? W + 90 : -90;
    for (let iter = 0; iter < 3; iter++) {
      for (const [a, b] of zones2) if (pos > a && pos < b) {
        pos = dirv > 0 ? a - 4 : b + 4;
      }
      let stop = null;
      for (const [a, b] of zones2) {
        if (dirv > 0 && a >= pos - 0.5 && a < target) stop = stop === null ? a : Math.min(stop, a);
        if (dirv < 0 && b <= pos + 0.5 && b > target) stop = stop === null ? b : Math.max(stop, b);
      }
      const end = stop === null ? target : stop;
      const D2 = Math.abs(end - pos);
      if (D2 > 1) {
        const ro = stop === null ? 0 : 0.3;
        const T2 = D2 / v + (ri + ro) / 2;
        segs.push({ kind: "walk", x0: pos, x1: end, ta: t, tb: t + T2, dir: dirv, ri, ro });
        t += T2;
        pos = end;
      }
      if (stop === null) break;
      segs.push({ kind: "stand", x0: pos, x1: pos, ta: t, tb: t + wait, dir: dirv });
      t += wait;
      dirv = dirv > 0 ? -1 : 1;
      target = exitFor(dirv);
      ri = 0.3;
      wait = 1;
    }
    return segs;
  }
  var BgFigure = class {
    constructor(parent, spec, lanes, zones2, idx) {
      __publicField(this, "fig");
      __publicField(this, "y");
      __publicField(this, "g");
      __publicField(this, "segs", []);
      __publicField(this, "gt");
      __publicField(this, "s");
      __publicField(this, "phase0");
      __publicField(this, "look");
      __publicField(this, "lane");
      __publicField(this, "spec");
      __publicField(this, "actor", null);
      __publicField(this, "v", 62);
      __publicField(this, "yBase");
      __publicField(this, "x", 0);
      this.spec = spec;
      this.lane = lanes[spec.lane || "mid"] || lanes.mid;
      const seed = typeof spec.look === "number" ? spec.look : spec.seed ?? idx * 7 + 3;
      this.look = typeof spec.look === "string" ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra(seed), ...spec.lookOverride || {} };
      if (spec.held) this.look = { ...this.look, held: spec.held };
      this.s = this.lane.s * (this.look.hgt ?? 1);
      this.y = this.lane.y + (spec.y ?? 0);
      this.yBase = this.y;
      this.fig = createFigure(parent, this.look);
      this.g = this.fig.g;
      this.phase0 = hash(String(seed)) % 100 / 100;
      const r = seeded(seed + 9);
      const period = 0.92 + r(0, 0.28);
      this.gt = gait({ kind: "walk", period, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
      this.v = this.gt.speed * this.lane.s * 0.95;
      const halfW = 12 * this.s + 4;
      const zn = zones2.map(([a, b]) => [a - halfW, b + halfW]);
      if (spec.kind === "walker") {
        const x0 = spec.from ?? (r() < 0.5 ? -60 : W + 60), x1 = spec.to ?? (x0 < W / 2 ? W + 90 : -90);
        this.segs = plan(x0, x1, spec.at ?? 0, this.v, zn, x0 < 0 || x0 > W ? 0.3 : 0, spec.wait ?? 1.1);
      }
    }
    posAt(t) {
      const S = this.segs;
      if (!S.length) return { x: this.spec.x ?? 0, dir: this.spec.dir ?? 1, go: 0, dist: 0 };
      let dist = 0;
      for (const sg of S) {
        if (sg.kind === "walk") {
          if (t < sg.ta) return { x: sg.x0, dir: sg.dir, go: 0, dist };
          const T2 = sg.tb - sg.ta, u = Math.min(t - sg.ta, T2);
          const ri = Math.max(1e-6, sg.ri), ro = Math.max(1e-6, sg.ro);
          let G;
          if (sg.ri > 0 && u < ri) G = u * u / (2 * ri);
          else if (sg.ro > 0 && u > T2 - ro) G = T2 - (sg.ri + sg.ro) / 2 - (T2 - u) * (T2 - u) / (2 * ro) + (sg.ro > 0 ? 0 : 0);
          else G = u - sg.ri / 2;
          const d = this.v * G;
          const go = sg.ri > 0 && u < ri ? u / ri : sg.ro > 0 && u > T2 - ro ? (T2 - u) / ro : 1;
          if (t <= sg.tb) return { x: sg.x0 + sg.dir * d, dir: sg.dir, go: t >= sg.tb ? 0 : go, dist: dist + d };
          dist += this.v * (T2 - (sg.ri + sg.ro) / 2);
        } else {
          if (t <= sg.tb) return { x: sg.x0, dir: sg.dir, go: 0, dist };
        }
      }
      const last = S[S.length - 1];
      return { x: last.x1, dir: last.dir, go: 0, dist };
    }
    draw(t, tq) {
      const p = this.posAt(tq);
      const cyc = CYCLE(this.gt.stride, this.gt.duty) * this.lane.s;
      const phase = this.phase0 + p.dist / cyc;
      const pose = this.gt.pose(phase, p.go);
      const holds = !!this.look.held;
      const sw2 = Math.sin(phase * Math.PI * 2) * p.go;
      const sh = [41, 46];
      const swing = (a) => {
        const r = a * Math.PI / 180;
        return [sh[0] + 31 * Math.sin(r), sh[1] + 31 * Math.cos(r)];
      };
      const standing = p.go < 0.05;
      const st = {
        x: p.x,
        y: this.y,
        dir: p.dir,
        s: this.lane.s,
        expr: EXPRESSIONS.neutral,
        tilt: standing ? 3 : 0,
        nod: 0,
        lookX: 0.5,
        lookY: standing ? 0.4 : 0,
        sway: 0,
        lean: 1.5 * p.go,
        shLift: 0,
        breathe: Math.sin(tq * 1.7),
        trem: 0,
        near: holds ? standing && this.look.held === "phone" ? [53, 41] : [56, 57] : swing(-sw2 * 32),
        far: swing(sw2 * 32),
        nearHand: "rest",
        farHand: "rest",
        mouth: "A",
        mouthOpen: 0,
        blink: blinkOf(tq, this.phase0),
        pose: "walk",
        walk: pose,
        held: this.look.held || "",
        heldRot: 0
      };
      this.fig.draw(st);
      this.x = p.x;
    }
  };
  var blinkOf = (t, ph) => {
    const c = (t + ph * 3.1) % 3.7;
    return c < 0.16 ? [1, 0.4, 0.05, 0.4][Math.floor(c / 0.04)] ?? 1 : 1;
  };
  var Cyclist = class {
    constructor(parent, spec, lanes, zones2, idx) {
      __publicField(this, "g");
      __publicField(this, "y");
      __publicField(this, "segs", []);
      __publicField(this, "v");
      __publicField(this, "s");
      __publicField(this, "look");
      __publicField(this, "fig");
      __publicField(this, "bike");
      __publicField(this, "wheels", []);
      __publicField(this, "spokes", []);
      __publicField(this, "frame");
      __publicField(this, "bells", []);
      __publicField(this, "x", 0);
      __publicField(this, "rings");
      __publicField(this, "bellG");
      __publicField(this, "rings2", 0);
      const lane = lanes[spec.lane || "mid"] || lanes.mid;
      this.s = lane.s * 0.95;
      this.y = lane.y + (spec.y ?? 0);
      this.look = typeof spec.look === "string" ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra(spec.seed ?? idx * 11 + 5), top: { kind: "jumper", color: "#d27a3a" } };
      this.v = 80 * lane.s;
      const halfW = 36 * this.s;
      const zn = zones2.map(([a, b]) => [a - halfW, b + halfW]);
      const x0 = spec.from ?? -140, x1 = spec.to ?? W + 160;
      this.segs = plan(x0, x1, spec.at ?? 0, this.v, zn, 0, 1.2);
      this.g = el("g", {}, parent);
      this.bike = el("g", {}, this.g);
      this.fig = createFigure(this.g, this.look);
      this.g.appendChild(this.fig.g);
      const bg2 = this.bike;
      this.wheels = [0, 1].map(() => pen(bg2, 0.9));
      this.spokes = [0, 1].map(() => pen(bg2, 0.35));
      this.frame = pen(bg2, 1.1);
      const tire = (k) => this.wheels[k];
      this.rings = pen(bg2, 0.5);
      this.bellG = el("path", { fill: "none", stroke: "#e6853a", "stroke-width": 0.6, opacity: 0 }, bg2);
    }
    draw(t, tq) {
      const tmp = this;
      const S = this.segs;
      let x = S[0]?.x0 ?? 0, dir = S[0]?.dir ?? 1, go = 0, dist = 0, braking = 0, stillT = 0;
      for (const sg of S) {
        if (sg.kind === "walk") {
          if (tq < sg.ta) break;
          const T2 = sg.tb - sg.ta, u = Math.min(tq - sg.ta, T2), ri = Math.max(1e-6, sg.ri), ro = Math.max(1e-6, sg.ro);
          let G;
          if (sg.ri > 0 && u < ri) G = u * u / (2 * ri);
          else if (sg.ro > 0 && u > T2 - ro) G = T2 - (sg.ri + sg.ro) / 2 - (T2 - u) * (T2 - u) / (2 * ro);
          else G = u - sg.ri / 2;
          const d = this.v * G;
          x = sg.x0 + sg.dir * d;
          dir = sg.dir;
          dist += d;
          go = sg.ri > 0 && u < ri ? u / ri : sg.ro > 0 && u > T2 - ro ? (T2 - u) / ro : 1;
          braking = sg.ro > 0 && u > T2 - ro ? 1 : 0;
          if (tq <= sg.tb) break;
          dist += this.v * (T2 - (sg.ri + sg.ro) / 2) - d;
          go = 0;
        } else {
          x = sg.x0;
          dir = sg.dir;
          go = 0;
          if (tq <= sg.tb) {
            stillT = tq - sg.ta;
            break;
          }
        }
      }
      const sc = this.s;
      const wr = 12.5, bx0 = 28, bx1 = 66, by = 120 - wr;
      const rot = dist / (wr * sc) * 1;
      const wheel = (k, cx) => {
        setD(this.wheels[k], `M${f(cx - wr)} ${by} a${wr} ${wr} 0 1 0 ${f(2 * wr)} 0 a${wr} ${wr} 0 1 0 ${f(-2 * wr)} 0Z`);
        let d = "";
        for (let i = 0; i < 6; i++) {
          const a = rot + i * Math.PI / 3;
          d += `M${f(cx)} ${by} L${f(cx + wr * Math.cos(a))} ${f(by + wr * Math.sin(a))} `;
        }
        setD(this.spokes[k], d);
      };
      wheel(0, bx0);
      wheel(1, bx1);
      const seat = [36, 84], bars = [60, 80], crank = [46, 106];
      setD(this.frame, `M${pt([bx0, by])} L${pt(crank)} L${pt(seat)} L${pt([bx0, by])} M${pt(seat)} L${pt([bars[0] - 2, bars[1] + 2])} L${pt(crank)} M${pt([bx1, by])} L${pt([bars[0] + 2, bars[1] + 6])} L${pt([bars[0] - 1, bars[1] - 3])} l5 -1 M${pt([seat[0] - 2, seat[1] - 1.5])} l6 0`);
      const pa = rot * 0.9;
      const ped = (a) => [crank[0] + 7 * Math.cos(a), crank[1] + 7 * Math.sin(a)];
      const hip = [seat[0], seat[1] - 2];
      const f0 = ped(pa), f1 = ped(pa + Math.PI);
      const feet = [f0, f1].map((a) => ({ ankle: a, knee: joint(hip, a, 23, 23, 1), pitch: 0, stance: true }));
      const near = [bars[0] - 1, bars[1] - 3], far = [bars[0] - 3, bars[1] - 2];
      const st = { x, y: this.y, dir, s: sc, expr: EXPRESSIONS.neutral, tilt: 0, nod: 0, lookX: 0.6, lookY: 0, sway: 0, lean: 8, shLift: 0, breathe: 0, trem: 0, near, far, nearHand: "rest", farHand: "rest", mouth: "A", mouthOpen: 0, blink: 1, pose: "walk", walk: { hip, feet, front: 0 }, held: "", heldRot: 0 };
      this.fig.draw(st);
      const tr = `translate(${f(x)} ${f(this.y)}) scale(${f(dir * sc)} ${f(sc)}) translate(-40 -120)`;
      setA(this.bike, "transform", tr);
      this.bike.style.setProperty("--ps", String(1 / sc));
      const ring = braking || stillT > 0 && stillT < 0.5;
      setA(this.bellG, "opacity", ring ? 1 : 0);
      setD(this.bellG, ring ? `M${pt([bars[0] + 5, bars[1] - 6])} l2 -2 M${pt([bars[0] + 7, bars[1] - 3])} l3 0 M${pt([bars[0] + 4, bars[1] - 8])} l0.6 -3` : "");
      this.g.insertBefore(this.bike, this.fig.g);
      this.x = x;
    }
  };
  function makeStander(parent, spec, lanes, idx, partner) {
    const lane = lanes[spec.lane || "mid"] || lanes.mid;
    const seed = typeof spec.look === "number" ? spec.look : spec.seed ?? idx * 5 + 2;
    const look = typeof spec.look === "string" ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra(seed), ...spec.lookOverride || {} };
    const fig = createFigure(parent, spec.held ? { ...look, held: spec.held } : look);
    const key = "bg_" + idx;
    const A = new Actor({ key, fig, x: spec.x ?? 100, y: lane.y + (spec.y ?? 0), dir: spec.dir ?? 1, s: lane.s * (look.hgt ?? 1), pose: spec.kind === "sitter" ? "sit" : "stand", rest: look.held ? "hold" : "down" });
    if (look.held) A.alwaysHeld = look.held;
    const r = seeded(seed + 3);
    let t = r(0.3, 1.5);
    while (t < 120) {
      if (spec.kind === "chat" && !look.held) addGesture(A, ["explain", "point", "big"][Math.floor(r(0, 2.99))], t);
      A.nods.push(t + 0.3);
      t += r(2.2, 4.2);
    }
    A.blinks = [];
    let b = r(0.5, 2.5);
    while (b < 120) {
      A.blinks.push(b);
      b += r(2.4, 4.6);
    }
    A.pkeys.sort((a, b2) => a.t - b2.t);
    A.simReset();
    return A;
  }

  // src/locations.ts
  var HERO_Y = 468;
  var HERO_S = 2.55;
  var laneS = (y, horizon) => HERO_S * (y - horizon) / (HERO_Y - horizon);
  var personH = (y, horizon) => 104 * laneS(y, horizon);
  var mkLanes = (horizon, far, mid) => ({ far: { y: far, s: laneS(far, horizon) }, mid: { y: mid, s: laneS(mid, horizon) } });
  var GAGS = {
    cat: (g, o) => cat(g, o.x, o.y, o.s ?? 1, true),
    cat_awake: (g, o) => cat(g, o.x, o.y, o.s ?? 1, false),
    plant: (g, o) => plant(g, o.x, o.y, o.s ?? 1),
    clock: (g, o) => clock(g, o.x, o.y, o.r ?? 11, o.stuck),
    clock_tea: (g, o) => clock(g, o.x, o.y, o.r ?? 11, "TEA"),
    kettle: (g, o) => kettle(g, o.x, o.y),
    toaster: (g, o) => toaster(g, o.x, o.y),
    notes: (g, o) => noteBoard(g, o.x, o.y, o.w ?? 70, o.h ?? 50, o.notes),
    sandwich_board: (g, o) => sandwichBoard(g, o.x, o.y, o.text ?? ["SALE!", "everything", "must go"]),
    dog: (g, o) => dog(g, o.x, o.y, o.s ?? 1, o.dir ?? 1),
    pigeon: (g, o) => bird(g, o.x, o.y, o.s ?? 1, o.dir ?? 1, o.seed ?? 3, "peck"),
    pigeons: (g, o) => {
      const bs = [0, 1, 2].map((i) => bird(g, o.x + i * 26, o.y + i % 2 * 4, o.s ?? 1, i % 2 ? 1 : -1, i + 2, "peck"));
      return { draw: (t, w) => bs.forEach((b) => b.draw(t, w)) };
    },
    sleeper_zzz: (g, o) => zzz(g, o.x, o.y),
    bus: (g, o, loc2) => bus(g, o.y ?? 400, o.dur ?? 26, personH(o.y ?? 400, loc2.horizon) / 30),
    // bus = 1.6 persons tall (48 units)
    steam: (g, o) => steam(g, o.x, o.y, 3, o.s ?? 1),
    squirrel: (g, o) => squirrel(g, o.x, o.y, o.s ?? 1),
    frisbee: (g, o) => frisbee(g, o.x, o.y),
    banana_mark: (g, o) => {
      const p = paint(g, "#f2d24a", PD * 1.2);
      setD(p, `M${o.x} ${o.y} q8 -2 14 -10 q-2 8 -14 12Z`);
      return { draw() {
      } };
    },
    fishbowl: (g, o) => fishbowl(g, o.x, o.y),
    party_hat: (g, o) => {
      const p = paint(g, "#e6853a", PD * 1.2);
      setD(p, `M${o.x - 5} ${o.y} L${o.x} ${o.y - 12} L${o.x + 5} ${o.y}Z`);
      el("circle", { cx: o.x, cy: o.y - 13, r: 1.6, fill: "#c4574f" }, g);
      return { draw() {
      } };
    }
  };
  var T = (g, str, x, y, size, col = "#1c1c1c", anchor = "middle") => label(g, str, x, y, size, 700, col, anchor);
  Object.assign(GAGS, {
    letterbox_pigeon: (g, o) => {
      const b = bird(g, o.x, o.y, o.s ?? 0.55, 1, 5, "sit");
      return { draw: (t, w) => {
        const k = Math.max(0, Math.sin(t * 1.4));
        b.draw(t, w);
      } };
    },
    doormat: (g, o) => {
      box(g, o.x - 50, o.y - 12, o.x + 50, o.y, "#8a6a4a", 0.6, PS);
      T(g, "Welcome (probably)", o.x, o.y - 4, 6.4, "#fffbec");
      return { draw() {
      } };
    },
    cat_window: (g, o) => cat(g, o.x, o.y, o.s ?? 0.9, true),
    frosted_shadow: (g, o) => {
      const sh = paint(g, "#4a5560", 0);
      sh.setAttribute("opacity", "0.55");
      return { draw(t) {
        const x = o.x + Math.sin(t * 0.7) * 4, y = o.y + Math.sin(t * 1.3) * 1.2;
        setD(sh, `M${f(x - 14)} ${f(o.y + 56)} Q${f(x - 15)} ${f(y + 8)} ${f(x - 6)} ${f(y + 4)} Q${f(x - 10)} ${f(y - 6)} ${f(x)} ${f(y - 8)} Q${f(x + 10)} ${f(y - 6)} ${f(x + 6)} ${f(y + 4)} Q${f(x + 15)} ${f(y + 8)} ${f(x + 14)} ${f(o.y + 56)}Z`);
      } };
    },
    shoe_lonely: (g, o) => {
      const a = blot(g);
      setD(a, `M${o.x} ${o.y} l16 0 q5 0 5 -5 l-5 -3 l-8 -9 l-8 3Z`);
      return { draw() {
      } };
    },
    post_pile: (g, o) => {
      for (let i = 0; i < 5; i++) {
        const c = paint(g, ["#fffdf4", "#f4e4c4", "#cfe0f0", "#fffdf4", "#e8c9c0"][i], PD);
        setD(c, `M${o.x + i * 4 - 14} ${o.y} l22 ${-i * 0.6 - 1} l1 -10 l-22 1Z`);
      }
      return { draw() {
      } };
    },
    forms_stack: (g, o) => {
      const st = pen(g, PS);
      const bx = box(g, o.x - 16, o.y - 40, o.x + 16, o.y, "#e8dfc4", 0.6);
      let d = "";
      for (let i = 1; i < 8; i++) d += `M${o.x - 16} ${o.y - i * 5} l32 0 `;
      pen(g, PD).setAttribute("d", d);
      return { draw(t) {
        bx.setAttribute("transform", `rotate(${f(Math.sin(t * 0.8) * 1)} ${o.x} ${o.y})`);
      } };
    },
    number_display: (g, o) => {
      box(g, o.x - 42, o.y - 22, o.x + 42, o.y + 12, "#26302c", 0.85, PS * 1.2);
      T(g, "NOW SERVING", o.x, o.y - 12, 6, "#c9e7c0");
      const n = T(g, "0041", o.x, o.y + 6, 15, "#e0a43e");
      return { draw(t) {
        n.textContent = String(41 + Math.floor(t / 7)).padStart(4, "0");
      } };
    },
    plant_label: (g, o) => {
      const p = plant(g, o.x, o.y, o.s ?? 1.3);
      const lab = paint(g, "#fff1a8", PD);
      setD(lab, rectD(o.x - 20, o.y + 3, o.x + 20, o.y + 13));
      T(g, "Council property", o.x, o.y + 10.4, 5.2);
      return p;
    },
    basket_cat: (g, o) => {
      const bk = paint(g, "#c9a77c", PS);
      setD(bk, `M${o.x - 18} ${o.y - 18} L${o.x + 18} ${o.y - 18} L${o.x + 14} ${o.y} L${o.x - 14} ${o.y}Z`);
      pen(g, PD).setAttribute("d", `M${o.x - 16} ${o.y - 12} l32 0 M${o.x - 15} ${o.y - 6} l30 0`);
      const c = cat(g, o.x, o.y - 17, 0.8, true);
      return { draw: (t, w) => c.draw(t, w) };
    },
    pizza_tower: (g, o) => {
      for (let i = 0; i < 5; i++) {
        const b = paint(g, "#e8dfc4", PD);
        setD(b, rectD(o.x - 14 + i % 2 * 2, o.y - 5 * (i + 1), o.x + 14 + i % 2 * 2, o.y - 5 * i));
      }
      return { draw() {
      } };
    },
    tv_static: (g, o) => {
      box(g, o.x - 52, o.y - 60, o.x + 52, o.y, "#1c1c1c", 0.9, PS * 1.3);
      const sc = pen(g, PD * 1.2, "#9db7d8");
      return { draw(t) {
        let d = "";
        for (let i = 0; i < 10; i++) {
          const yy = o.y - 56 + i * 5.6 + t * 40 % 5.6;
          d += `M${o.x - 48} ${f(yy)} l${f(30 + Math.sin(t * 9 + i) * 14)} 0 `;
        }
        setD(sc, d);
      } };
    },
    sock_lamp: (g, o) => {
      const sk = paint(g, "#e8e2d2", PD * 1.2);
      const st = pen(g, PD, "#c4574f");
      return { draw(t) {
        const sw2 = Math.sin(t * 1.6) * 2.2;
        setD(sk, `M${f(o.x)} ${f(o.y)} l5 0 l0 14 q${f(sw2)} 9 ${f(7 + sw2)} 12 q-6 3 -9 -2 q-2 -6 -3 -12Z`);
        setD(st, `M${f(o.x)} ${f(o.y + 6)} l5 0`);
      } };
    },
    cat_poster: (g, o) => {
      box(g, o.x - 34, o.y - 46, o.x + 34, o.y + 20, "#f4efe0", 0.5, PS);
      const c = cat(g, o.x, o.y - 6, 0.9, false);
      T(g, "Hang in there,", o.x, o.y + 8, 5.4);
      T(g, "exam week", o.x, o.y + 15, 5.4);
      return { draw: (t, w) => c.draw(t, w) };
    },
    laundry_pile: (g, o) => {
      ["#c4574f", "#4c7399", "#e0a43e", "#6f9a8e"].forEach((c, i) => {
        const l = paint(g, c, PD);
        setD(l, `M${o.x - 16 + i * 9} ${o.y} q${3 + i} ${-10 - i * 2} 12 ${-4 - i} q4 4 -2 ${4 + i}Z`);
        wash(l, c, 0.6);
      });
      return { draw() {
      } };
    },
    duck: (g, o) => {
      const b = paint(g, "#f4efe0", PS * 0.8), h = paint(g, "#4a7a52", PS * 0.8), bk = blot(g, "#e6853a");
      return { draw(t) {
        const x = o.x + Math.sin(t * 0.5) * 22, bob = Math.sin(t * 2.4) * 0.8, y = o.y + bob;
        setD(b, `M${f(x - 9)} ${f(y)} Q${f(x - 7)} ${f(y - 10)} ${f(x + 3)} ${f(y - 8)} Q${f(x + 10)} ${f(y - 4)} ${f(x + 9)} ${f(y)}Z`);
        setD(h, `M${f(x + 4)} ${f(y - 8)} a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0Z`);
        setD(bk, `M${f(x + 11)} ${f(y - 9)} l5 1.4 l-5 1.4Z`);
      } };
    },
    crisp_packet: (g, o) => {
      const c = paint(g, "#e0a43e", PD * 1.2);
      const sp = pen(g, PD, "#c4574f");
      return { draw(t) {
        const at = o.at ?? 0, fall = o.fall ? Math.min(1, Math.max(0, (t - at) / (o.fallDur ?? 3.2))) : 1, e = fall * fall * (3 - 2 * fall), yy = o.y - (1 - e) * (o.drop ?? 150), xx = o.x + Math.sin(fall * 9) * (o.fall ? 14 * (1 - fall) : 0), r = o.fall ? fall * 300 + Math.sin(t * 3) * 10 : Math.sin(t * 1.4) * 4;
        c.setAttribute("opacity", o.fall && t < at ? "0" : "1");
        setA(c, "transform", `translate(${f(xx)} ${f(yy)}) rotate(${f(r)}) translate(${f(-o.x)} ${f(-o.y)})`);
        setD(c, `M${o.x - 6} ${o.y - 2} q3 -4 6 -2 q3 -2 6 2 l-1 7 q-5 2 -10 0Z`);
        setD(sp, `M${o.x - 2} ${o.y} q2 -2 4 0`);
        sp.setAttribute("transform", c.getAttribute("transform") || "");
      } };
    },
    kite_tree: (g, o) => {
      const k = paint(g, "#c4574f", PS);
      const s = pen(g, PD);
      return { draw(t) {
        const w = Math.sin(t * 2.2) * 2;
        setD(k, `M${f(o.x)} ${f(o.y - 12)} L${f(o.x + 9 + w)} ${f(o.y)} L${f(o.x)} ${f(o.y + 12)} L${f(o.x - 9 + w)} ${f(o.y)}Z`);
        setD(s, `M${f(o.x)} ${f(o.y + 12)} q${f(8 + w)} 10 ${f(2 + w)} 22 q-8 6 -3 14`);
      } };
    },
    onion_trolley: (g, o) => {
      const tr = pen(g, PS * 1.3, "#6c7076");
      const on = paint(g, "#d9a064", PS * 0.8);
      return { draw(t) {
        setD(tr, `M${o.x - 28} ${o.y - 36} L${o.x - 20} ${o.y - 36} L${o.x - 14} ${o.y - 6} L${o.x + 30} ${o.y - 6} L${o.x + 36} ${o.y - 36} L${o.x - 20} ${o.y - 36} M${o.x - 12} ${o.y - 6} l0 0 M${o.x - 14} ${o.y - 20} L${o.x + 33} ${o.y - 20} M${o.x - 8} ${o.y - 36} L${o.x - 11} ${o.y - 6} M${o.x + 8} ${o.y - 36} L${o.x + 8} ${o.y - 6} M${o.x + 24} ${o.y - 36} L${o.x + 26} ${o.y - 6}`);
        setD(on, `M${o.x + 2} ${o.y - 7} q-7 -2 -4 -9 q4 -3 8 0 q4 7 -4 9Z`);
      } };
    },
    reduced_sticker: (g, o) => {
      const s2 = paint(g, "#f2d24a", PD * 1.2);
      const tx = T(g, "-60%", o.x, o.y + 3, 7, "#c4574f");
      return { draw(t) {
        const k = 1 + Math.max(0, Math.sin(t * 3)) * 0.1;
        setD(s2, `M${o.x - 14 * k} ${o.y - 6 * k} L${o.x + 14 * k} ${o.y - 6 * k} L${o.x + 14 * k} ${o.y + 8 * k} L${o.x - 14 * k} ${o.y + 8 * k}Z`);
      } };
    },
    wet_floor: (g, o) => {
      const a = paint(g, "#e8d23a", PS);
      setD(a, `M${o.x - 12} ${o.y} L${o.x - 7} ${o.y - 30} L${o.x + 7} ${o.y - 30} L${o.x + 12} ${o.y}Z`);
      T(g, "WET", o.x, o.y - 18, 6.4);
      T(g, "FLOOR", o.x, o.y - 10, 5.4);
      return { draw() {
      } };
    },
    umbrella: (g, o) => {
      const can = paint(g, o.color || "#c4574f", PS);
      const hd = pen(g, PS * 1.3);
      return { draw(t) {
        const w = o.w ?? 150, sway = Math.sin(t * 1.1) * 1.2;
        setD(can, `M${f(o.x - w / 2)} ${f(o.y)} Q${f(o.x - w / 2 + 6)} ${f(o.y - 46)} ${f(o.x + sway)} ${f(o.y - 50)} Q${f(o.x + w / 2 - 6)} ${f(o.y - 46)} ${f(o.x + w / 2)} ${f(o.y)} Q${f(o.x + w / 4)} ${f(o.y - 8)} ${f(o.x)} ${f(o.y)} Q${f(o.x - w / 4)} ${f(o.y - 8)} ${f(o.x - w / 2)} ${f(o.y)}Z`);
        wash(can, o.color || "#c4574f", 0.75);
        setD(hd, `M${o.x} ${o.y} L${o.x} ${o.y + 70} q0 8 -6 8`);
      } };
    },
    timetable: (g, o) => {
      box(g, o.x - 26, o.y - 40, o.x + 26, o.y + 16, "#f4efe0", 0.5, PS);
      let d = "";
      for (let i = 0; i < 6; i++) d += `M${o.x - 20} ${o.y - 30 + i * 7} l${20 + i % 3 * 4} 0 `;
      pen(g, PD).setAttribute("d", d);
      el("circle", { cx: o.x + 12, cy: o.y - 6, r: 6, fill: "none", stroke: "#1c1c1c", "stroke-width": 0.7 }, g);
      pen(g, PD).setAttribute("d", `M${o.x + 9.5} ${o.y - 8} l0 0 M${o.x + 14.5} ${o.y - 8} l0 0 M${o.x + 8.5} ${o.y - 4} q3.5 4 7 0`);
      return { draw() {
      } };
    },
    bus_cycle: (g, o, loc2) => {
      const bsc = personH(o.y, loc2.horizon) / 30;
      const gg = el("g", {}, g);
      gg.style.setProperty("--ps", String(1 / bsc));
      paint(gg, "#c4574f", PS).setAttribute("d", "M0 0 L0 -44 Q0 -48 4 -48 L96 -48 Q100 -48 100 -44 L100 0Z");
      wash(gg.lastChild, "#c4574f", 0.75);
      pen(gg, PS).setAttribute("d", "M0 -22 L100 -22 M0 -3 L100 -3");
      for (let i = 0; i < 5; i++) {
        const r = shape(gg, PD);
        r.setAttribute("d", rectD(6 + i * 15, -44, 17 + i * 15, -27));
        wash(r, "#b8d0df", 0.6);
      }
      {
        const dr = shape(gg, PS);
        dr.setAttribute("d", rectD(82, -35, 95, -2));
        wash(dr, "#b8d0df", 0.6);
        pen(gg, PD).setAttribute("d", "M88.5 -35 L88.5 -2");
      }
      [18, 80].forEach((wx) => el("circle", { cx: wx, cy: 0, r: 6, fill: "#2d303b", stroke: "#1c1c1c", "stroke-width": 0.6 / bsc }, gg));
      T(gg, "23", 50, -49.5, 6);
      return { draw(t) {
        const c = t % 22;
        let x;
        if (c < 3) x = -130 + (c / 3) ** 0.6 * (o.stop + 130);
        else if (c < 6) x = o.stop;
        else if (c < 9) x = o.stop + ((c - 6) / 3) ** 2 * 1100;
        else if (c < 13) x = -200;
        else if (c < 15) x = -130 + ((c - 13) / 2) ** 0.6 * (o.stop + 130);
        else x = o.stop + (c < 17 ? 0 : ((c - 17) / 3) ** 2 * 1100);
        setA(gg, "transform", `translate(${f(x)} ${o.y}) scale(${f(bsc)})`);
      } };
    }
  });
  function squirrel(g, x, y, s) {
    const body = paint(g, "#b9825a", PS * 0.8), tail = paint(g, "#b9825a", PS * 0.8), head = paint(g, "#b9825a", PS * 0.8), book = paint(g, "#4c7399", PD), eye = blot(g);
    return { draw(t) {
      const hop = Math.abs(Math.sin(t * 5)) * 3 * s * (t % 6 < 3 ? 1 : 0), X2 = (v) => x + v * s - (t % 6 < 3 ? t % 6 : 3) * 14 % 60, Y = (v) => y + v * s - hop;
      setD(body, `M${f(X2(0))} ${f(Y(0))} Q${f(X2(-2))} ${f(Y(-10))} ${f(X2(8))} ${f(Y(-12))} Q${f(X2(14))} ${f(Y(-8))} ${f(X2(12))} ${f(Y(0))}Z`);
      setD(tail, `M${f(X2(0))} ${f(Y(-3))} Q${f(X2(-14))} ${f(Y(-8))} ${f(X2(-8))} ${f(Y(-24))} Q${f(X2(0))} ${f(Y(-18))} ${f(X2(3))} ${f(Y(-8))}Z`);
      setD(head, `M${f(X2(9))} ${f(Y(-10))} a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0Z`);
      setD(eye, `M${f(X2(14))} ${f(Y(-11))} a0.8 0.8 0 1 0 0.1 0Z`);
      setD(book, rectD(X2(6), Y(-9), X2(14), Y(-3)));
    } };
  }
  function frisbee(g, x, y) {
    const d = paint(g, "#e6853a", PS * 0.8);
    return { draw(t) {
      setD(d, `M${f(x - 9)} ${f(y)} Q${f(x)} ${f(y - 4 + Math.sin(t * 1.3) * 0.6)} ${f(x + 9)} ${f(y)} Q${f(x)} ${f(y + 3)} ${f(x - 9)} ${f(y)}Z`);
    } };
  }
  function fishbowl(g, x, y) {
    const b = paint(g, "#cfe6f2", PS);
    setD(b, `M${x - 9} ${y - 12} Q${x - 12} ${y} ${x} ${y} Q${x + 12} ${y} ${x + 9} ${y - 12}Z`);
    b.setAttribute("opacity", "0.8");
    const fish = paint(g, "#e6853a", PD);
    return { draw(t) {
      const fx2 = x + Math.sin(t * 0.9) * 4;
      setD(fish, `M${f(fx2 - 3)} ${f(y - 6)} q3 -3 6 0 q-3 3 -6 0Z M${f(fx2 - 3)} ${f(y - 6)} l-3 -2 l0 4Z`);
    } };
  }
  var clouds = (g) => {
    const cs = [[40, 52, 1.1], [330, 24, 0.8], [620, 100, 1], [860, 40, 0.8]].map(([x, y, k]) => ({ n: pen(g, PD, "#1c1c1c"), x, y, k }));
    cs.forEach((c) => c.n.setAttribute("opacity", "0.45"));
    return { draw(t) {
      cs.forEach((c, i) => {
        const x = c.x + t * (0.8 + i * 0.2), k = c.k;
        setD(c.n, `M${f(x)} ${f(c.y)} q${f(18 * k)} ${f(-10 * k)} ${f(38 * k)} ${f(-4 * k)} q${f(14 * k)} ${f(-13 * k)} ${f(36 * k)} ${f(-2 * k)} q${f(20 * k)} ${f(-3 * k)} ${f(28 * k)} ${f(6 * k)} M${f(x + 10 * k)} ${f(c.y + 6 * k)} q${f(30 * k)} ${f(3 * k)} ${f(70 * k)} 0`);
      });
    } };
  };
  var sky = (top = "#d9e7f1", bot = "#fbf7ea", h = 292) => {
    const gr = el("linearGradient", { id: "sky" + top.slice(1), x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el("stop", { offset: 0, "stop-color": top }, gr);
    el("stop", { offset: 1, "stop-color": bot }, gr);
    el("rect", { x: -400, y: -300, width: W + 800, height: h + 300, fill: `url(#sky${top.slice(1)})` }, L.sky);
  };
  var groundRect = (y0, col, k = 0.36) => {
    const n = shape(L.ground, PS);
    setD(n, `M-400 ${y0} L${W + 400} ${y0} L${W + 400} ${H + 300} L-400 ${H + 300}Z`);
    wash(n, col, k);
    return n;
  };
  var tufts = (g, R2, y0, y1, n, skipX) => {
    const T2 = [];
    for (let i = 0; i < n; i++) {
      const x = R2(0, W), y = R2(y0, y1);
      if (skipX && x > skipX[0] && x < skipX[1] && y > 400) continue;
      T2.push([x, y, 2.2 + (y - y0) * 0.012]);
    }
    const p = pen(g, PD * 0.9);
    const build2 = (t, wv) => {
      let d = "";
      T2.forEach(([x, y, s], i) => {
        const w = env.wind ? (wv * 2.4 + Math.sin(t * 3.1 + i * 1.3) * 0.5) * s * 0.45 : 0;
        d += `M${f(x)} ${f(y)} l${f(-s * 0.5 + w)} ${f(-s * 1.6)} M${f(x)} ${f(y)} l${f(s * 0.1 + w)} ${f(-s * 2)} M${f(x)} ${f(y)} l${f(s * 0.6 + w)} ${f(-s * 1.5)} `;
      });
      return d;
    };
    p.setAttribute("d", build2(0, 0));
    let still2 = true;
    return { draw(t, wv = 0) {
      if (!env.wind) {
        if (!still2) {
          p.setAttribute("d", build2(0, 0));
          still2 = true;
        }
        return;
      }
      still2 = false;
      p.setAttribute("d", build2(t, wv));
    } };
  };
  function finish(name, o, base, slots, stub = false) {
    const props = base.props || [];
    const loc2 = { name, stub, lanes: base.lanes, horizon: base.horizon, crowd: base.crowd || [], props, ambience: base.ambience || "room", gagSlots: slots, sortables: base.sortables || [], sitY: base.sitY, seats: base.seats, draw(t, wd) {
      props.forEach((p) => p.draw(t, wd));
    } };
    for (const gg of o.gags) {
      const nm = typeof gg === "string" ? gg : gg.name, over = typeof gg === "string" ? {} : gg;
      const slot = { ...slots[nm] || {}, ...over };
      const b = GAGS[nm];
      if (!b) {
        console.warn("unknown gag", nm);
        continue;
      }
      if (slot.x === void 0 && slot.y === void 0) {
        console.warn("gag has no slot here, give x,y:", nm, "at", name);
        continue;
      }
      const p = b(L.mid, slot, loc2);
      if (p) props.push(p);
    }
    return loc2;
  }
  function campus(o) {
    const R2 = seeded(23);
    const BASE = 284, S0 = 306, S1 = 372;
    const props = [];
    const golden = o.tod === "golden";
    sky(golden ? "#f3d9b8" : "#d9e7f1", golden ? "#fbeedd" : "#fbf7ea", BASE + 6);
    props.push(clouds(L.sky));
    groundRect(BASE, "#cfe4b4");
    const g = L.ground;
    box(g, -4, BASE, W + 4, BASE + 9, "#e6dfd0", 0.3);
    const cp = shape(g, PS);
    setD(cp, `M404 ${BASE + 9} L462 ${BASE + 9} L${W - 300} ${H + 40} L330 ${H + 40}Z`);
    wash(cp, "#efe8d8", 0.3);
    box(g, -4, S0, W + 4, S1, "#ece5d5", 0.32);
    let d = "";
    for (let x = -4; x < W + 40; x += 30) d += `M${x} ${S0} L${x - 5} ${S1} `;
    pen(g, PD * 0.6).setAttribute("d", d);
    pen(g, PS * 1.2).setAttribute("d", `M-4 ${S0} L${W + 4} ${S0} M-4 ${S1} L${W + 4} ${S1}`);
    props.push(tufts(g, R2, S1 + 6, H, 190, [380, 700]));
    const b = L.bg, T2 = 186;
    bricks(b, -70, 646, T2, BASE, "#c2705a", R2);
    box(b, -74, T2 - 12, 650, T2 - 7, "#e6dfd0", 0.3);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 15; c++) {
      const cx = 22 + c * 42;
      if (cx > 395 && cx < 470 && r === 2) continue;
      if (cx > 105 && cx < 200) continue;
      windowP(b, cx, T2 + 12 + r * 30, 21, r === 2 ? 15 : 17);
    }
    pen(b, PS).setAttribute("d", `M-4 ${T2 + 33} L646 ${T2 + 33} M-4 ${T2 + 63} L646 ${T2 + 63}`);
    const ex = 432;
    box(b, ex - 44, BASE - 44, ex + 44, BASE - 40, "#e6dfd0", 0.3);
    box(b, ex - 32, BASE - 38, ex + 32, BASE, "#b8d0df", 0.5);
    pen(b, PD * 1.2).setAttribute("d", `M${ex} ${BASE - 38} L${ex} ${BASE} M${ex - 16} ${BASE - 38} L${ex - 16} ${BASE} M${ex + 16} ${BASE - 38} L${ex + 16} ${BASE}`);
    label(b, "UNIVERSITY", ex, BASE - 49, 6.6);
    const tx = 152, tw2 = 60, tT = 78;
    bricks(b, tx - tw2 / 2, tx + tw2 / 2, tT, T2 - 6, "#b9644f", R2);
    const cap = shape(b, PS);
    setD(cap, `M${tx - tw2 / 2 - 2} ${tT - 5} L${tx} ${tT - 40} L${tx + tw2 / 2 + 2} ${tT - 5}Z`);
    wash(cap, "#8fa59c", 0.45);
    props.push(clock(b, tx, tT + 22, 17));
    windowP(b, tx, tT + 52, 14, 24, 1, 3);
    const lx0 = 648, T22 = 214;
    const lib = shape(b, PS);
    setD(lib, rectD(lx0, T22 - 5, W + 90, BASE));
    wash(lib, "#bcd6e4", 0.5);
    d = "";
    for (let x = lx0 + 40; x < W + 90; x += 40) d += `M${x} ${T22 - 5} L${x} ${BASE} `;
    for (let y = T22 + 14; y < BASE; y += 14) d += `M${lx0} ${y} L${W + 90} ${y} `;
    pen(b, PD * 1.1).setAttribute("d", d);
    box(b, lx0 + 96, T22 + 10, lx0 + 204, T22 + 30, "#e6dfd0", 0.25);
    label(b, "LIBRARY", lx0 + 150, T22 + 25, 14);
    d = `M-4 ${BASE + 1}`;
    for (let x = -4; x < W + 8; x += 14) d += ` q7 ${-11 - R2(0, 4)} 14 0`;
    const hedge = shape(b, PS);
    setD(hedge, d + ` L${W + 8} ${BASE + 14} L-4 ${BASE + 14}Z`);
    wash(hedge, "#8db279", 0.5);
    const trees = [tree(L.mid, 34, BASE + 22, 205, 64, 5), tree(L.mid, 542, BASE + 20, 232, 44, 9), tree(L.mid, 902, BASE + 20, 196, 58, 13)];
    props.push(...trees);
    bench(L.mid, 150, 440, -1);
    bench(L.mid, 830, 424, 1);
    [268, 742].forEach((lx) => lampPost(L.mid, lx, S0 + 4, 2.2 * personH(S0 + 4, 210)));
    const slots = { pigeons: { x: 720, y: 492, s: 0.9 }, pigeon: { x: 250, y: 395, s: 0.7 }, squirrel: { x: 590, y: 500, s: 1.3 }, frisbee: { x: 520, y: 215 }, cat: { x: 0, y: 0 } };
    delete slots.cat;
    const crowd = [
      { kind: "walker", lane: "mid", from: -60, at: 0, seed: 11 },
      { kind: "walker", lane: "far", from: W + 60, at: 0.3, seed: 12 },
      { kind: "walker", lane: "far", from: 520, to: W + 90, at: 0, seed: 13 },
      { kind: "chat", lane: "far", x: 790, dir: -1, seed: 14 },
      { kind: "chat", lane: "far", x: 822, dir: 1, seed: 15 },
      { kind: "cyclist", lane: "mid", from: -160, at: 2.2, seed: 16 },
      { kind: "sitter", lane: "mid", x: 838, y: 430 - 366, seed: 17, held: "folder", dir: -1 }
    ];
    const lanes = { far: { y: 322, s: laneS(322, 210) }, mid: { y: 366, s: laneS(366, 210) } };
    return finish("campus_quad", o, { lanes, horizon: 210, crowd, props, ambience: "outdoor", seats: [150, 830] }, slots);
  }
  function lecture(o) {
    const R2 = seeded(41);
    const props = [];
    const g = L.bg;
    box(g, -400, -300, W + 400, 330, "#e8dfcf", 0.35);
    const fl = groundRect(330, "#cdb89a", 0.4);
    let d = "";
    for (let i = 0; i < 12; i++) {
      const y = 330 + i * i * 1.9;
      d += `M-4 ${f(y)} L${W + 4} ${f(y)} `;
    }
    pen(L.ground, PD * 0.6).setAttribute("d", d);
    box(g, 60, 36, 900, 232, "#26302c", 0.82, PS * 1.4);
    box(g, 54, 232, 906, 238, "#c9a77c", 0.55);
    let ch = "";
    for (let k = 0; k < 7; k++) ch += `M${130 + k * 82} 232 l0 6 `;
    pen(g, PD).setAttribute("d", ch);
    box(g, 320, 14, 640, 30, "#d9d2c0", 0.55);
    const scr = shape(g, PS);
    setD(scr, rectD(620, 44, 860, 190));
    scr.setAttribute("fill", "#f8f6ee");
    label(g, "WEEK 7: MONEY, LAW", 740, 64, 11, 700);
    pen(g, PS * 1.4).setAttribute("d", "M650 78 L830 78");
    const chartLines = pen(g, PD * 1.2);
    setD(chartLines, "M650 175 L650 95 M650 175 L840 175 M660 160 L690 140 L720 150 L760 112 L800 124 L836 100");
    const chalk = pen(g, PD * 1.4, "#e8e6dc");
    setD(chalk, "M90 70 q20 -10 40 0 M90 100 l120 0 M90 130 q30 -14 60 0 q30 14 60 0 M90 190 l80 0");
    box(g, 14, 118, 52, 232 + 6, "#8a5a3c", 0.55);
    el("circle", { cx: 44, cy: 190, r: 1.6, fill: "#c9a24a" }, g);
    const tiers = [{ y: 392, h: 8 }, { y: 356, h: 7 }];
    const slots = { sleeper_zzz: { x: 318, y: 332 }, plant: { x: 930, y: 332, s: 1.5 }, cat: { x: 0, y: 0 }, clock: { x: 470, y: 12, r: 10 } };
    delete slots.cat;
    const mug = { x: 884, y: 322 };
    const mugG = el("g", {}, g);
    box(mugG, mug.x - 5, mug.y - 9, mug.x + 4, mug.y, "#e8e2d2", 0.8, PD * 1.2);
    label(mugG, "WORLD'S OKAYEST", mug.x - 1, mug.y - 12, 3.6, 700);
    label(mugG, "LECTURER", mug.x - 1, mug.y - 8, 3.6, 700);
    const pr = box(g, 862, 322, 906, 329, "#b99f84", 0.5);
    const proj2 = el("g", {}, g);
    const beam = pen(proj2, PD * 0.8, "#b8c6d0");
    setD(beam, "M470 -6 L720 190 M470 -6 L862 150");
    beam.setAttribute("opacity", "0.35");
    const fly = el("circle", { r: 1.1, fill: "#1c1c1c" }, proj2);
    props.push({ draw(t) {
      const u = t * 0.17 % 1;
      setA(fly, "cx", f(500 + u * 330 + Math.sin(t * 9) * 3));
      setA(fly, "cy", f(20 + u * 150 + Math.cos(t * 7) * 3));
      setA(fly, "opacity", f(Math.sin(u * Math.PI) > 0.1 ? 1 : 0));
    } });
    const sortables = [];
    const crowd = [];
    const rowsY = [{ y: 372, k: "far" }];
    const seats = [60, 150, 240, 330, 420, 510, 600, 690, 780, 870];
    seats.forEach((x, i) => {
      if (i === 4 || i === 5) return;
      crowd.push({ kind: "sitter", lane: "far", x, dir: i % 3 === 0 ? 1 : -1, seed: 100 + i, held: i % 4 === 1 ? "tablet" : void 0 });
    });
    crowd.push({ kind: "walker", lane: "far", from: 90, to: 130, at: 3, seed: 301, wait: 1.5 });
    const lanes = { far: { y: 372, s: laneS(372, 240) }, mid: { y: 412, s: laneS(412, 240) } };
    const frontDesk = el("g", {}, L.veil);
    box(frontDesk, -10, 362, W + 10, 372, "#c9a77c", 0.5);
    pen(frontDesk, PS).setAttribute("d", "M-10 372 L" + (W + 10) + " 372");
    for (let x = 30; x < W; x += 120) pen(frontDesk, PS * 1.3).setAttribute("d", `M${x} 372 l0 20`);
    return finish("lecture_hall", o, { lanes, horizon: 240, crowd, props, ambience: "hall", sitY: 372 }, slots);
  }
  function kitchen(o) {
    const props = [];
    const R2 = seeded(52);
    const g = L.bg;
    const morning = o.tod !== "night";
    box(g, -400, -300, W + 400, 340, "#e9e1c8", 0.4);
    groundRect(340, "#b99f84", 0.4);
    let d = "";
    for (let x = -40; x < W + 80; x += 62) d += `M${x} 340 L${x - (x - 480) * 0.4} ${H + 40} `;
    pen(L.ground, PD * 0.7).setAttribute("d", d);
    let td = "";
    for (let y = 150; y < 260; y += 16) td += `M-4 ${y} L${W + 4} ${y} `;
    for (let x = 0; x < W; x += 16) td += `M${x} 150 L${x} 260 `;
    const tl = pen(g, PD * 0.5);
    setD(tl, td);
    tl.setAttribute("opacity", "0.4");
    box(g, 130, 36, 460, 134, "#c9a77c", 0.55, PS * 1.1);
    let cd = "M210 36 l0 98 M295 36 l0 98 M380 36 l0 98";
    pen(g, PD).setAttribute("d", cd);
    [[170, 80], [252, 80], [337, 80], [420, 80]].forEach(([x, y]) => el("circle", { cx: x + 14, cy: y, r: 1.4, fill: "#1c1c1c" }, g));
    windowP(g, 650, 70, 120, 100, 3, 2);
    const curt = paint(g, "#e0a43e", PS * 0.8);
    setD(curt, "M582 62 Q600 120 590 176 L606 176 Q614 120 606 62Z M718 62 Q700 120 710 176 L694 176 Q686 120 694 62Z");
    wash(curt, "#e0a43e", 0.55);
    box(g, -4, 262, 560, 340, "#c9c2b0", 0.45, PS * 1.1);
    box(g, -4, 250, 560, 264, "#7a8a95", 0.5, PS);
    pen(g, PS).setAttribute("d", "M120 262 l0 78 M240 262 l0 78 M360 262 l0 78 M480 262 l0 78");
    const sink = shape(g, PS);
    setD(sink, "M300 252 L380 252 L372 262 L308 262Z");
    wash(sink, "#b8bcc6", 0.7);
    pen(g, PS * 1.2).setAttribute("d", "M340 252 l0 -14 q8 0 8 6");
    box(g, 800, 70, 910, 340, "#dfe3e6", 0.65, PS * 1.2);
    pen(g, PS).setAttribute("d", "M800 150 L910 150 M810 100 l0 28 M810 170 l0 40");
    props.push(noteBoard(g, 855, 215, 70, 50, ["NAMES ON MILK!!", "BINS = TUES", "sorry about the pan"]));
    const mg = paint(g, "#c4574f", PD);
    setD(mg, "M880 190 a3 3 0 1 0 0.1 0Z");
    const mg2 = paint(g, "#4c7399", PD);
    setD(mg2, "M822 182 l7 0 l0 6 l-7 0Z");
    label(g, "I \u2665 DIRECT DEBIT", 855, 266, 4.8, 700);
    const slots = { kettle: { x: 60, y: 250 }, toaster: { x: 190, y: 250 }, cat_awake: { x: 855, y: 66, s: 1.1 }, steam: { x: 70, y: 226 }, clock_tea: { x: 600, y: 24, r: 11 }, plant: { x: 760, y: 340, s: 1.2 } };
    const lanes = { far: { y: 345, s: laneS(345, 220) }, mid: { y: 385, s: laneS(385, 220) } };
    const crowd = [{ kind: "walker", lane: "mid", from: 910, to: 40, at: 4, seed: 61, wait: 1 }];
    const gagDefault = ["kettle", "toaster", "cat_awake"];
    if (!o.gags.length) o.gags = gagDefault;
    return finish("kitchen", o, { lanes, horizon: 220, crowd, props, ambience: "kitchen" }, slots);
  }
  function highStreet(o) {
    const R2 = seeded(63);
    const props = [];
    const rainy = o.weather === "rain";
    sky(rainy ? "#c9d3dc" : "#d9e7f1", rainy ? "#e8ebec" : "#fbf7ea", 300);
    props.push(clouds(L.sky));
    groundRect(296, "#d9d4c6", 0.4);
    const g = L.ground;
    box(g, -4, 296, W + 4, 372, "#e6dfd0", 0.35);
    box(g, -4, 372, W + 4, 436, "#8f949c", 0.3);
    let rd = "";
    for (let x = -10; x < W + 40; x += 60) rd += `M${x} 404 l30 0 `;
    pen(g, PS * 1.2, "#f2efe4").setAttribute("d", rd);
    pen(g, PS * 1.2).setAttribute("d", `M-4 372 L${W + 4} 372 M-4 436 L${W + 4} 436`);
    box(g, -4, 436, W + 4, H + 300, "#e6dfd0", 0.35);
    let sl = "";
    for (let x = 0; x < W + 60; x += 70) sl += `M${x} 436 l-10 120 `;
    pen(g, PD * 0.6).setAttribute("d", sl);
    const shops = [{ x0: -80, x1: 230, col: "#c2705a", name: "BOOKS & BEANS", aw: "#4c7399" }, { x0: 230, x1: 470, col: "#8fa59c", name: "UMBRELLAS", aw: "#c4574f" }, { x0: 470, x1: 720, col: "#d9b27a", name: "CHIP SHOP", aw: "#e0a43e" }, { x0: 720, x1: 1060, col: "#9aa7c0", name: "PHONE FIX", aw: "#6f9a8e" }];
    shops.forEach((s, i) => {
      const top = 120 + i % 2 * 14;
      bricks(L.bg, s.x0, s.x1, top, 296, s.col, R2);
      box(L.bg, s.x0 - 4, top - 8, s.x1 + 4, top, "#e6dfd0", 0.3);
      for (let k = 0; k < 3; k++) windowP(L.bg, s.x0 + 40 + k * ((s.x1 - s.x0 - 80) / 2), top + 18, 24, 26);
      box(L.bg, s.x0 + 20, 214, s.x1 - 20, 296, "#b8d0df", 0.5);
      pen(L.bg, PD * 1.2).setAttribute("d", `M${(s.x0 + s.x1) / 2} 214 l0 82 M${s.x0 + 20} 255 l${s.x1 - s.x0 - 40} 0`);
      const aw = shape(L.bg, PS);
      setD(aw, `M${s.x0 + 10} 214 L${s.x1 - 10} 214 L${s.x1 - 2} 196 L${s.x0 + 2} 196Z`);
      wash(aw, s.aw, 0.7);
      let st = "";
      for (let x = s.x0 + 6; x < s.x1 - 4; x += 20) st += `M${x} 196 L${x - 3} 214 `;
      pen(L.bg, PD).setAttribute("d", st);
      box(L.bg, (s.x0 + s.x1) / 2 - 50, 172, (s.x0 + s.x1) / 2 + 50, 192, "#f4efe0", 0.4);
      label(L.bg, s.name, (s.x0 + s.x1) / 2, 187, 11);
    });
    label(L.bg, "Umbrellas: 3 for 1, rain not included", 350, 284, 6, 700);
    [[232, 372], [700, 372], [470, 440]].forEach(([lx, ly]) => lampPost(L.mid, lx, ly, Math.min(2.2 * personH(ly, 215), ly - 30)));
    const slots = { dog: { x: 150, y: 462, s: 1.5, dir: 1 }, sandwich_board: { x: 860, y: 470, text: ["SALE!", "everything", "must go*", "*not stairs"] }, bus: { y: 424, dur: 24 }, pigeon: { x: 600, y: 440, s: 1.1 }, pigeons: { x: 600, y: 444, s: 1.1 } };
    const sortables = [];
    const lanes = { far: { y: 332, s: laneS(332, 215) }, mid: { y: 358, s: laneS(358, 215) } };
    const crowd = [{ kind: "walker", lane: "mid", from: -60, at: 0, seed: 71 }, { kind: "walker", lane: "far", from: W + 60, at: 0.5, seed: 72 }, { kind: "chat", lane: "far", x: 580, dir: 1, seed: 73 }, { kind: "chat", lane: "far", x: 612, dir: -1, seed: 74 }, { kind: "walker", lane: "far", from: 300, to: W + 90, at: 0, seed: 75 }];
    if (!o.gags.length) o.gags = ["dog", "sandwich_board", "bus"];
    if (rainy) props.push(rain(L.air));
    const loc2 = finish("high_street", o, { lanes, horizon: 215, crowd, props, ambience: "street" }, slots);
    return loc2;
  }
  function stubBuilder(name, d) {
    return (o) => {
      const props = [];
      const R2 = seeded(name.length * 13);
      const g = L.bg;
      if (d.kind === "room") {
        box(g, -400, -300, W + 400, 340, d.wall, 0.4);
        groundRect(340, d.floor, 0.45);
        let dd = "";
        for (let x = -40; x < W + 80; x += 62) dd += `M${x} 340 L${x - (x - 480) * 0.4} ${H + 40} `;
        pen(L.ground, PD * 0.7).setAttribute("d", dd);
        pen(g, PS * 1.5).setAttribute("d", `M-4 340 L${W + 4} 340`);
        box(g, -4, 328, W + 4, 340, "#e6dfd0", 0.3);
      } else {
        sky(d.sky || "#d9e7f1");
        props.push(clouds(L.sky));
        groundRect(300, d.floor, 0.4);
        box(L.ground, -4, 300, W + 4, 380, "#e6dfd0", 0.35);
        pen(L.ground, PS).setAttribute("d", `M-4 380 L${W + 4} 380`);
      }
      for (const ft2 of d.features) {
        if (ft2 === "window") windowP(g, 700, 80, 150, 120, 3, 2);
        if (ft2 === "door") doorP(g, 90, 340, 50, 110);
        if (ft2 === "counter") {
          box(g, 120, 250, 840, 346, "#c9a77c", 0.5, PS * 1.2);
          box(g, 110, 240, 850, 254, "#8a6a4a", 0.5);
        }
        if (ft2 === "glass") {
          box(g, 300, 150, 700, 250, "#b8d0df", 0.4);
          pen(g, PD).setAttribute("d", "M400 150 l0 100 M500 150 l0 100 M600 150 l0 100");
        }
        if (ft2 === "shelves") {
          props.push(shelf(g, 20, 300, 340, 4));
          props.push(shelf(g, 660, 940, 340, 4, 9));
        }
        if (ft2 === "desk") {
          box(g, 560, 262, 900, 276, "#8a6a4a", 0.55);
          pen(g, PS * 1.3).setAttribute("d", "M580 276 l0 64 M880 276 l0 64");
        }
        if (ft2 === "bed") {
          box(g, 560, 258, 940, 340, "#9aa7c0", 0.5, PS * 1.2);
          box(g, 560, 236, 640, 262, "#f4efe0", 0.5);
        }
        if (ft2 === "laptop") {
          const lp = shape(g, PS);
          setD(lp, "M640 262 L700 262 L706 226 L646 226Z");
          wash(lp, "#9db7d8", 0.8);
          box(g, 636, 262, 712, 266, "#8a8f98", 0.7);
        }
        if (ft2 === "lamp") {
          pen(g, PS * 1.3).setAttribute("d", "M780 262 L780 228 L800 214");
          const sh = paint(g, "#e0a43e", PS);
          setD(sh, "M794 210 L812 218 L806 230 L788 222Z");
        }
        if (ft2 === "shelter") {
          box(g, 140, 150, 460, 160, "#8a8f98", 0.5);
          pen(g, PS * 1.6).setAttribute("d", "M150 160 L150 380 M450 160 L450 380");
          box(g, 150, 160, 450, 290, "#b8d0df", 0.3);
          box(g, 160, 330, 440, 340, "#c9a77c", 0.5);
          box(g, 577, 130, 583, 380, "#6b6f78", 0.6);
          box(g, 552, 92, 608, 140, "#c4574f", 0.8);
          label(g, "BUS", 580, 112, 9);
          label(g, "STOP", 580, 128, 9);
        }
        if (ft2 === "houses") {
          for (let i = -1; i < 5; i++) {
            const x0 = i * 250 - 10;
            bricks(g, x0, x0 + 240, 110, 300, ["#c2705a", "#b9644f", "#d29a7a", "#a8624f", "#c2705a", "#b9644f"][i + 1], R2);
            windowP(g, x0 + 60, 140, 28, 34);
            windowP(g, x0 + 180, 140, 28, 34);
            doorP(g, x0 + 120, 300, 36, 70, ["#4c7399", "#c4574f", "#6f9a8e", "#e0a43e", "#4c7399", "#c4574f"][i + 1]);
            windowP(g, x0 + 60, 230, 28, 36);
            windowP(g, x0 + 180, 230, 28, 36);
          }
        }
        if (ft2 === "doorstep") {
          bricks(g, -4, W + 4, 60, 300, "#c2705a", R2);
          doorP(g, 480, 330, 130, 250, "#4c7399");
          box(g, 420, 330, 540, 344, "#e6dfd0", 0.3);
          const pb = paint(g, "#c4574f", PS);
          setD(pb, rectD(740, 250, 780, 340));
          wash(pb, "#c4574f", 0.8);
          pen(g, PS).setAttribute("d", "M748 275 l24 0");
          box(g, 440, 340, 520, 352, "#b99f84", 0.5);
          label(g, "Welcome (probably)", 480, 349, 6, 700);
        }
        if (ft2 === "banners") {
          ["#4c7399", "#e6853a", "#6f9a8e", "#c4574f"].forEach((c, i) => {
            const bn = paint(g, c, PS);
            setD(bn, `M${100 + i * 220} 20 l80 0 l0 120 l-40 -16 l-40 16Z`);
            wash(bn, c, 0.7);
            label(g, ["CAREERS", "JOBS", "PLACEMENTS", "HIRING"][i], 140 + i * 220, 70, 11, 700, "#fff");
          });
        }
        if (ft2 === "stalls") {
          [160, 480, 800].forEach((x, i) => {
            box(g, x - 90, 250, x + 90, 340, ["#e0a43e", "#6f9a8e", "#7a6aa8"][i], 0.6, PS * 1.2);
            box(g, x - 100, 228, x + 100, 250, ["#c4574f", "#4c7399", "#e6853a"][i], 0.7);
            label(g, ["CAREERS", "FREE PENS", "GRAD JOBS"][i], x, 244, 11, 700);
          });
        }
        if (ft2 === "ticket") {
          box(g, 870, 190, 920, 290, "#4c7399", 0.7);
          label(g, "TAKE A", 895, 215, 6, 700, "#fff");
          label(g, "TICKET", 895, 224, 6, 700, "#fff");
        }
        if (ft2 === "pillars") {
          [100, 330, 630, 860].forEach((x) => {
            box(g, x - 16, 60, x + 16, 340, "#e6dfd0", 0.5, PS * 1.2);
          });
          box(g, -4, 40, W + 4, 62, "#d9d2c0", 0.5);
        }
        if (ft2 === "menu") {
          box(g, 120, 80, 340, 170, "#26302c", 0.85, PS * 1.2);
          label(g, "MENU", 230, 104, 12, 700, "#f4efe0");
          label(g, "Soup of the day:", 230, 128, 7.5, 700, "#f4efe0");
          label(g, "ask nicely", 230, 140, 7.5, 700, "#f4efe0");
        }
        if (ft2 === "sign") box(g, 400, 36, 560, 70, "#f4efe0", 0.4), label(g, d.sign || "", 480, 60, 12);
        if (ft2 === "terrace") {
          bricks(g, -70, W + 70, 30, 330, "#c2705a", R2);
          box(g, -70, 30, W + 70, 40, "#e6dfd0", 0.3);
          [150, 810].forEach((x) => {
            windowP(g, x, 70, 52, 62, 2, 3);
            windowP(g, x, 200, 52, 62, 2, 3);
          });
          windowP(g, 480, 64, 52, 62, 2, 3);
          pen(g, PS * 1.8).setAttribute("d", "M900 30 L900 330 M906 30 L906 330");
          doorP(g, 480, 330, 96, 196, "#3f6f9a");
          box(g, 450, 170, 510, 228, "#dfe9ee", 0.6, PS);
          let fr = "";
          for (let i = 0; i < 6; i++) fr += `M${454 + i * 10} 172 l${i % 2 ? 4 : -4} 54 `;
          pen(g, PD * 0.6).setAttribute("d", fr);
          box(g, 432, 124, 528, 148, "#c9ccd2", 0.5, PS);
          T(g, "14", 480, 143, 15);
          const lb = shape(g, PS);
          setD(lb, rectD(462, 252, 498, 262));
          lb.setAttribute("fill", "#2d303b");
          pen(g, PD).setAttribute("d", "M464 257 l32 0");
          box(g, 410, 330, 550, 344, "#e6dfd0", 0.3);
        }
        if (ft2 === "hallway") {
          box(g, -400, -300, W + 400, 340, "#e8dcc8", 0.45);
          let wp = "";
          for (let x = -40; x < W + 60; x += 38) wp += `M${x} 0 L${x} 335 `;
          pen(g, PD * 0.5, "#c9b99a").setAttribute("d", wp);
          box(g, -4, 326, W + 4, 342, "#e6dfd0", 0.3);
          box(g, 410, 30, 550, 338, "#3f6f9a", 0.6, PS * 1.5);
          box(g, 436, 80, 524, 214, "#dfe9ee", 0.7, PS);
          let fr = "";
          for (let i = 0; i < 9; i++) fr += `M${440 + i * 10} 82 l${i % 2 ? 4 : -4} 130 `;
          pen(g, PD * 0.6).setAttribute("d", fr);
          pen(g, PS * 1.2).setAttribute("d", "M560 150 l30 0 M560 150 q8 -8 16 0");
          const ch = pen(g, PS * 1.4);
          setD(ch, "M538 150 q10 -2 14 8 q4 -14 14 -8");
          el("circle", { cx: 480, cy: 250, r: 3, fill: "#c9a24a" }, g);
          [90, 150, 210].forEach((x, i) => {
            pen(g, PS * 1.3).setAttribute("d", `M${x} 130 l0 10`);
            const c = paint(g, ["#c4574f", "#4c7399", "#e0a43e"][i], PS);
            setD(c, `M${x - 14} 140 L${x + 14} 140 L${x + 18} 250 L${x - 18} 250Z`);
            wash(c, ["#c4574f", "#4c7399", "#e0a43e"][i], 0.7);
          });
          box(g, 30, 300, 270, 340, "#8a6a4a", 0.5);
          box(g, 700, 190, 900, 330, "#d9d6cc", 0.5);
          let rd = "";
          for (let x = 706; x < 900; x += 14) rd += `M${x} 196 l0 128 `;
          pen(g, PD).setAttribute("d", rd);
        }
        if (ft2 === "sofa") {
          box(g, 40, 210, 400, 330, "#7a8aa8", 0.7, PS * 1.3);
          box(g, 20, 250, 70, 335, "#6a7a98", 0.7);
          box(g, 370, 250, 420, 335, "#6a7a98", 0.7);
          let cu = "";
          for (let x = 120; x < 380; x += 90) cu += `M${x} 250 l0 80 `;
          pen(g, PD).setAttribute("d", cu);
          const rg = el("ellipse", { cx: 480, cy: 410, rx: 300, ry: 38, fill: "#c9b3a0", stroke: "#1c1c1c", "stroke-width": PS }, L.ground);
          wash(rg, "#b9654f", 0.4);
        }
        if (ft2 === "whiteboard") {
          box(g, 540, 50, 900, 232, "#f8f6ee", 0.2, PS * 1.5);
          box(g, 536, 232, 904, 238, "#8a8f98", 0.6);
          T(g, "CAN'T", 720, 82, 22, "#c4574f");
          pen(g, PS * 1.2, "#c4574f").setAttribute("d", "M672 92 l96 0");
          for (let i = 0; i < 5; i++) {
            const cx = 580 + i * 70;
            box(g, cx - 28, 110, cx + 28, 210, "#fffdf4", 0.3, PD * 1.4);
          }
          const ic = pen(g, PS * 1.1);
          setD(ic, "M566 168 l28 0 l0 22 l-28 0Z M572 168 l0 -6 l16 0 l0 6 M636 130 l0 36 M636 176 l0 0 M698 150 q14 -18 28 0 q0 14 -14 14 q-14 0 -14 -14 M770 138 l28 0 l0 28 l-28 0Z M776 174 l16 0 M836 146 l24 0 l0 20 l-24 0Z M840 150 l16 12");
        }
        if (ft2 === "tvunit") {
          box(g, 660, 270, 850, 336, "#8a6a4a", 0.55, PS);
        }
        if (ft2 === "aisle") {
          box(g, -400, -300, W + 400, 340, "#eef0ea", 0.5);
          for (let x = 60; x < W; x += 180) {
            box(g, x - 30, 6, x + 30, 16, "#fffbec", 0.2, PD);
          }
          [[-20, 150, 40, 330], [330, 630, 80, 300]].forEach(([x0, x1, yT, yB], rI) => {
            box(g, x0, yT, x1, yB, "#d9d4c6", 0.4, PS * 1.2);
            for (let r = 0; r < 4; r++) {
              const ry = yT + 14 + r * ((yB - yT - 20) / 4);
              pen(g, PS).setAttribute("d", `M${x0} ${ry + 38} L${x1} ${ry + 38}`);
              const cols = ["#c4574f", "#4c7399", "#8a9a62", "#e0a43e", "#7a6aa8", "#6f9a8e", "#d27a3a"];
              for (let x = x0 + 4; x < x1 - 8; x += 16) {
                const c = cols[Math.floor(R2(0, 6.99))], h = R2(18, 34);
                const bx = paint(g, c, PD * 1.1);
                setD(bx, rectD(x, ry + 38 - h, x + 12, ry + 38));
                wash(bx, c, 0.65);
              }
            }
          });
          [[-20, 150], [330, 630]].forEach(([x0, x1], k) => {
            for (let x = x0 + 10; x < x1; x += 52) {
              const tg = paint(g, "#fff1a8", PD);
              setD(tg, rectD(x, 108 + k * 4, x + 20, 116 + k * 4));
            }
          });
          box(g, 700, 60, 940, 330, "#cfe3ea", 0.5, PS * 1.2);
          for (let x = 760; x < 940; x += 60) pen(g, PS).setAttribute("d", `M${x} 60 l0 270`);
          T(g, "AISLE 7: BEANS & REGRET", 480, 28, 9, "#c4574f");
          pen(g, PD).setAttribute("d", "M470 14 l0 6 M520 14 l0 6");
          let ck = "";
          for (let i = 0; i < 20; i++) ck += `M${i * 50 - 60} 340 L${i * 50 - 60 - (i * 50 - 60 - 480) * 0.5} ${H + 40} `;
          pen(L.ground, PD * 0.6).setAttribute("d", ck);
        }
        if (ft2 === "pond") {
          const pd = el("ellipse", { cx: 760, cy: 360, rx: 120, ry: 26, fill: "#bcd6e4", stroke: "#1c1c1c", "stroke-width": PS }, L.ground);
          pen(L.ground, PD).setAttribute("d", "M700 360 q10 -4 20 0 M780 366 q10 -4 20 0");
        }
        if (ft2 === "parktrees") {
          [60, 330, 560, 900].forEach((x, i) => props.push(tree(L.mid, x, 330, 170 - i % 2 * 22, 62 - i % 2 * 10, 5 + i)));
          const pt_ = shape(L.ground, PS);
          setD(pt_, `M400 330 L470 330 L720 ${H + 40} L260 ${H + 40}Z`);
          wash(pt_, "#efe8d8", 0.3);
          bench(L.mid, 160, 400, -1);
          const hd = shape(g, PS);
          setD(hd, `M-70 330 ${Array.from({ length: 72 }, (_, i) => `q7 -11 14 0`).join(" ")} L${W + 70} 342 L-70 342Z`);
          wash(hd, "#8db279", 0.5);
        }
        if (ft2 === "bin") {
          const bn = paint(L.mid, "#5a6d5a", PS * 1.2);
          setD(bn, "M40 470 L50 410 L92 410 L102 470Z");
          wash(bn, "#5a6d5a", 0.7);
          box(L.mid, 44, 402, 98, 410, "#4a5b4a", 0.8);
          pen(L.mid, PD).setAttribute("d", "M52 420 l-2 40 M71 420 l0 40 M90 420 l2 40");
          label(L.mid, "BIN", 71, 442, 11);
        }
        if (ft2 === "moon") {
          const mn = el("circle", { cx: 120, cy: 90, r: 26, fill: "#f6f1d8", stroke: "#1c1c1c", "stroke-width": PS }, g);
          box(g, 70, 40, 180, 150, "#2f3a62", 0.9, PS * 1.5);
          el("circle", { cx: 140, cy: 84, r: 16, fill: "#f6f1d8", stroke: "#1c1c1c", "stroke-width": 0.8 }, g);
          pen(g, PS * 1.5).setAttribute("d", "M125 40 l0 110 M70 95 l110 0");
        }
        if (ft2 === "office_counter") {
          box(g, -40, 250, W + 40, 344, "#c9a77c", 0.5, PS * 1.3);
          box(g, -50, 238, W + 50, 254, "#8a6a4a", 0.55);
          for (let k = 0; k < 3; k++) {
            const x0 = 70 + k * 300;
            box(g, x0, 130, x0 + 220, 238, "#bcd6e4", 0.35, PS * 1.2);
            box(g, x0 + 80, 232, x0 + 140, 240, "#2d303b", 0.8);
            T(g, ["ENQUIRIES", "PAYMENTS", "HELP DESK"][k], x0 + 110, 120, 10);
          }
          pen(g, PS).setAttribute("d", "M150 254 l0 90 M450 254 l0 90 M750 254 l0 90");
          for (let x = 40; x < 420; x += 62) {
            box(g, x, 306, x + 40, 316, "#4c7399", 0.7);
            pen(g, PS * 1.3).setAttribute("d", `M${x + 6} 316 l0 22 M${x + 34} 316 l0 22`);
          }
        }
        if (ft2 === "vault") {
          const vd = el("circle", { cx: 850, cy: 190, r: 70, fill: "#cfd3d8", stroke: "#1c1c1c", "stroke-width": PS * 1.5 }, g);
          el("circle", { cx: 850, cy: 190, r: 50, fill: "none", stroke: "#1c1c1c", "stroke-width": PS }, g);
          let sp = "";
          for (let i = 0; i < 6; i++) {
            const a = i / 6 * Math.PI * 2;
            sp += `M850 190 L${f(850 + 40 * Math.cos(a))} ${f(190 + 40 * Math.sin(a))} `;
          }
          pen(g, PS * 1.2).setAttribute("d", sp);
          el("circle", { cx: 850, cy: 190, r: 8, fill: "#c9a24a", stroke: "#1c1c1c", "stroke-width": 0.8 }, g);
        }
        if (ft2 === "poster") {
          box(g, 780, 70, 860, 150, "#c9e7c0", 0.7);
          label(g, "Hang in there,", 820, 120, 5.4, 700);
          label(g, "exam week", 820, 128, 5.4, 700);
        }
      }
      const horizon = d.horizon ?? (d.kind === "room" ? 240 : 215);
      const lanes = d.kind === "room" ? mkLanes(horizon, 372, 408) : mkLanes(horizon, 336, 366);
      const crowd = d.kind === "street" ? [{ kind: "walker", lane: "mid", from: -60, at: 0, seed: 91 }, { kind: "walker", lane: "far", from: W + 60, at: 0.4, seed: 92 }] : [];
      if (!o.gags.length) o.gags = d.defaultGags;
      return finish(name, o, { lanes, horizon, crowd, props, ambience: d.amb, seats: d.features.includes("parktrees") ? [160] : void 0 }, d.slots, true);
    };
  }
  var LOCATIONS = {
    campus_quad: campus,
    lecture_hall: lecture,
    kitchen,
    high_street: highStreet,
    student_house: stubBuilder("student_house", { kind: "room", wall: "#e3d6b8", floor: "#b8a07c", features: ["window", "sofa", "whiteboard", "tvunit"], slots: { basket_cat: { x: 470, y: 340 }, tv_static: { x: 755, y: 276 }, pizza_tower: { x: 450, y: 400 } }, amb: "room", defaultGags: ["basket_cat", "tv_static", "pizza_tower"] }),
    student_house_street: stubBuilder("student_house_street", { kind: "street", wall: "", floor: "#cfe4b4", features: ["houses"], slots: { pigeon: { x: 700, y: 420, s: 1 }, dog: { x: 200, y: 450, s: 1.4 }, sandwich_board: { x: 860, y: 470 } }, amb: "street", defaultGags: ["pigeon", "dog", "sandwich_board"] }),
    council_office: stubBuilder("council_office", { kind: "room", wall: "#dfe6e8", floor: "#aab3b8", features: ["office_counter", "ticket"], slots: { plant_label: { x: 880, y: 340 }, clock_tea: { x: 480, y: 66, r: 16 }, forms_stack: { x: 330, y: 238 }, number_display: { x: 480, y: 28 } }, amb: "office", defaultGags: ["plant_label", "clock_tea", "forms_stack"] }),
    library: stubBuilder("library", { kind: "room", wall: "#e8dcc2", floor: "#b8a07c", features: ["shelves", "window", "desk"], slots: { banana_mark: { x: 300, y: 300 }, plant: { x: 480, y: 340, s: 1.2 }, cat: { x: 800, y: 276 } }, amb: "library", defaultGags: ["plant", "banana_mark", "cat"] }),
    job_fair: stubBuilder("job_fair", { kind: "room", wall: "#e8e2d2", floor: "#b8b0a0", features: ["banners", "stalls"], slots: { plant: { x: 40, y: 340, s: 1.2 }, pigeon: { x: 900, y: 440, s: 1 }, party_hat: { x: 480, y: 232 } }, amb: "hall", defaultGags: ["plant", "pigeon", "party_hat"] }),
    cafe_workplace: stubBuilder("cafe_workplace", { kind: "room", wall: "#ead9bd", floor: "#9a7c5c", features: ["counter", "menu", "window"], slots: { steam: { x: 500, y: 238 }, plant: { x: 60, y: 340, s: 1.2 }, party_hat: { x: 700, y: 238 } }, amb: "cafe", defaultGags: ["steam", "plant", "party_hat"] }),
    bus_stop: stubBuilder("bus_stop", { kind: "street", wall: "", floor: "#cdd2d6", sky: "#c9d3dc", features: ["shelter"], slots: { timetable: { x: 300, y: 250 }, bus_cycle: { y: 410, stop: 380 }, pigeon: { x: 700, y: 440, s: 1.1 }, umbrella: { x: 470, y: 250, w: 170 } }, amb: "street", defaultGags: ["timetable", "bus_cycle", "pigeon"] }),
    bedroom_laptop: stubBuilder("bedroom_laptop", { kind: "room", wall: "#c9d0e0", floor: "#8a7a68", features: ["moon", "bed", "desk", "laptop", "lamp"], slots: { sock_lamp: { x: 798, y: 224 }, cat_poster: { x: 320, y: 110 }, laundry_pile: { x: 460, y: 346 } }, amb: "night_room", defaultGags: ["sock_lamp", "cat_poster", "laundry_pile"] }),
    park: stubBuilder("park", { kind: "street", wall: "", floor: "#cfe4b4", sky: "#d9e7f1", horizon: 215, features: ["parktrees", "pond", "bin"], slots: { duck: { x: 760, y: 362 }, squirrel: { x: 560, y: 505, s: 1.5 }, crisp_packet: { x: 520, y: 500 }, kite_tree: { x: 330, y: 120 } }, amb: "outdoor", defaultGags: ["duck", "squirrel", "kite_tree"] }),
    supermarket: stubBuilder("supermarket", { kind: "room", wall: "#eef0ea", floor: "#cfd3cf", horizon: 230, features: ["aisle"], slots: { onion_trolley: { x: 850, y: 470 }, reduced_sticker: { x: 480, y: 214 }, wet_floor: { x: 220, y: 372 } }, amb: "office", defaultGags: ["onion_trolley", "reduced_sticker", "wet_floor"] }),
    bank: stubBuilder("bank", { kind: "room", wall: "#e3e6df", floor: "#a9afa0", features: ["pillars", "counter", "glass", "ticket", "vault"], slots: { fishbowl: { x: 150, y: 150 }, plant: { x: 60, y: 340, s: 1.4 }, party_hat: { x: 895, y: 188 } }, amb: "office", defaultGags: ["fishbowl", "plant", "party_hat"] }),
    doorstep: stubBuilder("doorstep", { kind: "street", wall: "", floor: "#d9d4c6", features: ["terrace"], slots: { letterbox_pigeon: { x: 480, y: 252, s: 0.5 }, doormat: { x: 480, y: 356 }, cat_window: { x: 150, y: 128, s: 0.6 } }, amb: "street", defaultGags: ["letterbox_pigeon", "doormat", "cat_window"] }),
    doorstep_inside: stubBuilder("doorstep_inside", { kind: "room", wall: "#e8dcc8", floor: "#9a8468", features: ["hallway"], slots: { frosted_shadow: { x: 480, y: 120 }, shoe_lonely: { x: 100, y: 345 }, post_pile: { x: 430, y: 372 } }, amb: "room", defaultGags: ["frosted_shadow", "shoe_lonely", "post_pile"] })
  };
  LOCATIONS.post_box_doorstep = LOCATIONS.doorstep;
  LOCATIONS.student_house_street = LOCATIONS.student_house_street;
  var OUTDOOR = ["bus_stop", "campus_quad", "high_street", "park", "student_house_street"];

  // src/collage.ts
  var INK = "#151311";
  var PAL = { red: "#C8302B", blue: "#2343A8", yellow: "#E9B43A", cream: "#F3EEE4", ink: INK, green: "#3a8f5c", pink: "#e98fa0" };
  var TILE_COL = [["#F3EEE4", INK], ["#C8302B", "#F3EEE4"], ["#2343A8", "#F3EEE4"], ["#E9B43A", INK], ["#151311", "#F3EEE4"], ["#D9D5CE", INK], ["#F3EEE4", "#C8302B"], ["#e98fa0", INK]];
  var TILE_FONT = ['"Liberation Serif","DejaVu Serif",Georgia,serif', '"Liberation Sans","DejaVu Sans",Arial,sans-serif', '"Liberation Mono","DejaVu Sans Mono","Courier New",monospace', '"DejaVu Serif",Georgia,serif', 'Kalam,"Comic Sans MS",cursive'];
  var prog = (t, t0, d) => clamp((t - t0) / d, 0, 1);
  var cid = 0;
  var shared = false;
  function tornPath(w, h, seed, amp = 3, step = 30) {
    const R2 = seeded(seed), pts = [], per = [[-w / 2, -h / 2, w / 2, -h / 2], [w / 2, -h / 2, w / 2, h / 2], [w / 2, h / 2, -w / 2, h / 2], [-w / 2, h / 2, -w / 2, -h / 2]];
    per.forEach(([x0, y0, x1, y1], si) => {
      const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(len / step));
      const nx = si === 0 ? [0, -1] : si === 1 ? [1, 0] : si === 2 ? [0, 1] : [-1, 0];
      for (let i = 0; i < n; i++) {
        const u = i / n + R2(-0.15, 0.15) / n * (i ? 1 : 0), k = R2(-amp, amp);
        pts.push([lerp(x0, x1, u) + nx[0] * k, lerp(y0, y1, u) + nx[1] * k]);
      }
    });
    return "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z";
  }
  function shareDefs() {
    if (shared) return;
    shared = true;
    const mk2 = (tag, a, p = defs) => el(tag, a, p);
    const cr = mk2("filter", { id: "cg-crumple", x: 0, y: 0, width: W, height: H, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
    mk2("feTurbulence", { type: "fractalNoise", baseFrequency: "0.006 0.009", numOctaves: 4, seed: 9, result: "n" }, cr);
    const dl = mk2("feDiffuseLighting", { in: "n", surfaceScale: 7, diffuseConstant: 1.05, "lighting-color": "#fff", result: "l" }, cr);
    mk2("feDistantLight", { azimuth: 235, elevation: 46 }, dl);
    mk2("feColorMatrix", { in: "l", type: "matrix", values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.5 0 0 0 1.25" }, cr);
    const gr = mk2("filter", { id: "cg-grain", x: 0, y: 0, width: W, height: H, filterUnits: "userSpaceOnUse" });
    mk2("feTurbulence", { type: "fractalNoise", baseFrequency: 0.85, numOctaves: 2, seed: 4 }, gr);
    mk2("feColorMatrix", { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.38 0" }, gr);
    const sh = mk2("filter", { id: "cg-shadow", x: "-20%", y: "-20%", width: "140%", height: "140%" });
    mk2("feDropShadow", { dx: 3, dy: 5, stdDeviation: 4, "flood-color": "#000", "flood-opacity": 0.38 }, sh);
    const gy = mk2("filter", { id: "cg-gray", "color-interpolation-filters": "sRGB" });
    mk2("feColorMatrix", { type: "saturate", values: 0 }, gy);
    const ct = mk2("feComponentTransfer", {}, gy);
    mk2("feFuncR", { type: "linear", slope: 1.3, intercept: -0.02 }, ct);
    mk2("feFuncG", { type: "linear", slope: 1.3, intercept: -0.02 }, ct);
    mk2("feFuncB", { type: "linear", slope: 1.3, intercept: -0.02 }, ct);
    const th = mk2("filter", { id: "cg-thr", "color-interpolation-filters": "sRGB" });
    const t2 = mk2("feComponentTransfer", {}, th);
    for (const c of ["feFuncR", "feFuncG", "feFuncB"]) mk2(c, { type: "linear", slope: 14, intercept: -13.6 }, t2);
    mk2("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0 0.07  -1 0 0 0 1" }, th);
    const rg = mk2("radialGradient", { id: "cg-dotg", cx: 0.5, cy: 0.5, r: 0.7071 });
    mk2("stop", { offset: 0, "stop-color": "#000" }, rg);
    mk2("stop", { offset: 1, "stop-color": "#fff" }, rg);
    const pt3 = mk2("pattern", { id: "cg-dots", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    mk2("rect", { width: 6, height: 6, fill: "url(#cg-dotg)" }, pt3);
    const sg = mk2("linearGradient", { id: "cg-edge", x1: 0, x2: 1, y1: 0, y2: 0 });
    mk2("stop", { offset: 0, "stop-color": "#000", "stop-opacity": 0 }, sg);
    mk2("stop", { offset: 1, "stop-color": "#000", "stop-opacity": 0.4 }, sg);
  }
  var collageDefs = shareDefs;
  function toneImage(p, href, w, h, tone, tint, clip) {
    shareDefs();
    const g = el("g", clip ? { "clip-path": `url(#${clip})` } : {}, p);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill: tint }, g);
    if (tone === "halftone") {
      const hg = el("g", { filter: "url(#cg-thr)" }, g);
      const im = el("image", { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: "xMidYMid slice", filter: "url(#cg-gray)" }, hg);
      im.setAttribute("href", href);
      el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill: "url(#cg-dots)", style: "mix-blend-mode:plus-lighter" }, hg);
    } else {
      const im = el("image", { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: "xMidYMid slice", filter: tone === "duotone" ? "url(#cg-gray)" : "" }, g);
      im.setAttribute("href", href);
      if (tone === "duotone") {
        im.style.mixBlendMode = "multiply";
      }
    }
    return g;
  }
  var doodle = (p, kind, x, y, s, col, rot) => {
    const g = el("g", { transform: `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})`, fill: "none", stroke: col, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
    const d = {
      spark: "M0 -22 L5 -6 L22 0 L5 6 L0 22 L-5 6 L-22 0 L-5 -6Z",
      star: "M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 10 L-14 19 L-9 3 L-22 -7 L-6 -7Z",
      arrow: "M-24 8 Q-4 -22 22 -6 M10 -18 L23 -5 L8 4",
      spiral: "M0 0 Q6 -2 6 4 Q4 12 -6 10 Q-16 6 -12 -6 Q-4 -20 12 -14 Q26 -6 22 10",
      loop: "M-26 6 Q-14 -18 0 -4 Q14 14 24 -8 M-8 -10 Q4 -22 10 -8",
      cross: "M-14 -14 L14 14 M14 -14 L-14 14",
      under: "M-26 4 Q-12 -4 0 4 T26 4 M-22 12 Q-8 6 4 12 T26 10",
      circle: "M-20 0 Q-22 -22 4 -22 Q26 -18 22 4 Q18 24 -6 22 Q-26 18 -22 -6"
    };
    el("path", { d: d[kind] || d.spark }, g);
    return g;
  };
  function buildCollage(b) {
    shareDefs();
    const id = ++cid, seed = Math.round(b.t * 100) + 31 * id, R2 = seeded(seed);
    const wrap = el("g", { opacity: 0 }, uiCollage);
    const root = el("g", {}, wrap);
    const dir = b.out === "left" ? -1 : 1, base = b.paper || "#e9e4d8";
    const gw = W + 40, gh = H + 40;
    const edge = tornPath(gw, gh, seed + 3, 5, 14), gp = tornPath(gw - 8, gh - 8, seed + 5, 3, 16);
    const ground = el("g", { transform: `translate(${W / 2} ${H / 2})` }, root);
    el("path", { d: edge, fill: "#fbfaf5" }, ground);
    el("path", { d: gp, fill: base }, ground);
    const tex = el("g", { "clip-path": `url(#cgc${id})` }, root);
    el("clipPath", { id: "cgc" + id }, defs).appendChild(el("path", { d: gp, transform: `translate(${W / 2} ${H / 2})` }));
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#000", filter: "url(#cg-crumple)", opacity: 0.5 }, tex);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#000", filter: "url(#cg-grain)", opacity: 0.35 }, tex);
    const parts = [];
    const add = (kind, t, rot = 0) => {
      const g = el("g", {}, root);
      parts.push({ g, t, kind, rot });
      return g;
    };
    const its = (b.items || []).map((it, i) => ({ ...it }));
    const dflt = [[480, 235, 400], [190, 190, 230], [775, 200, 230], [210, 365, 200], [760, 370, 210]];
    its.forEach((it, i) => {
      const d = dflt[i % dflt.length];
      it.x = it.x ?? d[0];
      it.y = it.y ?? d[1];
      it.w = it.w ?? d[2];
      it.rot = it.rot ?? R2(-7, 7);
      it.t = it.t ?? b.t + 0.05 + i * 0.16;
    });
    const hero = its[0] || { x: 480, y: 235, w: 300 };
    if (b.shape && b.shape !== "none") {
      const g = add("shape", b.t + 0.04, 0);
      const col = b.shapeColor || PAL.red, r = b.shapeR ?? Math.max(120, hero.w * 0.55);
      if (b.shape === "half") el("path", { d: `M${f(hero.x - r)} ${f(hero.y + r * 0.55)} A${r} ${r} 0 0 1 ${f(hero.x + r)} ${f(hero.y + r * 0.55)}Z`, fill: col }, g);
      else el("circle", { cx: hero.x + 24, cy: hero.y + 14, r, fill: col }, g);
    }
    if (b.doodles || b.grid) {
      const g = add("grid", b.t + 0.05, 0);
      const gx = 520, gy = 40, gw2 = 400, gh2 = 300, st = 36;
      let d = "";
      for (let x = 0; x <= gw2; x += st) d += `M${gx + x + R2(-0.8, 0.8)} ${gy}V${gy + gh2}`;
      for (let y = 0; y <= gh2; y += st) d += `M${gx} ${gy + y + R2(-0.8, 0.8)}H${gx + gw2}`;
      el("path", { d, stroke: "#3b3b3b", "stroke-width": 0.9, opacity: 0.32, fill: "none", transform: `rotate(-3 ${gx} ${gy})` }, g);
    }
    if (b.doodles || b.news) {
      const g = add("news", b.t + 0.08, 0), nx = 80, ny = 330, nw = 210, nh = 120;
      const ng = el("g", { transform: `translate(${nx} ${ny}) rotate(-5)` }, g);
      el("path", { d: tornPath(nw, nh, seed + 12, 3.5, 9), fill: "#e2dccb", transform: `translate(${nw / 2} ${nh / 2})`, filter: "url(#cg-shadow)" }, ng);
      const h = el("text", { x: 14, y: 30, "font-size": 24, "font-family": TILE_FONT[0], "font-weight": 900, fill: INK }, ng);
      h.textContent = b.news || "EXTRA! EXTRA!";
      for (let i = 0; i < 6; i++) el("rect", { x: 14, y: 44 + i * 11.5, width: (i % 3 === 2 ? 110 : 180) - R2(0, 20), height: 4.5, fill: "#444", opacity: 0.55 }, ng);
    }
    const itG = [];
    its.forEach((it, i) => {
      const g = add("sticker", it.t, it.rot), asp = (it.ih || 3) / (it.iw || 4), maxH = it.maxH ?? 340, w = Math.min(it.w, maxH / asp), h = w * asp, pad = 9, k = `${id}_${i}`;
      const inner = el("g", { filter: "url(#cg-shadow)" }, g);
      el("path", { d: tornPath(w + pad * 2, h + pad * 2, seed + 40 + i, 3.5, 44), fill: "#fff" }, inner);
      el("clipPath", { id: "cgi" + k }, defs).appendChild(el("path", { d: tornPath(w, h, seed + 60 + i, 1.5, 70) }));
      const href = it.img || `img/${it.src}.jpg`;
      const tone = it.tone || b.tone || "";
      if (tone) toneImage(inner, href, w, h, tone, it.tint || PAL.cream, "cgi" + k);
      else {
        const im = el("image", { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#cgi${k})` }, inner);
        im.setAttribute("href", href);
      }
      itG.push({ g, x: it.x, y: it.y, rot: it.rot });
    });
    const word = (b.word || "").toString();
    const tiles = [];
    const wt = b.wordAt ?? b.t + 0.7;
    if (word) {
      const size = b.wordSize ?? 74, adv = size * 0.82, wc = 0.5;
      const letters = word.split("");
      const total = letters.length * adv;
      const x0 = (b.wordX ?? 480) - total / 2 + adv / 2, y0 = b.wordY ?? 372;
      letters.forEach((ch, i) => {
        if (ch === " ") return;
        const [bg2, fg] = TILE_COL[Math.floor(R2(0, TILE_COL.length))], fnt = TILE_FONT[Math.floor(R2(0, TILE_FONT.length))];
        const rot = R2(-9, 9), tw_ = adv * R2(0.92, 1.08), th = size * R2(1, 1.18);
        const g = add("tile", wt + i * 0.09, rot);
        const ii = el("g", { filter: "url(#cg-shadow)" }, g);
        el("path", { d: tornPath(tw_, th, seed + 100 + i, 2.2, 16), fill: bg2 }, ii);
        const tx = el("text", { x: 0, y: size * 0.34, "text-anchor": "middle", "font-size": size * (bg2 === "#151311" ? 0.86 : 0.9), "font-family": fnt, "font-weight": 900, fill: fg }, ii);
        tx.textContent = ch;
        tiles.push({ g, x: x0 + i * adv + R2(-3, 3), y: y0 + R2(-7, 7), rot, t: wt + i * 0.09 });
      });
    }
    const dds = [];
    if (b.doodles) {
      const spots = [["spark", 880, 410, 1.4, PAL.red], ["loop", 70, 80, 1.2, INK], ["star", 905, 70, 1.1, PAL.blue], ["arrow", 330, 480, 1.3, INK], ["under", 640, 485, 1.3, PAL.red], ["circle", 120, 215, 1.3, INK]];
      spots.forEach(([k, x, y, s, c], i) => {
        const g = add("doodle", b.t + 0.3 + i * 0.12, 0);
        doodle(g, k, x, y, s, c, R2(-20, 20));
        dds.push(g);
      });
    }
    if (b.credit) {
      const g = add("credit", b.t + 0.3, 0);
      const tx = el("text", { x: 14, y: 16, "font-size": 9.5, "font-family": TILE_FONT[1], fill: "#555", opacity: 0.9 }, g);
      tx.textContent = `Photos: ${b.credit}`;
    }
    const cx = W / 2, cy = H / 2, tIn = b.t, tOut = b.until - 0.34;
    const update = (t) => {
      const live = t >= tIn - 0.01 && t <= b.until + 0.02;
      wrap.setAttribute("opacity", live ? "1" : "0");
      wrap.style.visibility = live ? "" : "hidden";
      if (!live) return;
      const u = prog(t, tIn, 0.18), s = lerp(1.15, 1, easeOut(u)), v = prog(t, tOut, 0.34), ox = dir * (W + 70) * v * v * (3 - 2 * v) * 1, rr = dir * v * 4;
      root.setAttribute("transform", `translate(${f(cx + ox)} ${f(cy + (1 - easeOut(u)) * 5)}) rotate(${f(rr)}) scale(${f(s)}) translate(${-cx} ${-cy})`);
      for (const p of parts) {
        const a = prog(t, p.t, p.kind === "tile" ? 0.14 : p.kind === "shape" ? 0.25 : 0.22), vis = a > 0;
        p.g.setAttribute("opacity", vis ? "1" : "0");
        if (!vis) continue;
        if (p.kind === "sticker") {
          const it = itG.find((q) => q.g === p.g);
          const e = backOut(a, 2);
          p.g.setAttribute("transform", `translate(${f(it.x)} ${f(it.y)}) rotate(${f(it.rot + (1 - e) * 12)}) scale(${f(0.55 + 0.45 * e)})`);
        } else if (p.kind === "tile") {
          const it = tiles.find((q) => q.g === p.g);
          const e = easeOut(a);
          p.g.setAttribute("transform", `translate(${f(it.x)} ${f(it.y - (1 - e) * 46)}) rotate(${f(it.rot + (1 - e) * 14)}) scale(${f(1 + 0.55 * (1 - e))})`);
        } else if (p.kind === "shape") {
          p.g.setAttribute("transform", `translate(${f(cx)} ${f(cy)}) scale(${f(0.3 + 0.7 * backOut(a, 1.4))}) translate(${-cx} ${-cy})`);
        } else if (p.kind === "doodle") {
          p.g.setAttribute("opacity", f(a));
        }
      }
    };
    return { b, update, t0: b.t, t1: b.until, wrap };
  }

  // src/overlays.ts
  var FONT = 'Kalam, "Patrick Hand", "Comic Sans MS", cursive';
  var INK2 = "#1c1c1c";
  var wob = (w, h, seed, j = 1.6) => {
    const R2 = seeded(seed);
    const c = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [x + R2(-j, j), y + R2(-j, j)]);
    let d = `M${f(c[0][0])} ${f(c[0][1])}`;
    for (let i = 1; i <= 4; i++) {
      const a = c[i - 1], b = c[i % 4];
      d += ` Q${f((a[0] + b[0]) / 2 + R2(-j, j))} ${f((a[1] + b[1]) / 2 + R2(-j, j))} ${f(b[0])} ${f(b[1])}`;
    }
    return d + "Z";
  };
  var text = (p, s, x, y, size, fill = INK2, anchor = "middle", extra = {}) => {
    const t = el("text", { x, y, "font-size": size, "text-anchor": anchor, fill, "font-family": FONT, "font-weight": 700, ...extra }, p);
    t.textContent = s;
    return t;
  };
  var wrapText = (s, max) => {
    const out = [];
    let cur = "";
    for (const w of s.split(/\s+/)) {
      if ((cur + " " + w).trim().length > max && cur) {
        out.push(cur);
        cur = w;
      } else cur = (cur + " " + w).trim();
    }
    if (cur) out.push(cur);
    return out;
  };
  var tw = (s, size) => s.length * size * 0.6;
  var prog2 = (t, t0, d) => clamp((t - t0) / d, 0, 1);
  var uid = 0;
  var paper = (g, w, h, seed, fill = "#fffbec", tape = true) => {
    el("path", { d: wob(w, h, seed), fill: INK2, opacity: 0.12, transform: "translate(3.5 4.5)" }, g);
    el("path", { d: wob(w, h, seed), fill, stroke: INK2, "stroke-width": 1.3, "stroke-linejoin": "round" }, g);
    el("path", { d: wob(w - 3, h - 3, seed + 5, 1.2), fill: "none", stroke: INK2, "stroke-width": 0.5, opacity: 0.5 }, g);
    if (tape) for (const sx of [-1, 1]) el("path", { d: `M${f(sx * w * 0.36 - 14)} ${f(-h / 2 - 4)} L${f(sx * w * 0.36 + 12)} ${f(-h / 2 - 6)} L${f(sx * w * 0.36 + 15)} ${f(-h / 2 + 6)} L${f(sx * w * 0.36 - 11)} ${f(-h / 2 + 8)}Z`, fill: "#ead8a0", stroke: INK2, "stroke-width": 0.5, opacity: 0.85 }, g);
  };
  var clipRev = (g, w, h) => {
    const id = "cl" + uid++;
    const defs2 = g.ownerSVGElement.querySelector("defs");
    const cp = el("clipPath", { id }, defs2);
    const r = el("rect", { x: -w / 2 - 8, y: -h / 2 - 14, width: 0, height: h + 28 }, cp);
    const c = el("g", { "clip-path": `url(#${id})` }, g);
    return { c, set: (u) => r.setAttribute("width", f((w + 16) * u)) };
  };
  var squig = (p, x0, x1, y, col, wd = 2.2) => {
    let d = `M${f(x0)} ${f(y)}`;
    const n = 6, dx = (x1 - x0) / n;
    for (let i = 1; i <= n; i++) d += ` Q${f(x0 + dx * (i - 0.5))} ${f(y + (i % 2 ? 3 : -3))} ${f(x0 + dx * i)} ${f(y)}`;
    return el("path", { d, fill: "none", stroke: col, "stroke-width": wd, "stroke-linecap": "round" }, p);
  };
  var drawn = (n, len = 1) => {
    n.setAttribute("pathLength", "1");
    n.setAttribute("stroke-dasharray", "1");
    n.setAttribute("stroke-dashoffset", "1");
    return (u) => n.setAttribute("stroke-dashoffset", f(1 - u));
  };
  var tick = (p, x, y, s, col = "#3a9a5c") => el("path", { d: `M${f(x - 5 * s)} ${f(y)} L${f(x - 1.5 * s)} ${f(y + 4.5 * s)} L${f(x + 6 * s)} ${f(y - 6 * s)}`, fill: "none", stroke: col, "stroke-width": 3 * Math.max(0.6, s * 0.9), "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
  var cross = (p, x, y, s, col = "#c4574f") => el("path", { d: `M${f(x - 5 * s)} ${f(y - 5 * s)} L${f(x + 5 * s)} ${f(y + 5 * s)} M${f(x + 5 * s)} ${f(y - 5 * s)} L${f(x - 5 * s)} ${f(y + 5 * s)}`, fill: "none", stroke: col, "stroke-width": 3 * Math.max(0.6, s * 0.9), "stroke-linecap": "round" }, p);
  var GB = [[50.07, -5.72], [50.35, -4.2], [50.6, -2.45], [50.72, -1.3], [50.77, 0.28], [51.13, 1.35], [51.4, 1.4], [51.5, 0.6], [51.8, 1.15], [52.45, 1.75], [52.95, 1.3], [52.95, 0.4], [53.3, 0.3], [53.6, 0.1], [54.1, -0.08], [54.5, -0.6], [54.7, -1.2], [55, -1.4], [55.6, -1.65], [56, -2.5], [56, -3.2], [56.4, -2.8], [56.7, -2.45], [57.15, -2.05], [57.65, -1.8], [57.7, -3.3], [58.6, -3], [58.62, -5], [57.9, -5.2], [57.3, -5.7], [56.7, -5.9], [56.4, -5.5], [55.3, -5.7], [55.6, -4.9], [54.63, -4.85], [54.9, -3.5], [54.1, -3.2], [53.8, -3.05], [53.4, -3.1], [53.3, -4.6], [52.8, -4.6], [52.1, -4.7], [51.9, -5.3], [51.6, -4], [51.5, -3.2], [51.7, -2.6], [51.2, -3.3], [51.2, -4.2], [50.8, -4.5], [50.4, -5]];
  var IE = [[51.5, -9.7], [52.2, -10.4], [53.5, -10.1], [54.3, -10], [55.2, -7.4], [55, -6.2], [54.6, -5.6], [53.8, -6.1], [53.3, -6.1], [52.2, -6.4], [51.8, -8.3]];
  var CITIES = { london: [51.5, -0.12], manchester: [53.48, -2.24], birmingham: [52.48, -1.9], edinburgh: [55.95, -3.19], cardiff: [51.48, -3.18], leeds: [53.8, -1.55], glasgow: [55.86, -4.25], belfast: [54.6, -5.93], bristol: [51.45, -2.59] };
  var proj = (lat, lon, k) => [(lon + 11) * k * 0.58, (59 - lat) * k];
  function build(b) {
    const wrap = el("g", { opacity: 0 }, b.type === "tag" ? uiTags : uiCards);
    const inner = el("g", {}, wrap);
    const T2 = b.type;
    const seed = Math.round(b.t * 100) + 7;
    let rect = [0, 0, 0, 0], upd = (t) => {
    }, isText = true, wrapPos = true;
    const at = (cx, cy, w, h) => {
      rect = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
    };
    const X2 = b.x ?? 480, Y = b.y ?? 140;
    const col = b.color || "#fffbec";
    if (T2 === "card") {
      const size = b.size ?? 24;
      const lines2 = wrapText(b.text || "", b.wrap ?? Math.max(14, Math.floor((b.w ?? 300) / (size * 0.52))));
      const hasSub = !!b.sub;
      let subSize = b.subSize ?? size * 1.5;
      if (hasSub) subSize = Math.min(subSize, Math.max(size, (W * 0.5 - 50) / (b.sub.length * 0.6)));
      const contentH = lines2.length * size * 1.22 + (hasSub ? subSize * 1.35 : 0);
      const markW = b.mark ? 44 : 0;
      const fitW = Math.max(...lines2.map((l) => tw(l, size))) + 50, subW = hasSub ? tw(b.sub, subSize) + 50 : 0;
      const w = Math.min(W - 60, Math.max(b.w ?? Math.max(160, Math.min(560, fitW)), subW, Math.min(560, fitW))) + markW;
      ;
      const h = b.h ?? contentH + 34;
      paper(inner, w, h, seed, col);
      const cl = clipRev(inner, w, h);
      lines2.forEach((l, i) => text(cl.c, l, 0, -contentH / 2 + size * 0.95 + i * size * 1.22, size));
      if (hasSub) {
        const sy = -contentH / 2 + lines2.length * size * 1.22 + subSize * 0.95;
        text(cl.c, b.sub, 0, sy, subSize, b.subColor || "#d4552b");
        squig(cl.c, -tw(b.sub, subSize) / 2, tw(b.sub, subSize) / 2, sy + 7, b.subColor || "#d4552b");
      }
      let markRun = null;
      if (b.mark) {
        const mk2 = b.mark === "cross" ? cross(inner, w / 2 - 28, 0, 1.6) : tick(inner, w / 2 - 28, 0, 1.6);
        markRun = drawn(mk2);
      }
      at(X2, Y, w, h);
      upd = (t) => {
        if (markRun) markRun(easeOut(prog2(t, b.markAt ?? b.t + 1.2, 0.4)));
        cl.set(easeOut(prog2(t, b.t + 0.15, b.wipe ?? 0.9)));
        if (b.shake) {
          const a = smooth(b.t + 0.4, b.t + 0.8, t) * (1 - smooth(b.until - 0.5, b.until, t));
          setT(inner, Math.sin(t * 29) * 1.6 * a, Math.sin(t * 37) * 1.2 * a, Math.sin(t * 23) * 0.9 * a);
        } else setT(inner, 0, Math.sin(t * 1.3 + seed) * 1.2, Math.sin(t * 0.9 + seed) * 0.4);
      };
    } else if (T2 === "note") {
      const size = b.size ?? 19;
      const lines2 = wrapText(b.text || "", b.wrap ?? 16);
      const w = b.w ?? Math.max(120, Math.max(...lines2.map((l) => tw(l, size))) + 36), h = b.h ?? lines2.length * size * 1.25 + 30;
      paper(inner, w, h, seed, "#fff1a8");
      const cl = clipRev(inner, w, h);
      lines2.forEach((l, i) => text(cl.c, l, 0, -h / 2 + 26 + i * size * 1.25, size));
      at(X2, Y, w, h);
      upd = (t) => {
        cl.set(easeOut(prog2(t, b.t + 0.1, 0.7)));
        setT(inner, 0, Math.sin(t * 1.2) * 1, Math.sin(t) * 0.5);
      };
    } else if (T2 === "letter") {
      const w = b.w ?? 250, h = b.h ?? 300;
      paper(inner, w, h, seed, "#fffdf4", false);
      el("path", { d: `M${w / 2 - 34} ${-h / 2} l34 0 l0 34Z`, fill: "#e6853a", stroke: INK2, "stroke-width": 0.8 }, inner);
      text(inner, b.head || "CITY COUNCIL", -w / 2 + 20, -h / 2 + 34, 18, INK2, "start");
      pen(inner, 1.4).setAttribute("d", `M${-w / 2 + 20} ${-h / 2 + 44} l${w - 70} 0`);
      const lines2 = b.lines || wrapText(b.text || "", b.wrap ?? 22);
      const cl = clipRev(inner, w, h);
      lines2.forEach((l, i) => text(cl.c, l, -w / 2 + 20, -h / 2 + 78 + i * 24, b.size ?? 16, INK2, "start", { "font-weight": 400 }));
      if (b.sub) text(cl.c, b.sub, 0, h / 2 - 50, b.subSize ?? 40, "#d4552b");
      at(X2, Y, w, h);
      upd = (t) => {
        cl.set(easeOut(prog2(t, b.t + 0.2, 1.1)));
        setT(inner, 0, Math.sin(t * 1.2) * 1.2, (b.rot ?? -2) + Math.sin(t * 0.8) * 0.4 + (b.shake ? Math.sin(t * 31) * 1.2 * smooth(b.t + 0.5, b.t + 0.9, t) : 0));
      };
    } else if (T2 === "list") {
      const items = (b.items || []).map((it) => typeof it === "string" ? { text: it, mark: "tick" } : it);
      const size = b.size ?? 22;
      const stack = b.style === "stack";
      if (stack) {
        const w = b.w ?? 420, rh = size * 2.1, h = items.length * rh + 24;
        const rows = items.map((it, i) => {
          const g = el("g", { opacity: 0 }, inner);
          const y = -h / 2 + 12 + i * rh + rh / 2;
          el("path", { d: wob(w, rh - 8, seed + i, 1.2).replace(/^M/, "M"), fill: ["#fffbec", "#eaf4e0", "#e6eef6", "#f9e8dc"][i % 4], stroke: INK2, "stroke-width": 1.1, transform: `translate(0 ${f(y)})` }, g);
          text(g, it.text, 0, y + size * 0.35, size);
          return { g, y, t: it.t ?? b.t + 0.2 + i * (b.step ?? 0.9) };
        });
        at(X2, Y, w, h);
        upd = (t) => rows.forEach((r) => {
          const u = prog2(t, r.t, 0.45);
          r.g.setAttribute("opacity", f(u > 0 ? 1 : 0));
          r.g.setAttribute("transform", `translate(0 ${f((1 - backOut(u)) * -60)}) rotate(${f((1 - u) * -5)})`);
        });
      } else {
        const rh = size * 1.6, w = b.w ?? Math.max(240, Math.max(...items.map((i) => tw(i.text, size))) + 90), h = items.length * rh + (b.title ? size * 1.8 : 0) + 30;
        paper(inner, w, h, seed, col);
        let y0 = -h / 2 + 22;
        if (b.title) {
          text(inner, b.title, 0, y0 + size * 0.7, size * 1.1);
          squig(inner, -tw(b.title, size) / 2, tw(b.title, size) / 2, y0 + size * 0.95, "#d4552b", 1.8);
          y0 += size * 1.7;
        }
        const marks = items.map((it, i) => {
          const y = y0 + i * rh + rh * 0.6;
          const row = el("g", {}, inner);
          text(row, it.text, -w / 2 + 52, y, size, INK2, "start");
          el("rect", { x: -w / 2 + 16, y: y - size * 0.8, width: size * 0.9, height: size * 0.9, fill: "none", stroke: INK2, "stroke-width": 1.3, rx: 2 }, row);
          const m = it.mark === "cross" ? cross(row, -w / 2 + 16 + size * 0.45, y - size * 0.35, size / 18) : it.mark === "none" ? null : tick(row, -w / 2 + 16 + size * 0.45, y - size * 0.3, size / 18);
          return { m, run: m ? drawn(m) : null, t: it.t ?? b.t + 0.7 + i * (b.step ?? 0.7), row, t0: b.t + 0.25 + i * 0.12 };
        });
        at(X2, Y, w, h);
        upd = (t) => marks.forEach((m) => {
          m.row.setAttribute("opacity", f(prog2(t, m.t0, 0.3)));
          if (m.run) m.run(easeOut(prog2(t, m.t, 0.4)));
        });
      }
    } else if (T2 === "stamp") {
      const size = b.size ?? 34, w = (b.text || "STAMP").length * size * 0.7 + 36, h = size * 1.5;
      const c = b.color || "#c4574f";
      isText = false;
      if (b.round) {
        const r = Math.max(w, h) * 0.5;
        el("circle", { r, fill: "none", stroke: c, "stroke-width": 4 }, inner);
        el("circle", { r: r - 7, fill: "none", stroke: c, "stroke-width": 1.4 }, inner);
      } else {
        el("path", { d: wob(w, h, seed, 1.2), fill: "rgba(255,255,255,0.0)", stroke: c, "stroke-width": 4 }, inner);
        el("path", { d: wob(w - 10, h - 10, seed + 1, 1), fill: "none", stroke: c, "stroke-width": 1.2 }, inner);
      }
      text(inner, b.text, 0, size * 0.36, size, c, "middle", { "letter-spacing": size * 0.06 });
      at(X2, Y, w, h);
      upd = (t) => {
        const u = prog2(t, b.t, 0.28);
        const s = lerp(1.4, 1, easeOut(Math.min(1, u)));
        setT(inner, 0, 0, (b.rot ?? -8) * (0.4 + 0.6 * u), s);
      };
    } else if (T2 === "number") {
      const size = b.size ?? 96;
      const from = b.from ?? 0, to = b.to ?? 0, dec = b.dec ?? 0;
      const n = text(inner, "", 0, 0, size, b.color || "#d4552b", "middle", { stroke: INK2, "stroke-width": 1.2, "paint-order": "stroke" });
      const w = tw(`${b.prefix || ""}${to.toFixed(dec)}${b.comma ? ",," : ""}${b.suffix || ""}`, size) + 30, h = size * 1.3;
      if (b.label) text(inner, b.label, 0, size * 0.62, size * 0.28);
      const un = squig(inner, -w / 2 + 10, w / 2 - 10, size * 0.18, "#d4552b", 3);
      {
        const top = -size * 1, bot = b.label ? size * 0.85 : size * 0.3;
        at(X2, Y + (top + bot) / 2, w, bot - top);
      }
      upd = (t) => {
        const u = easeOut(prog2(t, b.t + 0.1, b.count ?? 0.9));
        n.textContent = `${b.prefix ?? ""}${(from + (to - from) * u).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, b.comma ? "," : "")}${b.suffix ?? ""}`;
        setT(inner, 0, 0, b.rot ?? -3, 0.9 + 0.1 * backOut(prog2(t, b.t, 0.4)));
      };
    } else if (T2 === "arrow") {
      isText = false;
      const x2 = b.x2 ?? X2 + 120, y2 = b.y2 ?? Y + 60, cx = (X2 + x2) / 2 + (b.bend ?? -40), cy = (Y + y2) / 2 + (b.bend2 ?? -30);
      const shaft = el("path", { d: `M${X2} ${Y} Q${cx} ${cy} ${x2} ${y2}`, fill: "none", stroke: b.color || INK2, "stroke-width": 3.2, "stroke-linecap": "round" }, wrap);
      const run = drawn(shaft);
      const ang = Math.atan2(y2 - cy, x2 - cx);
      const head = el("path", { d: `M${f(x2 - 15 * Math.cos(ang - 0.5))} ${f(y2 - 15 * Math.sin(ang - 0.5))} L${x2} ${y2} L${f(x2 - 15 * Math.cos(ang + 0.5))} ${f(y2 - 15 * Math.sin(ang + 0.5))}`, fill: "none", stroke: b.color || INK2, "stroke-width": 3.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, wrap);
      if (b.label) text(wrap, b.label, cx, cy - 6, b.size ?? 20, b.color || INK2);
      wrapPos = false;
      rect = [Math.min(X2, x2) - 6, Math.min(Y, y2) - 6, Math.max(X2, x2) + 6, Math.max(Y, y2) + 6];
      upd = (t) => {
        run(easeOut(prog2(t, b.t, b.dur ?? 0.6)));
        head.setAttribute("opacity", f(prog2(t, b.t + 0.45, 0.15)));
      };
    } else if (T2 === "tick" || T2 === "cross") {
      isText = false;
      const s = (b.size ?? 60) / 12;
      el("circle", { r: 7.5 * s, fill: "#fffbec", stroke: INK2, "stroke-width": 1.2 }, inner);
      const m = T2 === "tick" ? tick(inner, 0, 0, s) : cross(inner, 0, 0, s);
      const run = drawn(m);
      at(X2, Y, 12 * s, 12 * s);
      upd = (t) => run(easeOut(prog2(t, b.t, 0.4)));
    } else if (T2 === "tag") {
      const size = b.size ?? 15, w = tw(b.text, size) + 24, h = size * 1.8;
      el("path", { d: wob(w, h, seed, 1), fill: b.color || "#fff1a8", stroke: INK2, "stroke-width": 1.1 }, inner);
      text(inner, b.text, 0, size * 0.35, size);
      at(X2, Y, w, h);
      upd = (t) => setT(inner, 0, 0, b.rot ?? 1);
    } else if (T2 === "banner") {
      const size = b.size ?? 28, w = tw(b.text, size) + 70, h = size * 2;
      const c = b.color || "#4c7399";
      el("path", { d: `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2 - 18} 0 L${w / 2} ${h / 2} L${-w / 2} ${h / 2} L${-w / 2 + 18} 0Z`, fill: c, stroke: INK2, "stroke-width": 1.4 }, inner);
      text(inner, b.text, 0, size * 0.35, size, "#fffbec");
      at(X2, Y, w, h);
      upd = (t) => {
        const g = b.glow ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
        setT(inner, 0, 0, (b.rot ?? -2) + Math.sin(t * 1.5) * 1, 1 + g * 0.02);
      };
    } else if (T2 === "search") {
      const size = b.size ?? 22, full = b.text || "", w = b.w ?? Math.max(300, tw(full, size) + 90), h = size * 2.1;
      el("path", { d: wob(w, h, seed, 1), fill: "#fff", stroke: INK2, "stroke-width": 1.6 }, inner);
      el("circle", { cx: -w / 2 + 26, cy: -2, r: 7, fill: "none", stroke: INK2, "stroke-width": 2 }, inner);
      pen(inner, 2).setAttribute("d", `M${-w / 2 + 31} 3 l8 8`);
      const tx = text(inner, "", -w / 2 + 52, size * 0.3, size, INK2, "start");
      const cur = el("rect", { width: 2, height: size, fill: INK2 }, inner);
      at(X2, Y, w, h);
      upd = (t) => {
        const n = Math.floor(clamp((t - b.t - 0.2) / (b.type_dur ?? Math.max(0.8, full.length * 0.055)), 0, 1) * full.length);
        tx.textContent = full.slice(0, n);
        cur.setAttribute("x", f(-w / 2 + 54 + n * size * 0.49));
        cur.setAttribute("y", f(-size * 0.55));
        cur.setAttribute("opacity", f(Math.floor(t * 3) % 2 ? 0.2 : 1));
      };
    } else if (T2 === "chat") {
      const size = b.size ?? 17, msgs = b.items || [];
      const w = b.w ?? 330;
      let y = 0;
      const rows = msgs.map((m, i) => {
        const lines2 = wrapText(m.text, Math.floor((w - 60) / (size * 0.5)));
        const hh = lines2.length * size * 1.2 + 16;
        const r = { m, lines: lines2, y, hh, t: m.t ?? b.t + 0.2 + i * (b.step ?? 1.8), g: el("g", { opacity: 0 }, inner) };
        y += hh + 10;
        return r;
      });
      const H0 = y;
      rows.forEach((r) => {
        const left = r.m.from !== "me";
        const bx = left ? -w / 2 : w / 2 - (w - 40), bw = w - 40;
        el("path", { d: wob(bw, r.hh, seed + 3, 1), fill: left ? "#fff" : "#cfe8c6", stroke: INK2, "stroke-width": 1.3, transform: `translate(${f(bx + bw / 2)} ${f(r.y - H0 / 2 + r.hh / 2)})` }, r.g);
        if (left && r.m.name) text(r.g, r.m.name, bx + 8, r.y - H0 / 2 - 2, 11, "#7a3b66", "start");
        r.words = r.lines.map((l, i) => text(r.g, "", bx + 12, r.y - H0 / 2 + 22 + i * size * 1.2, size, INK2, "start"));
      });
      at(X2, Y, w, H0 + 10);
      upd = (t) => rows.forEach((r) => {
        const u = prog2(t, r.t, 0.25);
        r.g.setAttribute("opacity", f(u > 0 ? 1 : 0));
        r.g.setAttribute("transform", `translate(0 ${f((1 - u) * 14)})`);
        const words = r.lines.join(" ").split(" ");
        const n = Math.floor(clamp((t - r.t - 0.15) / (r.m.dur ?? words.length * 0.16), 0, 1) * words.length + 1e-4);
        let k = 0;
        r.lines.forEach((l, i) => {
          const lw = l.split(" ").length;
          r.words[i].textContent = words.slice(k, Math.min(n, k + lw)).join(" ");
          k += lw;
        });
      });
    } else if (T2 === "strip") {
      const items = (b.items || []).map((i) => typeof i === "string" ? { text: i } : i);
      const size = b.size ?? 19, n = items.length, bw = b.bw ?? Math.max(...items.map((i) => tw(i.text, size))) + 28, bh = b.bh ?? size * 2.2, gap = b.style === "week" ? 6 : 38;
      const w = n * bw + (n - 1) * gap, h = bh + 20;
      const flow = b.style === "flow" || b.style === "timeline";
      const cells = items.map((it, i) => {
        const g = el("g", { opacity: 0 }, inner);
        const cx = -w / 2 + bw / 2 + i * (bw + gap);
        el("path", { d: wob(bw, bh, seed + i, 1), fill: it.hi ? "#fff1a8" : "#fffbec", stroke: INK2, "stroke-width": 1.4, transform: `translate(${f(cx)} 0)` }, g);
        text(g, it.text, cx, size * 0.34, size);
        let ar = null;
        if (flow && i < n - 1) {
          ar = pen(g, 2.2);
          ar.setAttribute("d", `M${f(cx + bw / 2 + 4)} 0 L${f(cx + bw / 2 + gap - 8)} 0 M${f(cx + bw / 2 + gap - 14)} -6 L${f(cx + bw / 2 + gap - 8)} 0 L${f(cx + bw / 2 + gap - 14)} 6`);
        }
        return { g, t: it.t ?? b.t + 0.2 + i * (b.step ?? 0.6), hiT: it.hiAt, cx, it };
      });
      at(X2, Y, w, h);
      upd = (t) => cells.forEach((c) => {
        const u = prog2(t, c.t, 0.3);
        c.g.setAttribute("opacity", f(u > 0 ? 1 : 0));
        c.g.setAttribute("transform", `translate(0 ${f((1 - backOut(u)) * 16)})`);
      });
    } else if (T2 === "doc") {
      const w = b.w ?? 300, h = b.h ?? 360, size = b.size ?? 14;
      paper(inner, w, h, seed, "#fffdf4", false);
      text(inner, b.title || "DOCUMENT", 0, -h / 2 + 30, b.titleSize ?? 22);
      pen(inner, 1.3).setAttribute("d", `M${-w / 2 + 16} ${-h / 2 + 42} l${w - 32} 0`);
      const rows = b.lines || [];
      rows.forEach((r, i) => {
        const y = -h / 2 + 72 + i * (size * 1.7);
        text(inner, r[0], -w / 2 + 20, y, size, INK2, "start", { "font-weight": 400 });
        if (r[1]) text(inner, r[1], w / 2 - 20, y, size, INK2, "end");
      });
      const calls = (b.callouts || []).map((c, i) => {
        const g = el("g", { opacity: 0 }, wrap);
        const ax = X2 + (c.ax - 0.5) * w, ay = Y + (c.ay - 0.5) * h, tx = X2 + c.dx, ty = Y + c.dy;
        const ln = el("path", { d: `M${f(ax)} ${f(ay)} Q${f((ax + tx) / 2)} ${f(ay - 14)} ${f(tx)} ${f(ty)}`, fill: "none", stroke: "#d4552b", "stroke-width": 2, "stroke-linecap": "round" }, g);
        const run = drawn(ln);
        const lines2 = wrapText(c.text, c.wrap ?? 18);
        const tw_ = Math.max(...lines2.map((l) => tw(l, 16))) + 20;
        el("path", { d: wob(tw_, lines2.length * 19 + 12, seed + i, 1), fill: "#fff1a8", stroke: INK2, "stroke-width": 1.1, transform: `translate(${f(tx)} ${f(ty)})` }, g);
        lines2.forEach((l, k) => text(g, l, tx, ty - lines2.length * 9.5 + 15 + k * 19, 16));
        return { g, run, t: c.t ?? b.t + 0.8 + i * 0.7, rect: [tx - tw_ / 2, ty - lines2.length * 10 - 6, tx + tw_ / 2, ty + lines2.length * 10 + 6] };
      });
      at(X2, Y, w, h);
      wrapPos = false;
      wrap.setAttribute("data-docpos", "1");
      inner.setAttribute("transform", `translate(${X2} ${Y})`);
      upd = (t) => {
        calls.forEach((c) => {
          const u = prog2(t, c.t, 0.5);
          c.g.setAttribute("opacity", f(u > 0.05 ? 1 : 0));
          c.run(easeOut(u));
        });
      };
      wrap.__extra = calls;
      wrap.__subs = calls;
    } else if (T2 === "map") {
      const k = (b.size ?? 300) / 16, w = 11.2 * k, h = 15.2 * k;
      paper(inner, w * 1.05, h * 1.04, seed, "#f6f1e0", false);
      const g = el("g", { transform: `translate(${f(-w / 2)} ${f(-h / 2 + 4)})` }, inner);
      const path = (pts) => "M" + pts.map(([la, lo]) => proj(la, lo, k).map(f).join(" ")).join("L") + "Z";
      const gb = el("path", { d: path(GB), fill: "#e8dfc4", stroke: INK2, "stroke-width": 1.6, "stroke-linejoin": "round" }, g);
      const ie = el("path", { d: path(IE), fill: "#dfe8cf", stroke: INK2, "stroke-width": 1.2, "stroke-linejoin": "round" }, g);
      const r1 = drawn(gb), r2 = drawn(ie);
      const pins = (b.pins || []).map((p, i) => {
        const [lat, lon] = p.city ? CITIES[p.city] : [p.lat, p.lon];
        const [px, py] = proj(lat, lon, k);
        const pg = el("g", { opacity: 0 }, g);
        el("circle", { cx: px, cy: py, r: 5, fill: p.color || "#c4574f", stroke: INK2, "stroke-width": 1.2 }, pg);
        if (p.label) text(pg, p.label, px + 9, py + 4, p.size ?? 14, INK2, "start");
        if (p.q) text(pg, "?", px - 1, py + 5, 18, "#d4552b");
        return { pg, t: p.t ?? b.t + 0.9 + i * 0.6 };
      });
      at(X2, Y, w, h);
      upd = (t) => {
        r1(easeOut(prog2(t, b.t + 0.1, 1)));
        r2(easeOut(prog2(t, b.t + 0.3, 0.8)));
        pins.forEach((p) => {
          const u = prog2(t, p.t, 0.3);
          p.pg.setAttribute("opacity", f(u > 0 ? 1 : 0));
          p.pg.setAttribute("transform", `translate(0 ${f((1 - backOut(u)) * -20)})`);
        });
      };
    } else if (T2 === "meme") {
      const size = b.size ?? 34;
      const lines2 = wrapText((b.text || "").toUpperCase() === b.text ? b.text : b.text, b.wrap ?? 18);
      const w = Math.max(...lines2.map((l) => tw(l, size))) + 24, h = lines2.length * size * 1.05 + 12;
      lines2.forEach((l, i) => {
        text(inner, l, 0, -h / 2 + size * 0.88 + i * size * 1.05 + 4, size, "#fffbec", "middle", { stroke: INK2, "stroke-width": size * 0.22, "paint-order": "stroke", "stroke-linejoin": "round", "letter-spacing": size * 0.03 });
      });
      const shaft = el("path", { fill: "none", stroke: INK2, "stroke-width": 3.4, "stroke-linecap": "round" }, wrap);
      const head = el("path", { fill: "none", stroke: INK2, "stroke-width": 3.4, "stroke-linecap": "round", "stroke-linejoin": "round" }, wrap);
      at(X2, Y, w, h);
      wrapPos = true;
      upd = (t) => {
        const u = backOut(prog2(t, b.t, 0.3));
        setT(inner, 0, 0, (b.rot ?? -2) + (1 - u) * -6, 0.6 + 0.4 * u);
        const ox = X2 + (item.dx || 0), oy = Y + (item.dy || 0);
        let tx = b.x2 ?? X2, ty = b.y2 ?? Y + 100;
        if (b.on && window.__screenOf) {
          const p = window.__screenOf(b.on, t);
          if (p) {
            tx = p[0];
            ty = p[1];
          }
        }
        const sx = ox + clamp(tx - ox, -w * 0.3, w * 0.3) - ox, sy = h / 2 + 4, ex = tx - ox, ey = ty - oy - (b.gap ?? 30);
        const cx = (sx + ex) / 2 + (b.bend ?? 28), cy = (sy + ey) / 2;
        const vis = prog2(t, b.t + 0.25, 0.4);
        const px = (a) => sx + (ex - sx) * a;
        const ex2 = lerp(sx, ex, easeOut(vis)), ey2 = lerp(sy, ey, easeOut(vis));
        shaft.setAttribute("d", `M${f(sx)} ${f(sy)} Q${f(lerp(sx, cx, easeOut(vis)))} ${f(lerp(sy, cy, easeOut(vis)))} ${f(ex2)} ${f(ey2)}`);
        const ang = Math.atan2(ey2 - lerp(sy, cy, easeOut(vis)), ex2 - lerp(sx, cx, easeOut(vis)));
        head.setAttribute("d", vis > 0.8 ? `M${f(ex2 - 13 * Math.cos(ang - 0.5))} ${f(ey2 - 13 * Math.sin(ang - 0.5))} L${f(ex2)} ${f(ey2)} L${f(ex2 - 13 * Math.cos(ang + 0.5))} ${f(ey2 - 13 * Math.sin(ang + 0.5))}` : "");
      };
    } else if (T2 === "price") {
      const size = b.size ?? 40, w = tw(b.text, size) + 60, h = size * 1.7;
      el("path", { d: `M${-w / 2 + 26} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2 + 26} ${h / 2} L${-w / 2} 0Z`, fill: b.color || "#fff1a8", stroke: INK2, "stroke-width": 1.8, "stroke-linejoin": "round" }, inner);
      el("circle", { cx: -w / 2 + 24, cy: 0, r: 5, fill: "#fdfcf8", stroke: INK2, "stroke-width": 1.4 }, inner);
      pen(inner, 1.6).setAttribute("d", `M${-w / 2 + 24} 0 Q${-w / 2 - 14} -26 ${-w / 2 - 34} -30`);
      text(inner, b.text, 14, size * 0.34, size, b.textColor || INK2);
      const s1 = el("path", { d: `M${-w / 2 + 40} ${h / 2 - 6} L${w / 2 - 8} ${-h / 2 + 6}`, fill: "none", stroke: "#c4574f", "stroke-width": 6, "stroke-linecap": "round" }, inner);
      const s2 = el("path", { d: `M${-w / 2 + 40} ${-h / 2 + 6} L${w / 2 - 8} ${h / 2 - 6}`, fill: "none", stroke: "#c4574f", "stroke-width": 6, "stroke-linecap": "round" }, inner);
      const r1 = drawn(s1), r2 = drawn(s2);
      at(X2, Y, w + 40, h + 20);
      upd = (t) => {
        const u = backOut(prog2(t, b.t, 0.35));
        setT(inner, 0, 0, (b.rot ?? -6) + (1 - u) * 10, 0.5 + 0.5 * u);
        const sk = b.strike || b.strikeAt !== void 0;
        if (sk) {
          const t0 = b.strikeAt ?? b.t + 1.3;
          r1(easeOut(prog2(t, t0, 0.18)));
          r2(easeOut(prog2(t, t0 + 0.14, 0.18)));
        } else {
          r1(0);
          r2(0);
        }
      };
    } else if (T2 === "clapper") {
      const w = b.w ?? 230, h = b.h ?? 150;
      el("path", { d: wob(w, h, seed, 1), fill: "#2d303b", stroke: INK2, "stroke-width": 2 }, inner);
      text(inner, b.line1 || "TAKE 1:", 0, -4, 20, "#fffbec");
      text(inner, b.text || "", 0, 40, b.size ?? 36, "#e0a43e");
      const stick = el("g", {}, inner);
      el("path", { d: `M${-w / 2} ${-h / 2 - 28} L${w / 2} ${-h / 2 - 28} L${w / 2} ${-h / 2 - 4} L${-w / 2} ${-h / 2 - 4}Z`, fill: "#fffbec", stroke: INK2, "stroke-width": 2 }, stick);
      for (let i = 0; i < 6; i++) el("path", { d: `M${-w / 2 + i * w / 6} ${-h / 2 - 28} l${w / 12} 0 l-${w / 24} 24 l-${w / 12} 0Z`, fill: INK2 }, stick);
      at(X2, Y - 12, w, h + 40);
      upd = (t) => {
        const u = prog2(t, b.t + 0.3, 0.14);
        const open = (1 - backOut(u, 2.2)) * -24;
        stick.setAttribute("transform", `rotate(${f(open)} ${-w / 2} ${-h / 2 - 4})`);
        setT(inner, 0, 0, b.rot ?? -4, 1);
      };
    } else if (T2 === "house") {
      const w = b.w ?? 330, h = b.h ?? 250;
      const rooms = b.rooms || [];
      const rw = w / 2, rh = (h - 50) / 2;
      el("path", { d: `M${-w / 2 - 14} ${-h / 2 + 50} L0 ${-h / 2} L${w / 2 + 14} ${-h / 2 + 50}Z`, fill: "#c4574f", stroke: INK2, "stroke-width": 2, "stroke-linejoin": "round" }, inner);
      const rs = rooms.slice(0, 4).map((rm, i) => {
        const g = el("g", {}, inner);
        const cx = -w / 2 + i % 2 * rw + rw / 2, cy = -h / 2 + 50 + Math.floor(i / 2) * rh + rh / 2;
        const lit = el("rect", { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, fill: "#fff1a8", opacity: 0 }, g);
        el("rect", { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, fill: "none", stroke: INK2, "stroke-width": 2 }, g);
        text(g, rm.name || "", cx, cy - rh / 2 + 15, 13);
        const fy = cy + 6;
        el("circle", { cx, cy: fy, r: 15, fill: "#fffdf4", stroke: INK2, "stroke-width": 1.5 }, g);
        el("circle", { cx: cx - 5, cy: fy - 3, r: 1.8, fill: INK2 }, g);
        el("circle", { cx: cx + 5, cy: fy - 3, r: 1.8, fill: INK2 }, g);
        pen(g, 1.4).setAttribute("d", `M${cx - 5} ${fy + 5} q5 ${rm.face === "worried" ? -3 : 4} 10 0`);
        if (rm.hair) pen(g, 2.4).setAttribute("d", `M${cx - 13} ${fy - 8} q13 -16 26 0`);
        let bd = null;
        if (rm.badge) {
          bd = el("g", { opacity: 0 }, g);
          if (rm.badge === "BILL") {
            el("path", { d: `M${cx + 14} ${fy - 8} l22 0 l0 28 l-22 0Z`, fill: "#fffdf4", stroke: INK2, "stroke-width": 1.2 }, bd);
            text(bd, "\xA3", cx + 25, fy + 12, 17, "#c4574f");
          } else {
            el("path", { d: wob(78, 20, 5 + i, 1), fill: "#cfe8c6", stroke: "#2f8f55", "stroke-width": 1.6, transform: `translate(${cx} ${cy + rh / 2 - 14})` }, bd);
            text(bd, rm.badge, cx, cy + rh / 2 - 9, 11, "#2f8f55");
          }
        }
        return { lit, bd, t: rm.t ?? b.t + 0.4 + i * 0.8, bt: rm.badgeAt ?? (rm.t ?? b.t + 0.4 + i * 0.8) + 1 };
      });
      at(X2, Y, w + 28, h);
      upd = (t) => rs.forEach((r) => {
        r.lit.setAttribute("opacity", f(0.7 * prog2(t, r.t, 0.3)));
        if (r.bd) r.bd.setAttribute("opacity", f(prog2(t, r.bt, 0.25)));
      });
    } else if (T2 === "videocall") {
      const w = b.w ?? 300, h = b.h ?? 190;
      el("path", { d: `M${-w / 2 - 20} ${h / 2 + 6} L${w / 2 + 20} ${h / 2 + 6} L${w / 2 + 6} ${h / 2 + 18} L${-w / 2 - 6} ${h / 2 + 18}Z`, fill: "#c9ccd2", stroke: INK2, "stroke-width": 2 }, inner);
      el("path", { d: wob(w, h, seed, 1), fill: "#e8f0f6", stroke: INK2, "stroke-width": 3 }, inner);
      const fy = -6;
      el("circle", { cx: 0, cy: fy, r: 38, fill: "#fffdf4", stroke: INK2, "stroke-width": 2 }, inner);
      el("path", { d: `M-38 ${fy - 8} Q-30 ${fy - 46} 0 ${fy - 46} Q30 ${fy - 46} 38 ${fy - 8} Q20 ${fy - 24} 0 ${fy - 22} Q-20 ${fy - 24} -38 ${fy - 8}Z`, fill: b.hair || "#6b6b70", stroke: INK2, "stroke-width": 1.5 }, inner);
      el("circle", { cx: -14, cy: fy - 2, r: 3, fill: INK2 }, inner);
      el("circle", { cx: 14, cy: fy - 2, r: 3, fill: INK2 }, inner);
      pen(inner, 1.6).setAttribute("d", `M-24 ${fy - 2} a9 9 0 1 0 0.1 0 M6 ${fy - 2} a9 9 0 1 0 0.1 0`);
      const mo = el("path", { fill: "#5a2424", stroke: INK2, "stroke-width": 1.4 }, inner);
      el("rect", { x: -w / 2 + 8, y: h / 2 - 28, width: 100, height: 20, rx: 4, fill: "#fffbec", stroke: INK2, "stroke-width": 1 }, inner);
      text(inner, b.name || "UNI ADMIN", -w / 2 + 58, h / 2 - 14, 12);
      el("circle", { cx: w / 2 - 22, cy: h / 2 - 18, r: 9, fill: "#c4574f", stroke: INK2, "stroke-width": 1 }, inner);
      at(X2, Y, w + 40, h + 30);
      upd = (t) => {
        const on = t >= b.t + 0.3 && t < (b.talkUntil ?? b.until);
        const o = on ? 3 + Math.abs(Math.sin(t * 13)) * 7 : 1;
        mo.setAttribute("d", `M-8 ${fy + 16} Q0 ${fy + 16 + o} 8 ${fy + 16} Q0 ${fy + 14} -8 ${fy + 16}Z`);
        setT(inner, 0, Math.sin(t * 1.2) * 1.2, 0, 1);
      };
    } else if (T2 === "throw") {
      isText = false;
      const g = inner;
      const it = b.item || "clipboard";
      if (it === "clipboard") {
        el("path", { d: "M-16 -22 L16 -22 L16 22 L-16 22Z", fill: "#c9a77c", stroke: INK2, "stroke-width": 2 }, g);
        el("path", { d: "M-12 -17 L12 -17 L12 18 L-12 18Z", fill: "#fffdf4", stroke: INK2, "stroke-width": 1 }, g);
        pen(g, 1).setAttribute("d", "M-8 -9 l16 0 M-8 -3 l16 0 M-8 3 l16 0");
      } else if (it === "letter") {
        el("path", { d: "M-20 -13 L20 -13 L20 13 L-20 13Z", fill: "#fffdf4", stroke: INK2, "stroke-width": 1.6 }, g);
        pen(g, 1.4).setAttribute("d", "M-20 -13 L0 3 L20 -13");
      } else {
        el("path", { d: "M-12 -5 q6 -8 12 -4 q6 -4 12 4 l-2 14 q-10 4 -20 0Z", fill: "#e0a43e", stroke: INK2, "stroke-width": 1.6 }, g);
      }
      const x2 = b.x2 ?? X2 + 200, y2 = b.y2 ?? Y + 60, dur = b.dur ?? 0.7;
      at(X2, Y, 1, 1);
      wrapPos = false;
      rect = [-99, -99, -99, -99];
      upd = (t) => {
        const u = prog2(t, b.t, dur);
        const x = lerp(X2, x2, u), y = lerp(Y, y2, u) - Math.sin(u * Math.PI) * (b.arc ?? 90);
        g.setAttribute("transform", `translate(${f(x)} ${f(y)}) rotate(${f(u * (b.spin ?? 540))}) scale(${f(b.scale ?? 1)})`);
        g.setAttribute("opacity", f(u > 0 ? 1 - prog2(t, b.t + dur, 0.3) : 0));
      };
    } else if (T2 === "calendar") {
      const items = b.items || [{ month: "DEC", n: 1 }];
      const w = b.w ?? 190, h = b.h ?? 210;
      paper(inner, w + 16, h + 20, seed, "#f4efe0");
      for (let i = 0; i < 5; i++) el("circle", { cx: -w / 2 + 20 + i * (w - 40) / 4, cy: -h / 2 - 4, r: 4, fill: "#fdfcf8", stroke: INK2, "stroke-width": 1.5 }, inner);
      const pages = items.map((it, i) => {
        const g = el("g", {}, inner);
        g.setAttribute("data-i", String(i));
        el("rect", { x: -w / 2, y: -h / 2 + 8, width: w, height: 40, fill: "#c4574f", stroke: INK2, "stroke-width": 1.5 }, g);
        text(g, it.month, 0, -h / 2 + 38, 26, "#fffbec");
        el("rect", { x: -w / 2, y: -h / 2 + 48, width: w, height: h - 56, fill: "#fffdf4", stroke: INK2, "stroke-width": 1.5 }, g);
        text(g, String(it.n), 0, 28, 84, INK2);
        if (it.note) text(g, it.note, 0, h / 2 - 8, 15, "#d4552b");
        return g;
      });
      for (let i = pages.length - 1; i >= 0; i--) inner.appendChild(pages[i]);
      at(X2, Y, w + 24, h + 40);
      upd = (t) => pages.forEach((g, i) => {
        const ft2 = items[i].t ?? b.t + 1 + i * (b.step ?? 1);
        const u = i < pages.length - 1 ? prog2(t, ft2, 0.28) : 0;
        g.setAttribute("opacity", f(u >= 1 ? 0 : 1));
        g.setAttribute("transform", `translate(0 ${f(-h / 2 + 8)}) rotate(${f(-u * 18)}) scale(1 ${f(1 - u * 0.9)}) translate(0 ${f(h / 2 - 8)})`);
      });
    } else if (T2 === "grin") {
      const r = 40;
      el("circle", { r, fill: "#fffdf4", stroke: INK2, "stroke-width": 2.4 }, inner);
      el("path", { d: `M${-r + 4} -10 Q-34 ${-r - 6} 0 ${-r + 2} Q34 ${-r - 6} ${r - 4} -10 Q20 -26 0 -24 Q-20 -26 ${-r + 4} -10Z`, fill: "#1a1a1a" }, inner);
      el("path", { d: "M-26 -6 L-4 -6 L-6 8 L-24 8Z M4 -6 L26 -6 L24 8 L6 8Z", fill: "rgba(20,20,20,0.9)", stroke: INK2, "stroke-width": 1.5 }, inner);
      pen(inner, 1.6).setAttribute("d", "M-4 0 L4 0");
      el("path", { d: "M-22 18 Q0 38 22 14 L18 16 Q0 26 -18 16Z", fill: "#fff", stroke: INK2, "stroke-width": 2, "stroke-linejoin": "round" }, inner);
      pen(inner, 1).setAttribute("d", "M-12 22 l2 -4 M-4 24 l1 -5 M4 23 l-1 -5 M12 21 l-2 -5");
      const st = (b.steps || [{ t: b.t, s: 0.5 }, { t: b.t + 6, s: 1.7 }]).map((q) => [q.t, q.s]);
      at(X2, Y, r * 2.4, r * 2.4);
      upd = (t) => {
        let s2 = st[0][1];
        for (let i = 1; i < st.length; i++) {
          if (t >= st[i][0]) s2 = st[i][1];
          else if (t > st[i - 1][0]) {
            s2 = lerp(st[i - 1][1], st[i][1], backOut((t - st[i - 1][0]) / Math.max(0.01, st[i][0] - st[i - 1][0]), 1.2));
            break;
          } else break;
        }
        setT(inner, 0, 0, Math.sin(t * 2) * 3, s2);
      };
    } else if (T2 === "photo") {
      const asp = (b.ih || 3) / (b.iw || 4), bd = 10, cs = 12, pw = Math.min(b.w ?? 300, (b.maxH ?? 210) / asp + bd * 2), iw = pw - bd * 2, ih = iw * asp, ph = ih + bd + 24;
      const cr = b.credit ? `Photo: ${b.credit}` : "";
      const crSize = Math.max(8, Math.min(cs, (pw - 16) / Math.max(1, cr.length * 0.5)));
      const col2 = b.style === "collage";
      const href = b.img || `img/${b.src}.jpg`;
      if (col2) {
        collageDefs();
        const cid2 = "pc" + uid++;
        el("path", { d: tornPath(pw + 4, ph + 4, seed, 3.2, 10), fill: "#fff", filter: "url(#cg-shadow)" }, inner);
        el("clipPath", { id: cid2 }, inner.ownerSVGElement.querySelector("defs")).appendChild(el("path", { d: tornPath(iw, ih, seed + 3, 1.2, 60), transform: `translate(0 ${f(-ph / 2 + bd + ih / 2)})` }));
        if (b.tone) {
          const tg = el("g", { transform: `translate(0 ${f(-ph / 2 + bd + ih / 2)})` }, inner);
          toneImage(tg, href, iw, ih, b.tone, b.tint || "#F3EEE4", cid2);
        } else {
          const im = el("image", { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${cid2})` }, inner);
          im.setAttribute("href", href);
        }
        if (cr) text(inner, cr, 0, ph / 2 - 7, crSize, "#444", "middle", { "font-weight": 400 });
        const R2 = seeded(seed + 8);
        const tapes = b.tape ?? (R2() < 0.5 ? 1 : 2);
        for (let i = 0; i < tapes; i++) {
          const sx = tapes === 1 ? 0 : i ? 1 : -1, tx = sx * pw * 0.36, ty = -ph / 2 + 2;
          el("path", { d: `M-22 -8 L22 -10 L23 8 L-21 10Z`, fill: "#ead8a0", stroke: "none", opacity: 0.88, transform: `translate(${f(tx)} ${f(ty)}) rotate(${f(R2(-22, 22) + (tapes === 1 ? 0 : -sx * 28))})` }, inner);
        }
      } else {
        el("path", { d: wob(pw, ph, seed, 1), fill: INK2, opacity: 0.18, transform: "translate(4 5)" }, inner);
        el("path", { d: wob(pw, ph, seed, 0.8), fill: "#fff", stroke: INK2, "stroke-width": 1.4, "stroke-linejoin": "round" }, inner);
        const im = el("image", { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, preserveAspectRatio: "xMidYMid slice" }, inner);
        im.setAttribute("href", href);
        el("rect", { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, fill: "none", stroke: INK2, "stroke-width": 0.7, opacity: 0.6 }, inner);
        if (cr) text(inner, cr, 0, ph / 2 - 7, crSize, "#444", "middle", { "font-weight": 400 });
        for (const sx of [-1, 1]) el("path", { d: `M${f(sx * pw * 0.34 - 16)} ${f(-ph / 2 - 3)} L${f(sx * pw * 0.34 + 13)} ${f(-ph / 2 - 7)} L${f(sx * pw * 0.34 + 16)} ${f(-ph / 2 + 7)} L${f(sx * pw * 0.34 - 12)} ${f(-ph / 2 + 10)}Z`, fill: "#ead8a0", stroke: INK2, "stroke-width": 0.8, opacity: 0.92 }, inner);
      }
      at(X2, Y, pw + 8, ph + 8);
      isText = false;
      upd = (t) => {
        const u = backOut(prog2(t, b.t, 0.35)), o = easeOut(prog2(t, b.until, 0.4));
        setT(inner, (1 - u) * 60, (1 - u) * -20, (b.rot ?? -3) + (1 - u) * 8, 0.6 + 0.4 * u);
      };
    } else if (T2 === "sfx") {
      isText = false;
      rect = [-99, -99, -99, -99];
      wrapPos = false;
    } else {
      console.warn("unknown beat type", T2);
    }
    const item = { b, wrap, rect, text: isText, update: upd, t0: b.t, t1: b.until };
    item.inner = inner;
    item.wrapPos = wrapPos;
    item.setPos = (dx, dy) => {
      item.dx = dx;
      item.dy = dy;
    };
    function setT(g, dx, dy, rot = 0, s = 1) {
      g.setAttribute("transform", `translate(${f(dx)} ${f(dy)}) rotate(${f(rot)}) scale(${f(s)})`);
    }
    item.X = X2;
    item.Y = Y;
    if (!b.rot && T2 !== "stamp") {
    }
    return item;
  }
  var hit = (a, r, m = 14) => a[0] < r[2] + m && a[2] > r[0] - m && a[1] < r[3] + m && a[3] > r[1] - m;
  var CAP_BAND = [0, 452, W, H];
  function layout(items, warn2, faces = () => []) {
    const placed = [];
    for (const it of items) {
      const w = it.rect[2] - it.rect[0], h = it.rect[3] - it.rect[1];
      const others = placed.filter((o) => o.t0 < it.t1 && it.t0 < o.t1 && (it.b.type === "stamp" || it.b.type === "tick" || it.b.type === "cross" ? true : o.text && it.text));
      const inflate = it.b.type === "stamp" ? Math.max(w, h) * 0.2 : 0;
      const bad = (rc0) => {
        const rc = [rc0[0] - inflate, rc0[1] - inflate, rc0[2] + inflate, rc0[3] + inflate];
        return badRc(rc);
      };
      const badRc = (rc) => others.some((o) => hit(rc, o.rect)) || it.b.type !== "arrow" && (() => {
        const tEnd = Math.min(it.t1 + 0.4, it.t0 + (it._faceSpan ?? 8));
        for (let tt = it.t0; tt <= tEnd; tt += 0.25) for (const fr of faces(tt)) if (hit(rc, fr, 10)) return true;
        return false;
      })() || it.b.type !== "arrow" && rc[3] > CAP_BAND[1] && it.b.type !== "doc" || rc[0] < 10 || rc[2] > W - 10 || rc[1] < 10;
      if (it.b.type !== "arrow" && it.b.type !== "doc" && !it.b.pin && !it.b.follow && bad(it.rect)) {
        let done = false, best = null, bs = 1e9;
        for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) {
          const th = a / 24 * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8;
          const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy];
          if (bad(rc)) continue;
          const cy = (rc[1] + rc[3]) / 2;
          const sc = r + 0.9 * Math.max(0, cy - 180);
          if (sc < bs) {
            bs = sc;
            best = [dx, dy];
          }
        }
        if (!best) {
          const keep = others.slice();
          others.length = 0;
          it._faceSpan = 1.2;
          for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) {
            const th = a / 24 * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8;
            const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy];
            if (bad(rc)) continue;
            const sc = r + 0.9 * Math.max(0, (rc[1] + rc[3]) / 2 - 180);
            if (sc < bs) {
              bs = sc;
              best = [dx, dy];
            }
          }
          others.push(...keep);
          if (!best) {
            it._faceSpan = 0.3;
            others.length = 0;
            for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) {
              const th = a / 24 * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8;
              const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy];
              if (bad(rc)) continue;
              const sc = r + 0.9 * Math.max(0, (rc[1] + rc[3]) / 2 - 180);
              if (sc < bs) {
                bs = sc;
                best = [dx, dy];
              }
            }
            others.push(...keep);
          }
          if (best) warn2(`overlay ${it.b.type} at ${it.b.t.toFixed(1)}s overlaps another overlay (crowded)`);
        }
        if (best) {
          shift(it, best[0], best[1]);
          done = true;
        }
        if (!done) warn2(`overlay ${it.b.type} at ${it.b.t.toFixed(1)}s has no free spot`);
      }
      placed.push(it);
    }
  }
  function shift(it, dx, dy) {
    it.rect = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy];
    it.dx = dx;
    it.dy = dy;
    const calls = it.wrap.__extra;
    if (calls) calls.forEach((c) => c.g.setAttribute("transform", `translate(${f(dx)} ${f(dy)})`));
    it.shifted = true;
  }
  var ROT0 = { stamp: 8, number: 3, letter: 2, banner: 2, photo: 3, price: 6, clapper: 4 };
  var SKIP_DYN = /* @__PURE__ */ new Set(["arrow", "throw", "sfx"]);
  var SR = 24;
  function planDynamic(items, faces, screenOf, dur) {
    const fcache = /* @__PURE__ */ new Map();
    const facesK = (k) => {
      let v = fcache.get(k);
      if (!v) {
        v = faces(k / SR);
        fcache.set(k, v);
      }
      return v;
    };
    const basePos = (it, t) => {
      if (it.b.follow && it.b.on) {
        const p = screenOf(it.b.on, t);
        if (p) return [p[0] + (it.b.ox ?? 0), p[1] + (it.b.oy ?? -26)];
      }
      return [it.X + (it.wrapPos ? it.sdx : 0), it.Y + (it.wrapPos ? it.sdy : 0)];
    };
    const rectsAt = (it, t, st) => {
      const [bx, by] = basePos(it, t), px = bx + st.dx, py = by + st.dy;
      const P = 9, rot = Math.abs((it.b.rot ?? ROT0[it.b.type] ?? 1.5) + 2) * Math.PI / 180;
      const map = (r) => {
        const hw = (r[2] - r[0]) / 2 * st.s, hh = (r[3] - r[1]) / 2 * st.s;
        return [px + (r[0] - it.X) * st.s - P - Math.sin(rot) * hh, py + (r[1] - it.Y) * st.s - P - Math.sin(rot) * hw, px + (r[2] - it.X) * st.s + P + Math.sin(rot) * hh, py + (r[3] - it.Y) * st.s + P + Math.sin(rot) * hw];
      };
      const out = [map(it.r0)];
      if (it.subs) {
        for (const c of it.subs) if (t >= c.t + 0.05) out.push(map(c.rect));
      }
      return out;
    };
    const isDoc = (it) => it.b.type === "doc";
    const okEdges = (it, rs) => isDoc(it) || rs.every((r) => r[0] >= 10 && r[2] <= W - 10 && r[1] >= 10 && r[3] <= CAP_BAND[1]);
    const clearFaces = (rs, fs, m) => rs.every((r) => fs.every((fr) => !hit(r, fr, m)));
    const dyn = items.filter((it) => !SKIP_DYN.has(it.b.type) && it.rect[0] > -90);
    for (const it of dyn) {
      it.sdx = it.dx || 0;
      it.sdy = it.dy || 0;
      it.r0 = [it.rect[0] - it.sdx, it.rect[1] - it.sdy, it.rect[2] - it.sdx, it.rect[3] - it.sdy];
      it.subs = it.wrap.__subs;
    }
    const placed = [];
    for (const it of dyn) {
      const k0 = Math.floor(it.t0 * SR), k1 = Math.ceil(Math.min(it.t1 + 0.45, dur + 0.5) * SR);
      it.k0 = k0;
      it.tl = [];
      const others = placed.filter((o) => o.t0 < it.t1 && it.t0 < o.t1 && (["stamp", "tick", "cross"].includes(it.b.type) ? true : o.text && it.text));
      const pin = !!it.b.pin;
      let prev = { dx: 0, dy: 0, s: 1, hide: false };
      const free = (st, k, m, useOthers) => {
        const t = k / SR, rs = rectsAt(it, t, st);
        if (!okEdges(it, rs) || !clearFaces(rs, facesK(k), m)) return false;
        if (useOthers) for (const o of others) {
          const os = o.tl[k - o.k0];
          if (!os || os.hide) continue;
          if (rs.some((r) => rectsAt(o, t, os).some((q) => hit(r, q, 6)))) return false;
        }
        return true;
      };
      for (let k = k0; k <= k1; k++) {
        const base = { dx: 0, dy: 0, s: 1, hide: false };
        let cur = null;
        if (free(base, k, 14, true)) cur = base;
        else if (!prev.hide && free(prev, k, 2, true)) cur = prev;
        else if (!prev.hide && free(prev, k, 2, false) && !free(base, k, 2, false)) cur = prev;
        if (!cur) {
          const variants = pin ? [[1, true], [0.8, true], [1, false], [0.8, false]] : [[1, false], [0.8, false]];
          for (const useOthers of [true, false]) {
            for (const [sc, xOnly] of variants) {
              let best = null, bs = 1e9;
              for (let r = 8; r <= 640; r += 8) {
                const na = xOnly ? 2 : 32;
                for (let a = 0; a < na; a++) {
                  const th = xOnly ? a ? Math.PI : 0 : a / na * Math.PI * 2;
                  const dx = Math.cos(th) * r, dy = xOnly ? 0 : Math.sin(th) * r * 0.8;
                  const c = { dx, dy, s: sc, hide: false };
                  const score = Math.hypot(dx - (prev.hide ? 0 : prev.dx), dy - (prev.hide ? 0 : prev.dy)) * 0.6 + Math.hypot(dx, dy) * 0.4 + (sc < 1 ? 60 : 0);
                  if (score < bs && free(c, k, 2, useOthers)) {
                    bs = score;
                    best = c;
                  }
                }
              }
              if (best) {
                cur = best;
                break;
              }
            }
            if (cur) break;
          }
        }
        if (!cur) cur = { dx: 0, dy: 0, s: 1, hide: true };
        it.tl.push(cur);
        prev = cur;
      }
      placed.push(it);
    }
    return (it, t) => {
      if (!it.tl) return null;
      const kf2 = t * SR, k = Math.floor(kf2), u = kf2 - k, a = it.tl[k - it.k0], b = it.tl[k + 1 - it.k0];
      if (!a || !b) return a || b ? { ...a || b } : null;
      if (a.hide || b.hide) return { dx: 0, dy: 0, s: 1, hide: true };
      const e = u * u * (3 - 2 * u);
      const fs = faces(t);
      const ok = (st) => okEdges(it, rectsAt(it, t, st)) && clearFaces(rectsAt(it, t, st), fs, 0);
      const m = { dx: lerp(a.dx, b.dx, e), dy: lerp(a.dy, b.dy, e), s: lerp(a.s, b.s, e), hide: false };
      if (ok(m)) return m;
      if (ok(a)) return a;
      if (ok(b)) return b;
      const fsOnly = (st) => clearFaces(rectsAt(it, t, st), fs, 0);
      if (fsOnly(m)) return m;
      if (fsOnly(a)) return a;
      if (fsOnly(b)) return b;
      return { dx: 0, dy: 0, s: 1, hide: true };
    };
  }
  function createOverlays(beats2, warn2, faces = () => [], screenOf = () => null, dur = 120) {
    const collages = beats2.filter((b) => b.type === "collage").map((b) => buildCollage(b));
    beats2 = beats2.filter((b) => b.type !== "collage");
    const items = beats2.map((b) => build(b));
    layout(items, warn2, faces);
    const resolve = planDynamic(items, faces, screenOf, dur);
    const tl = gsap.timeline({ paused: true });
    for (const it of items) {
      const T2 = it.b.type;
      const inT = it.b.t, outT = it.b.until;
      if (T2 === "stamp") {
        tl.set(it.wrap, { opacity: 0 }, 0);
        tl.set(it.wrap, { opacity: 1 }, inT);
      } else tl.fromTo(it.wrap, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" }, inT);
      if (outT < 1e8) tl.to(it.wrap, { opacity: 0, duration: 0.4 }, outT);
    }
    return { items, update(t) {
      tl.time(t);
      for (const c of collages) c.update(t);
      for (const it of items) {
        const live = t >= it.t0 - 0.05 && t <= it.t1 + 0.45;
        const st = live && it.tl ? resolve(it, t) : null;
        if (st && st.hide) {
          it.wrap.style.visibility = "hidden";
          it.update(t);
          continue;
        }
        it.wrap.style.visibility = "";
        if (it.wrapPos) {
          let px = it.X + (it.dx || 0), py = it.Y + (it.dy || 0);
          if (it.b.follow && it.b.on) {
            const p = screenOf(it.b.on, t);
            if (p) {
              px = p[0] + (it.b.ox ?? 0);
              py = p[1] + (it.b.oy ?? -26);
            }
          }
          if (st) {
            if (it.b.follow && it.b.on) {
              px += st.dx;
              py += st.dy;
            } else {
              px = it.X + it.sdx + st.dx;
              py = it.Y + it.sdy + st.dy;
            }
          }
          it.dx = px - it.X;
          it.dy = py - it.Y;
          it.wrap.setAttribute("transform", `translate(${f(px)} ${f(py)})` + (st && st.s !== 1 ? ` scale(${f(st.s)})` : ""));
        } else if (st && it.tl) it.wrap.setAttribute("transform", `translate(${f(it.X + st.dx)} ${f(it.Y + st.dy)}) scale(${f(st.s)}) translate(${f(-it.X)} ${f(-it.Y)})`);
        it.update(t);
      }
    } };
  }

  // src/main.ts
  var D = window.__DATA;
  mount();
  var warnings = [];
  var warn = (s) => {
    warnings.push(s);
    console.warn(s);
  };
  window.__WARN = warnings;
  gsap.ticker.lagSmoothing(0);
  var mk = LOCATIONS[D.location];
  if (!mk) throw new Error("unknown location " + D.location + " (have: " + Object.keys(LOCATIONS).join(", ") + ")");
  var loc = mk({ gags: JSON.parse(JSON.stringify(D.gags || [])), seed: D.seed || 1, tod: D.tod || "day", weather: D.weather || "clear" });
  var cast = {};
  var castSpec = D.cast || [];
  castSpec.forEach((c, i) => {
    const look = resolveLook(c.key, { ...c.look || {}, ...c.variant ? { variant: c.variant } : {} });
    const fig = createFigure(L.fgActors, look);
    const others = castSpec.filter((o) => o !== c);
    const nearest = others.length ? others.reduce((a, b) => Math.abs(a.x - c.x) < Math.abs(b.x - c.x) ? a : b) : null;
    const dir = c.flip !== void 0 ? c.flip ? -1 : 1 : nearest ? nearest.x >= c.x ? 1 : -1 : 1;
    const A = new Actor({ key: c.key, fig, x: c.x, y: c.y ?? HERO_Y, dir, s: c.s ?? HERO_S, pose: c.pose || "stand", rest: c.rest });
    if (c.held) A.alwaysHeld = c.held;
    else if (look.held && !(c.key in HOSTS)) A.alwaysHeld = look.held;
    A.baseExpr = look.baseExpr || "";
    const gt2 = gait({ kind: "walk", period: 1, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
    const moves = [];
    let cx = c.x;
    const nEnter = c.enter ? 1 : 0;
    if (c.enter) {
      const x0 = c.enter.from === "right" ? W + 120 : -120;
      const v = gt2.speed * A.s * 0.9;
      const dur = Math.abs(c.x - x0) / v + 0.3;
      moves.push({ t0: c.enter.at ?? 0, t1: (c.enter.at ?? 0) + dur, x0, x1: c.x });
      cx = x0;
    }
    (c.moves || []).forEach((m) => {
      const v = gt2.speed * A.s * 0.9;
      const startX = moves.length ? moves[moves.length - 1].x1 : c.x;
      const dur = Math.abs(m.x - startX) / v + 0.3;
      moves.push({ t0: m.t, t1: m.t + dur, x0: startX, x1: m.x });
    });
    cast[c.key] = { a: A, base: { x: cx, y: A.y, dir, s: A.s }, spec: c, moves, gt: gt2, nEnter };
  });
  for (const k in cast) {
    const E = cast[k];
    if (E.spec.hide || E.spec.pose !== "sit" || E.spec.seat === false) continue;
    if ((loc.seats || []).some((sx) => Math.abs(sx - E.spec.x) < 45)) continue;
    const cg = el("g", {});
    L.fgActors.insertBefore(cg, L.fgActors.firstChild);
    chair(cg, E.base.x, E.base.y, E.base.dir, E.base.s * (E.a.fig.look.hgt ?? 1));
  }
  env.wind = D.wind ? 1 : 0;
  var extraProps = [];
  if (OUTDOOR.includes(D.location) && D.birds !== false) extraProps.push(birds(L.mid, D.seed || 1));
  var actors = {};
  for (const k in cast) actors[k] = cast[k].a;
  var lines = D.lines;
  var acts = D.acts || [];
  var keepCast = {};
  castSpec.forEach((c) => {
    keepCast[c.key] = !!c.keep || !c.held;
  });
  directCast(actors, lines, acts, D.dur, keepCast);
  for (const k in cast) {
    if (cast[k].spec.hide) continue;
  }
  var zones = Object.values(cast).filter((c) => !c.spec.hide).map((c) => [c.spec.x - 72, c.spec.x + 72]).concat(D.keepOut || []);
  var bg = [];
  var crowdMode = D.crowd || "normal";
  var specs = (crowdMode === "none" ? [] : loc.crowd.filter((_, i) => crowdMode !== "light" || i % 2 === 0)).concat(D.extras || []);
  if (D.replaceCrowd) specs = D.extras || [];
  specs.forEach((sp, i) => {
    try {
      if (sp.kind === "walker") {
        const b = new BgFigure(L.bgActors, sp, loc.lanes, zones, i);
        bg.push({ draw: (t, tq) => b.draw(t, tq), y: b.y, g: b.g });
      } else if (sp.kind === "cyclist") {
        const c = new Cyclist(L.bgActors, sp, loc.lanes, zones, i);
        bg.push({ draw: (t, tq) => c.draw(t, tq), y: c.y, g: c.g });
      } else {
        const A = makeStander(L.bgActors, sp, loc.lanes, i);
        const lane = loc.lanes[sp.lane || "mid"];
        const y = A.y;
        bg.push({ draw: (t, tq) => {
          A.simTo(tq);
          setFigureClock(tq);
          A.fig.draw(A.state(t, tq, { x: A.x, y: A.y, dir: A.dir, s: A.s }));
        }, y, g: A.fig.g });
      }
    } catch (e) {
      warn("extra failed: " + e.message);
    }
  });
  loc.sortables.forEach((s) => bg.push({ draw() {
  }, y: s.y, g: s.g }));
  var beats = (D.beats || []).map((b) => ({ ...b, until: b.until ?? 1e9 }));
  var ov;
  var tagOf = (l) => ({ name: l.name || "NARRATOR", col: TAGS[l.speaker || "narrator"] || "#8a8f98" });
  var chunks = [];
  for (const l of lines) {
    let cur = [];
    const flush = () => {
      if (cur.length) {
        chunks.push({ t0: cur[0].t0 - 0.05, t1: cur[cur.length - 1].t1 + 0.28, words: cur, line: l });
        cur = [];
      }
    };
    l.words.forEach((w, i) => {
      cur.push(w);
      const punct = /[.!?;:,]$/.test(w.w);
      if (punct && cur.length >= 3 || cur.length >= 6 || /[.!?]$/.test(w.w)) flush();
    });
    flush();
  }
  for (let i = 0; i < chunks.length - 1; i++) chunks[i].t1 = Math.min(chunks[i].t1, chunks[i + 1].t0 - 0.02 > chunks[i].t0 ? Math.max(chunks[i].t1, chunks[i].t0 + 0.2) : chunks[i].t1);
  var capG = el("g", { opacity: 0 }, uiCaps);
  var capText = el("text", { x: 480, y: 506, "font-size": 27, "text-anchor": "middle", "font-family": 'Kalam, "Patrick Hand", sans-serif', "font-weight": 700, fill: "#1c1c1c", stroke: PAPER, "stroke-width": 6, "paint-order": "stroke", "stroke-linejoin": "round" }, capG);
  var tagG = el("g", { opacity: 0 }, uiCaps);
  var tagBg = el("rect", { x: 0, y: 0, height: 17, rx: 8.5, fill: "#fdfcf8", stroke: "#1c1c1c", "stroke-width": 1 }, tagG);
  var tagDot = el("circle", { cy: 8.5, r: 4, fill: "#888" }, tagG);
  var tagTx = el("text", { y: 12.5, "font-size": 11, "font-family": "Kalam, sans-serif", "font-weight": 700, fill: "#1c1c1c", "letter-spacing": 1 }, tagG);
  var lastChunk = -2;
  var lastHi = -2;
  var tspans = [];
  var setCaption = (t) => {
    const i = chunks.findIndex((c) => t >= c.t0 && t < c.t1);
    if (i !== lastChunk) {
      lastChunk = i;
      lastHi = -2;
      capText.textContent = "";
      tspans.length = 0;
      if (i < 0) {
        capG.setAttribute("opacity", "0");
        tagG.setAttribute("opacity", "0");
        return;
      }
      const c = chunks[i];
      c.words.forEach((w, k) => {
        const ts = el("tspan", {}, capText);
        ts.textContent = (k ? " " : "") + w.w;
        tspans.push(ts);
      });
      capG.setAttribute("opacity", "1");
      const tg = tagOf(c.line);
      tagTx.textContent = tg.name;
      tagDot.setAttribute("fill", tg.col);
      const tw_ = tg.name.length * 8.4 + 28;
      tagBg.setAttribute("width", String(tw_));
      tagDot.setAttribute("cx", "11");
      tagTx.setAttribute("x", "20");
      tagG.setAttribute("transform", `translate(${480 - tw_ / 2} 458)`);
      tagG.setAttribute("opacity", "1");
    }
    if (i >= 0) {
      const c = chunks[i];
      let hh = -1;
      c.words.forEach((w, k) => {
        if (w.t0 <= t + 0.02) hh = k;
      });
      if (hh !== lastHi) {
        lastHi = hh;
        tspans.forEach((ts, k) => {
          ts.setAttribute("fill", k === hh ? "#d4552b" : "#1c1c1c");
        });
      }
    }
  };
  if (D.badge) {
    const g = el("g", { transform: "translate(18 16)" }, ui);
    el("path", { d: "M0 0 L150 0 L150 22 L0 22Z", fill: "#fff", stroke: "#1c1c1c", "stroke-width": 1.2 }, g);
    el("rect", { x: 0, y: 0, width: 22, height: 22, fill: "#1c1c1c" }, g);
    const t1 = el("text", { x: 11, y: 16, "font-size": 12, fill: "#fff", "text-anchor": "middle", "font-family": "Kalam, sans-serif", "font-weight": 700 }, g);
    t1.textContent = "i";
    const t2 = el("text", { x: 28, y: 15.5, "font-size": 11, fill: "#1c1c1c", "font-family": "Kalam, sans-serif", "font-weight": 700 }, g);
    t2.textContent = "Info as of " + (D.month || "");
  }
  var TONES = { day: [255, 255, 255, 0], golden: [255, 170, 90, 0.22], night: [25, 40, 95, 0.42], cold: [110, 140, 230, 0.3], warm: [255, 190, 120, 0.2] };
  var toneRect = el("rect", { x: 0, y: 0, width: W, height: H, fill: "rgba(255,255,255,0)", style: "mix-blend-mode:multiply;pointer-events:none" });
  svg.insertBefore(toneRect, ui);
  var toneKeys = [{ t: -1, tod: D.tod || "day" }].concat((D.tones || []).slice().sort((a, b) => a.t - b.t));
  var toneAt = (t) => {
    let i = 0;
    for (let j = 0; j < toneKeys.length; j++) if (toneKeys[j].t <= t) i = j;
    const a = TONES[toneKeys[Math.max(0, i - 1)].tod] || TONES.day, b = TONES[toneKeys[i].tod] || TONES.day;
    const u = i === 0 ? 1 : clamp((t - toneKeys[i].t) / 0.8, 0, 1);
    const m = a.map((v, k) => lerp(v, b[k], u));
    return `rgba(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])},${m[3].toFixed(3)})`;
  };
  if (D.tod === "night" && D.glow) {
    const gl = el("radialGradient", { id: "glow" }, svg.querySelector("defs"));
    el("stop", { offset: 0, "stop-color": "#9ec8ff", "stop-opacity": 0.55 }, gl);
    el("stop", { offset: 1, "stop-color": "#9ec8ff", "stop-opacity": 0 }, gl);
    const r = el("ellipse", { cx: D.glow[0], cy: D.glow[1], rx: 200, ry: 150, fill: "url(#glow)", style: "mix-blend-mode:screen;pointer-events:none" });
    svg.insertBefore(r, ui);
  }
  var headY = (c) => c.base.y + c.base.s * (31.4 - 120) + (c.spec.pose === "sit" ? 16 * c.base.s : 0);
  var visible = Object.values(cast).filter((c) => !c.spec.hide);
  var xAt = (E, tq, fromEnter = true) => {
    const mv = fromEnter ? E.moves : E.moves.slice(E.nEnter);
    let x = fromEnter ? E.base.x : E.spec.x;
    for (const m of mv) {
      if (tq < m.t0) break;
      const u = clamp((tq - m.t0) / (m.t1 - m.t0), 0, 1);
      x = lerp(m.x0, m.x1, ease(u));
    }
    return x;
  };
  var camX = (E, t) => xAt(E, t, false);
  var camTarget = (k, t) => {
    const on = k.on && typeof k.on === "string" && cast[k.on] ? cast[k.on] : null;
    if (k.shot === "split") {
      const on2 = k.on || [];
      const a = camTarget({ ...k, shot: "single", on: on2[0] }, t), bb = camTarget({ ...k, shot: "single", on: on2[1] }, t);
      return { ...a, z: 1.55, B: { ...bb, z: 1.55 } };
    }
    if (typeof k.on === "object" && k.on) {
      const o = k.on;
      return { cx: o.x, cy: o.y, z: o.z ?? 2.5 };
    }
    if (k.shot === "wide" || visible.length === 0) return { cx: 480, cy: 270, z: D.wideZoom ?? 0.9 };
    const xs = visible.map((c) => camX(c, t));
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2, span = Math.max(...xs) - Math.min(...xs);
    if (k.shot === "medium" || !on && k.shot !== "wide") {
      const z = clamp(W * 0.8 / (span + 220), 1, 1.06);
      let cx = mid;
      if (on && !on.spec.hide) {
        const lim = W / 2 / z - 110, ox2 = camX(on, t);
        cx = clamp(cx, ox2 - lim, ox2 + lim);
      }
      return { cx, cy: 292, z };
    }
    const dir = on.base.dir, ox = camX(on, t);
    if (k.shot === "single") return { cx: ox + dir * 24, cy: 318, z: 1.8 };
    if (k.shot === "ots") {
      const partner = visible.find((c) => c !== on);
      const px = partner ? camX(partner, t) : ox;
      const lim = W / 2 / 2.7 - 80;
      return { cx: clamp(ox * 0.4 + px * 0.6, ox - lim, ox + lim), cy: headY(on) + 30, z: 2.7 };
    }
    return { cx: ox + dir * 6, cy: headY(on) + 22, z: D.closeZoom ?? 3.5 };
  };
  var camKeys = D.camera && D.camera.length ? D.camera : planCamera(lines, visible.map((c) => c.a.key), D.dur, acts, D.fadeIn !== false, D.pace === "fast");
  camKeys.sort((a, b) => a.t - b.t);
  window.__CAMERA = camKeys;
  var freezes = D.freezes || [];
  var punches = (D.punches || []).concat(camKeys.filter((k) => k.punch && k.t > 0.05).map((k) => ({ t: k.t, amt: 0.13 })));
  var FDT = 1 / 120;
  var OMEGA = 14;
  var followCache = /* @__PURE__ */ new Map();
  var follow = (id, t0, t, raw) => {
    if (t <= t0) return raw(t);
    let c = followCache.get(id);
    if (!c) {
      c = { x: [raw(t0)], v: [(raw(t0 + 0.02) - raw(t0)) / 0.02] };
      followCache.set(id, c);
    }
    const n = (t - t0) / FDT, ni = Math.ceil(n);
    while (c.x.length - 1 < ni) {
      const j = c.x.length;
      const x = c.x[j - 1], v = c.v[j - 1];
      const nv = v + (OMEGA * OMEGA * (raw(t0 + j * FDT) - x) - 2 * OMEGA * v) * FDT;
      c.v.push(nv);
      c.x.push(x + nv * FDT);
    }
    const i0 = Math.floor(n);
    return lerp(c.x[i0], c.x[Math.min(c.x.length - 1, i0 + 1)], n - i0);
  };
  var camTargetF = (i, t) => {
    const k = camKeys[i];
    const tg = camTarget(k, t);
    if (typeof k.on === "object" && k.on && !Array.isArray(k.on)) return tg;
    tg.cx = follow(i + "a", k.t, t, (tt) => camTarget(k, tt).cx);
    if (tg.B) tg.B = { ...tg.B, cx: follow(i + "b", k.t, t, (tt) => camTarget(k, tt).B.cx) };
    return tg;
  };
  var camBase = (t) => {
    let i = 0;
    for (let j = 0; j < camKeys.length; j++) if (camKeys[j].t <= t + 1e-6) i = j;
    const k = camKeys[i], tg = camTargetF(i, t);
    const end = camKeys[i + 1] ? camKeys[i + 1].t : D.dur;
    const u = clamp((t - k.t) / Math.max(0.1, end - k.t), 0, 1);
    let { cx, cy, z } = tg;
    if (k.move === "pan" && i > 0) {
      const pv = camTargetF(i - 1, t);
      const e = ease(clamp((t - k.t) / 0.9, 0, 1));
      cx = lerp(pv.cx, cx, e);
      cy = lerp(pv.cy, cy, e);
      z = lerp(pv.z, z, e);
    }
    const dr = k.drift;
    if (dr) {
      cx += dr[0] * u;
      cy += dr[1] * u;
      z *= 1 + dr[2] * u;
    } else if (k.move === "push") z *= 1 + 0.06 * u;
    else if (k.move === "pull") z *= 1 - 0.04 * u;
    else if (k.move === "crane") {
      cy -= 30 * u;
      z *= 1 - 0.03 * u;
    } else if (k.move !== "static") z *= 1 + 0.035 * u;
    const tt = t;
    cx += Math.sin(tt * 0.55) * 1.6 / z;
    cy += Math.cos(tt * 0.41) * 1.1 / z;
    return { cx, cy, z, shot: k.shot, B: tg.B };
  };
  var camAt = (t) => {
    const r = camBase(t);
    r.blur = 0;
    for (let i = 1; i < camKeys.length; i++) {
      const k = camKeys[i];
      if (!k.whip) continue;
      const a = k.t - 0.2, b = k.t + 0.14;
      const sg = k.whip === -1 ? -1 : 1;
      if (t >= a && t < b) {
        if (t < k.t) {
          const e = Math.pow((t - a) / 0.2, 2);
          r.cx += sg * e * W * 0.9 / r.z;
        } else {
          const e = 1 - easeOut((t - k.t) / 0.14);
          r.cx -= sg * e * W * 0.9 / r.z;
        }
        r.blur = 18 * Math.sin(Math.PI * (t - a) / (b - a));
      }
    }
    for (const p of punches) {
      const u = (t - p.t) / 0.34;
      if (u >= 0 && u < 1) r.z *= 1 + p.amt * (1 - easeOut(u));
    }
    return r;
  };
  window.__screenOf = (key, t) => {
    const E = cast[key];
    if (!E) return null;
    const c = camAt(ft(t));
    return [W / 2 + (xAt(E, onTwos(ft(t))) - c.cx) * c.z, H / 2 + (headY(E) - 10 * E.base.s - c.cy) * c.z];
  };
  var ft = (rt) => {
    const fr = freezes.find((q) => rt >= q.t && rt < q.t + q.dur);
    return fr ? fr.t : rt;
  };
  var faceRects = (rt) => {
    const t = ft(rt), c = camAt(t), tq = onTwos(t);
    const out = [];
    for (const E of visible) {
      const sx = (c.shot === "split" ? W / 4 : W / 2) + (xAt(E, tq) - c.cx) * c.z, sy = H / 2 + (headY(E) - c.cy) * c.z, h = 8.5 * E.base.s * c.z * 1.2;
      out.push([sx - h, sy - h, sx + h, sy + h]);
      if (c.shot === "split" && c.B) {
        const sxb = W * 0.75 + (xAt(E, tq) - c.B.cx) * c.B.z, syb = H / 2 + (headY(E) - c.B.cy) * c.B.z, hb2 = 8.5 * E.base.s * c.B.z * 1.2;
        out.push([sxb - hb2, syb - hb2, sxb + hb2, syb + hb2]);
      }
    }
    return out;
  };
  ov = createOverlays(beats, warn, faceRects, (k, t) => window.__screenOf(k, t), D.dur);
  window.__faces = faceRects;
  window.__uiCards = uiCards;
  var gt = gait({ kind: "walk", period: 1, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
  var swingArm = (a) => {
    const r = a * Math.PI / 180;
    return [41 + 31 * Math.sin(r), 46 + 31 * Math.cos(r)];
  };
  var bgOrder = bg.slice().sort((a, b) => a.y - b.y);
  bgOrder.forEach((b) => L.bgActors.appendChild(b.g));
  var CAMEO = { wide: 0, medium: 0.04, single: 0.14, ots: 0.2, close: 0.32 };
  var lastTq = -1;
  window.renderAt = (rt) => {
    const fr = freezes.find((q) => rt >= q.t && rt < q.t + q.dur);
    const t = fr ? fr.t : rt;
    const tq = onTwos(t);
    setFigureClock(tq);
    const c = camAt(t);
    svg.style.setProperty("--k", f(Math.pow(c.z, -0.55)));
    if (c.shot === "split" && c.B) {
      camA.setAttribute("transform", `translate(${W / 4} ${H / 2}) scale(${f(c.z)}) translate(${f(-c.cx)} ${f(-c.cy)})`);
      camA.setAttribute("clip-path", "url(#clipL)");
      camB.setAttribute("transform", `translate(${W * 0.75} ${H / 2}) scale(${f(c.B.z)}) translate(${f(-c.B.cx)} ${f(-c.B.cy)})`);
      camB.setAttribute("clip-path", "url(#clipR)");
      camB.style.display = "";
      splitLine.setAttribute("opacity", "1");
    } else {
      camA.setAttribute("transform", `translate(${W / 2} ${H / 2}) scale(${f(c.z)}) translate(${f(-c.cx)} ${f(-c.cy)})`);
      camA.removeAttribute("clip-path");
      camB.style.display = "none";
      splitLine.setAttribute("opacity", "0");
    }
    toneRect.setAttribute("fill", toneAt(rt));
    veilRect.setAttribute("opacity", String(CAMEO[c.shot] ?? 0));
    const wd = (Math.sin(t * 0.8) * 0.4 + 0.3) * (env.wind ? 2.4 : 1) + (env.wind ? Math.sin(t * 1.9) * 0.25 : 0);
    loc.draw(t, wd);
    extraProps.forEach((p) => p.draw(t, wd));
    for (const k in cast) {
      const E = cast[k];
      if (E.spec.hide) {
        E.a.fig.g.setAttribute("opacity", 0);
        continue;
      }
      E.a.simTo(tq);
      let base = E.base, st;
      const mv = E.moves.find((m) => tq >= m.t0 && tq <= m.t1), done = E.moves.filter((m) => tq > m.t1);
      if (E.moves.length) {
        let x = E.base.x;
        for (const m2 of E.moves) {
          if (tq < m2.t0) break;
          const u = clamp((tq - m2.t0) / (m2.t1 - m2.t0), 0, 1);
          x = lerp(m2.x0, m2.x1, ease(u));
        }
        const m = mv;
        base = { ...E.base, x, dir: mv ? mv.x1 >= mv.x0 ? 1 : -1 : E.base.dir };
        if (!mv && done.length) base.dir = E.base.dir;
        if (mv) {
          const dist = Math.abs(x - mv.x0);
          const phase = dist / (gt.stride / gt.duty * E.base.s);
          const go = Math.min(1, (tq - mv.t0) / 0.3, (mv.t1 - tq) / 0.3);
          st = E.a.state(t, tq, base);
          st.pose = "walk";
          st.walk = gt.pose(phase, clamp(go, 0, 1));
          const sw2 = Math.sin(phase * Math.PI * 2) * clamp(go, 0, 1);
          st.near = E.a.heldAt_(tq) ? [56, 57] : swingArm(-sw2 * 30);
          st.far = swingArm(sw2 * 30);
          st.nearHand = "rest";
          st.farHand = "rest";
          st.lean = 2;
          E.a.fig.draw(st);
          continue;
        }
      }
      st = E.a.state(t, tq, base);
      E.a.fig.draw(st);
    }
    const tight = c.z >= 1.6;
    for (const b of bg) {
      if (tight) {
        b.g.setAttribute("opacity", "0");
        continue;
      }
      b.g.setAttribute("opacity", "1");
      b.draw(t, tq);
    }
    if (tq !== lastTq) {
      lastTq = tq;
    }
    ov.update(rt);
    setCaption(rt);
    fx.style.filter = fr ? "grayscale(0.85) contrast(1.12)" : "";
    if (c.blur > 0.4) {
      hblur.setAttribute("stdDeviation", `${f(c.blur)} 0`);
      fx.setAttribute("filter", "url(#hblur)");
    } else fx.removeAttribute("filter");
    flash.setAttribute("opacity", f(fr ? 0.5 * (1 - clamp((rt - fr.t) / 0.14, 0, 1)) : 0));
    fade.setAttribute("opacity", f(Math.max(D.fadeIn === false ? 0 : 1 - rt / 0.35, D.fadeOut === false ? 0 : (rt - (D.dur - 0.35)) / 0.35, 0)));
  };
  window.DUR = D.dur;
  window.READY = true;
  document.fonts.ready.then(() => window.FONTS = true);
})();
