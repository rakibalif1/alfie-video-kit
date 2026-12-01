(() => {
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
  function taperPath(P, w0, w1, bulge = 1) {
    const n = P.length;
    if (n < 2) return "";
    const L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const u = i / (n - 1);
      const w = (lerp(w0, w1, u) + Math.sin(Math.PI * u) * bulge * Math.max(w0, w1) * 0.5) / 2;
      L.push([P[i][0] - dy * w, P[i][1] + dx * w]);
      R.push([P[i][0] + dy * w, P[i][1] - dx * w]);
    }
    return "M" + L.map(pt).join("L") + "L" + R.reverse().map(pt).join("L") + "Z";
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
          const q2 = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)];
          const dx = q2[0] - o[0], dy = q2[1] - o[1], l = Math.hypot(dx, dy) || 1;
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

  // src/figure.ts
  var X = (o) => ({ bL: 0, bR: 0, ang: 0, lid: 1, big: 1, ring: 0, curve: 0.08, skew: 0, mo: 1, gape: 0, happy: 0, blush: 0, sweat: 0, vein: 0, puff: 0, ...o });
  var EXPRESSIONS = {
    neutral: X({}),
    worried: X({ bL: 0.45, bR: 0.55, ang: 0.95, curve: -0.55, sweat: 1, mo: 0.9, lid: 1.05 }),
    shocked: X({ bL: 1, bR: 1, big: 1.55, ring: 1, curve: 0, mo: 1.5, gape: 0.85, lid: 1.1 }),
    relieved: X({ bL: 0.35, bR: 0.4, ang: 0.55, lid: 0.55, curve: 0.85, puff: 1, mo: 0.85 }),
    sly: X({ bL: 0.95, bR: -0.25, ang: -0.25, lid: 0.55, curve: 0.5, skew: 1, mo: 0.85 }),
    happy: X({ bL: 0.45, bR: 0.45, happy: 1, curve: 1, blush: 1, mo: 1.25 }),
    angry: X({ bL: -0.65, bR: -0.65, ang: -1, lid: 0.78, curve: -0.75, vein: 1, mo: 1.2 }),
    sad: X({ bL: 0.25, bR: 0.3, ang: 1, lid: 0.8, curve: -0.85, mo: 0.8 }),
    thinking: X({ bL: 0.5, bR: -0.1, ang: -0.1, lid: 0.85, curve: -0.1, skew: -0.6, mo: 0.8 })
  };
  var A1 = 17;
  var A2 = 16;
  var hairCol = (l) => l.hair.color;
  function createFigure(parent, look, opts = {}) {
    const pw = 0.82;
    const g = el("g", {}, parent);
    const shadow = el("path", { d: "M8 120 Q40 124 74 120 Q40 117 8 120Z", fill: "#1c1c1c", opacity: 0.16 }, g);
    const lowerSkirt = look.lower === "skirt";
    const legs = [limb(g, lowerSkirt ? 3.4 : 4.6, pw), limb(g, lowerSkirt ? 3.4 : 4.6, pw)];
    if (!lowerSkirt) legs.forEach((l) => solid(l, look.trousers));
    const shoes = [blot(g, look.shoes || "#1c1c1c"), blot(g, look.shoes || "#1c1c1c")];
    const skirt = lowerSkirt ? paint(g, look.trousers, pw) : null;
    const ug = el("g", {}, g);
    const topCol = look.top.color;
    const farArm = limb(ug, 3.8, pw);
    solid(farArm, topCol);
    const farHand = el("g", {}, ug);
    const farHandP = shape(farHand, pw * 0.9);
    const farHandF = pen(farHand, pw * 0.7);
    const neck = pen(ug, pw);
    const body = paint(ug, topCol, pw);
    const accent = look.top.accent ? paint(ug, look.top.accent, pw * 0.7) : null;
    const shirt = shape(ug, pw * 0.7, look.top.shirt || "#f4f1ea");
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
    const nearArm = limb(ug, 3.8, pw);
    solid(nearArm, topCol);
    const nearHand = el("g", {}, ug);
    const nearHandP = shape(nearHand, pw * 0.9);
    const nearHandF = pen(nearHand, pw * 0.7);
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
    const self = { g, look, ug, heldKinds, pw };
    const getHandNode = (n) => n;
    const handShape = (G, P, F, style, pos, ang) => {
      setA(G, "transform", `translate(${f(pos[0])} ${f(pos[1])}) rotate(${f(ang)})`);
      let pd = "M-1.8 0 a2 2.3 0 1 0 4 0 a2 2.3 0 1 0 -4 0Z", fd = "";
      if (style === "open") {
        pd = "M-1.6 0 a2 2.6 0 1 0 3.6 0 a2 2.6 0 1 0 -3.6 0Z";
        fd = "M1.6 -1.6 l2.4 -1 M2.1 -0.2 l2.7 0 M1.7 1.4 l2.4 1.1";
      } else if (style === "point") {
        fd = "M1.4 -0.8 L6.2 -1.1";
      } else if (style === "rest") {
        pd = "M-1.6 0 a1.8 2.2 0 1 0 3.6 0 a1.8 2.2 0 1 0 -3.6 0Z";
      }
      setD(P, pd);
      setD(F, fd);
    };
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
        hip = [37 + S.sway * 0.3, 88];
        ank = [[50, 118.4], [55, 118.4]];
      } else if (S.pose === "walk" && S.walk) {
        hip = S.walk.hip;
        ank = [S.walk.feet[0].ankle, S.walk.feet[1].ankle];
        knees = [S.walk.feet[0].knee, S.walk.feet[1].knee];
      }
      const dy = hip[1] - 72, dx = hip[0] - 40;
      for (let i = 0; i < 2; i++) {
        const k = knees ? knees[i] : joint(hip, ank[i], 24.2, 24.2, 1);
        legs[i].draw([hip, k, ank[i]], [0.3, 0.8]);
        shoe(shoes[i], ank[i], S.pose === "walk" && S.walk ? S.walk.feet[i].pitch : 0);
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
      const sw2 = look.sw ?? 7.6, hemY = look.top.kind === "jumper" || look.top.kind === "polo" ? 83 : look.top.kind === "shirt" ? 82 : 88;
      const wL = sw2 + 0.4 + S.breathe * 0.2, wR = sw2 - 0.6 + S.breathe * 0.2, spread = look.hem ?? 0;
      const hemL = 30.8 - spread, hemR = 50.2 + spread;
      const edgeL = (y) => lerp(sh[0] - wL, hemL, (y - sh[1]) / (hemY - sh[1]));
      const edgeR = (y) => lerp(sh[0] + wR, hemR, (y - sh[1]) / (hemY - sh[1]));
      setD(body, `M${f(sh[0] - wL)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.8)} ${f(sh[0] + wR)} ${f(sh[1] + 1)} Q${f(edgeR(66) + 0.6)} ${f(66)} ${f(hemR)} ${f(hemY)} Q${f((hemL + hemR) / 2)} ${f(hemY + 1.6)} ${f(hemL)} ${f(hemY)} Q${f(edgeL(66) - 0.4)} ${f(66)} ${f(sh[0] - wL)} ${f(sh[1] + 1)}Z`);
      setD(neck, `M${f(sh[0] - 1.8)} ${f(sh[1] - 3.2)} L${f(sh[0] - 1.8)} ${f(sh[1] + 0.6)} M${f(sh[0] + 2.6)} ${f(sh[1] - 3.2)} L${f(sh[0] + 2.6)} ${f(sh[1] + 0.8)}`);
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
      }
      if (accent) setD(accent, acc);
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
        setD(hat, k === "hardhat" ? `M${f(hc[0] - 6.2)} ${f(hc[1] - 3.2)} Q${f(hc[0] - 6.6)} ${f(hc[1] - 9.8)} ${f(hc[0])} ${f(hc[1] - 10.4)} Q${f(hc[0] + 6.4)} ${f(hc[1] - 9.8)} ${f(hc[0] + 6)} ${f(hc[1] - 3.4)} L${f(hc[0] + 8.2)} ${f(hc[1] - 3)} L${f(hc[0] + 8)} ${f(hc[1] - 2)} L${f(hc[0] - 6.8)} ${f(hc[1] - 2.2)}Z` : `M${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)} Q${f(hc[0] - 6.4)} ${f(hc[1] - 9.4)} ${f(hc[0])} ${f(hc[1] - 10.2)} Q${f(hc[0] + 6)} ${f(hc[1] - 9.8)} ${f(hc[0] + 5.8)} ${f(hc[1] - 4.2)} L${f(hc[0] + 9.4)} ${f(hc[1] - 3.4)} L${f(hc[0] + 9.2)} ${f(hc[1] - 2)} Q${f(hc[0] + 2)} ${f(hc[1] - 3)} ${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)}Z`);
        setD(hatLine, k === "hardhat" ? `M${f(hc[0])} ${f(hc[1] - 10.4)} L${f(hc[0])} ${f(hc[1] - 3)}` : "");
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
      const nt = S.near, ft = S.far;
      const bendN = S.nearBend ?? -1;
      const elbN = joint(shN, nt, A1, A2, bendN), elbF = joint(shF, ft, A1, A2, -1);
      farArm.draw([shF, elbF, ft], [0.2, 0.5]);
      nearArm.draw([shN, elbN, nt], [0.2, 0.4]);
      const angN = Math.atan2(nt[1] - elbN[1], nt[0] - elbN[0]) * 180 / Math.PI, angF = Math.atan2(ft[1] - elbF[1], ft[0] - elbF[0]) * 180 / Math.PI;
      const hN = [nt[0] + Math.cos(angN * Math.PI / 180) * 1.2, nt[1] + Math.sin(angN * Math.PI / 180) * 1.2];
      const hF = [ft[0] + Math.cos(angF * Math.PI / 180) * 1.2, ft[1] + Math.sin(angF * Math.PI / 180) * 1.2];
      handShape(farHand, farHandP, farHandF, S.farHand, hF, angF);
      handShape(nearHand, nearHandP, nearHandF, S.nearHand, hN, angN);
      for (const k in heldKinds) heldKinds[k].setAttribute("opacity", 0);
      if (S.held && S.held !== "none") {
        const h = getHeld(S.held);
        h.setAttribute("opacity", 1);
        setA(heldG, "transform", `translate(${f(hN[0] + 1.6)} ${f(hN[1] - 4.2)}) rotate(${f(S.heldRot)})`);
      }
      if (nt[1] < 44) {
        ug.insertBefore(nearArm.g, hg);
        ug.insertBefore(nearHand, hg);
      } else {
        ug.appendChild(nearArm.g);
        ug.appendChild(nearHand);
      }
      ug.appendChild(heldG);
    };
    self.shadow = shadow;
    return self;
  }
  var _clock = 0;

  // src/cast.ts
  var HOSTS = {
    // ALIF: calm, dark short hair, glasses, dark blazer. Pronounced "Aleef", always spelled ALIF.
    alif: { id: "alif", name: "ALIF", top: { kind: "blazer", color: "#2d303b", shirt: "#f4f1ea" }, trousers: "#35363e", shoes: "#1c1c1c", hair: { style: "short", color: "#1e1a1a" }, glasses: "round", sw: 7.4 },
    // SAM: curly dark hair, light jumper with an orange band.
    sam: { id: "sam", name: "SAM", top: { kind: "jumper", color: "#efe8d6", accent: "#e6853a" }, trousers: "#3c4b66", shoes: "#1c1c1c", hair: { style: "curly", color: "#2a1f1c" }, sw: 7.8 }
  };
  var EXTRAS = {
    uni_admin: { id: "uni_admin", name: "ADMIN", top: { kind: "cardigan", color: "#8a7aa8", shirt: "#f4f1ea" }, trousers: "#4a4d57", hair: { style: "bun", color: "#6b6b70" }, glasses: "round", lanyard: "#4c7399", held: "folder", hem: 1 },
    landlord: { id: "landlord", name: "LANDLORD", hgt: 1, sw: 8.6, hem: 2.2, top: { kind: "polo", color: "#8a9a62" }, trousers: "#6b5a44", hair: { style: "grey", color: "#b9b6ae" }, facial: "beard", held: "keys" },
    council_officer: { id: "council_officer", name: "COUNCIL", top: { kind: "blazer", color: "#4c7399", shirt: "#f4f1ea" }, lower: "skirt", trousers: "#3d5875", hair: { style: "bob", color: "#3a2a22" }, lanyard: "#c4574f", held: "tablet", sw: 6.8 },
    slick_sid: { id: "slick_sid", name: "SLICK SID", sw: 7, top: { kind: "suit", color: "#4a3b66", shirt: "#f4f1ea" }, trousers: "#3a2f52", shoes: "#5a2424", hair: { style: "slick", color: "#1a1a1a" }, glasses: "shades", facial: "stache", tie: "#c4574f", pocketSquare: "#e6853a", stripes: true, held: "clipboard" },
    warehouse_supervisor: { id: "warehouse_supervisor", name: "SUPERVISOR", sw: 8.4, hem: 1.6, top: { kind: "vest", color: "#e0a43e", accent: "#e8e8dc", shirt: "#f4f1ea" }, trousers: "#33363f", shoes: "#4a3a2a", hair: { style: "short", color: "#3a2a22" }, hat: { kind: "hardhat", color: "#f2d24a" }, facial: "stubble", held: "clipboard" },
    recruiter: { id: "recruiter", name: "RECRUITER", top: { kind: "shirt", color: "#5f9ea0", shirt: "#f4f1ea" }, trousers: "#33363f", hair: { style: "pony", color: "#7a4a2a" }, lanyard: "#e6853a", headset: true, held: "tablet", sw: 6.9 },
    // plain background folk
    student_a: { id: "student_a", name: "", top: { kind: "jumper", color: "#c4574f" }, trousers: "#33363f", hair: { style: "short", color: "#3a2a22" } },
    student_b: { id: "student_b", name: "", top: { kind: "jumper", color: "#4c7399" }, trousers: "#40434c", hair: { style: "bun", color: "#2a1f1c" } },
    shopper: { id: "shopper", name: "", top: { kind: "coat", color: "#e0a43e" }, trousers: "#40434c", hair: { style: "bob", color: "#2a1f1c" } }
  };
  function resolveLook(key, override = {}) {
    const base = HOSTS[key] || EXTRAS[key];
    if (!base) throw new Error("unknown cast key: " + key + " (hosts: " + Object.keys(HOSTS) + "; extras: " + Object.keys(EXTRAS) + ")");
    return { ...base, ...override, top: { ...base.top, ...override.top || {} }, hair: { ...base.hair, ...override.hair || {} } };
  }

  // src/dev_faces.ts
  var svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", height: "100%" });
  svg.style.color = "#1c1c1c";
  document.body.appendChild(svg);
  var q = new URLSearchParams(location.search);
  var row = (keys, names, y, s, shape2 = "A") => {
    keys.forEach((k, i) => {
      const fig = createFigure(svg, resolveLook(k));
      const ex = EXPRESSIONS[names[i % names.length]];
      const st = { x: 60 + i * (W - 120) / (keys.length - 1 || 1), y, dir: 1, s, expr: ex, tilt: 0, nod: 0, lookX: 0.5, lookY: 0, sway: 0, lean: 0, shLift: 0, breathe: 0, trem: 0, near: [46, 77], far: [37, 76], nearHand: "rest", farHand: "rest", mouth: shape2, mouthOpen: 0.6, blink: 1, pose: "stand", held: EXTRAS[k]?.held || "none", heldRot: 0 };
      fig.draw(st);
    });
  };
  var mode = q.get("m") || "expr";
  if (mode === "zoom") {
    const names = Object.keys(EXPRESSIONS);
    names.forEach((n, i) => {
      const fig = createFigure(svg, resolveLook(i % 2 ? "sam" : "alif"));
      const sh = ["A", "C", "D", "E", "B", "A", "C", "D", "F"][i];
      fig.draw({ x: 55 + i * 106, y: 640, dir: 1, s: 5.5, expr: EXPRESSIONS[n], tilt: 0, nod: 0, lookX: 0.5, lookY: 0, sway: 0, lean: 0, shLift: 0, breathe: 0, trem: 0, near: [46, 77], far: [37, 76], nearHand: "rest", farHand: "rest", mouth: sh, mouthOpen: 0.7, blink: 1, pose: "stand", held: "none", heldRot: 0 });
    });
    svg.setAttribute("viewBox", "0 0 960 270");
    svg.style.setProperty("--k", "0.5");
  } else if (mode === "expr") {
    const names = Object.keys(EXPRESSIONS);
    row(names.map((_, i) => i % 2 ? "sam" : "alif"), names, 300, 1.7);
    row(names.map(() => "alif"), names, 500, 1.7, "C");
  } else {
    const ks = Object.keys(EXTRAS).slice(0, 6);
    row(["alif", "sam", ...ks], ["neutral"], 300, 1.5);
    row(Object.keys(EXTRAS).slice(6), ["happy"], 500, 1.5, "C");
  }
  window.READY = true;
})();
