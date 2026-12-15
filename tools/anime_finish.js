/* anime_finish.js - shared "anime finishing" layer for HyperFrames collage films. Own code (Dec 15 2026).
 * Browser script. Inline it into index.html (build scripts read this file and paste it into a <script>), then:
 *   AnimeFinish.mount({ root:"#film", W:1920, H:1080, dur:DUR, tl, grade:"navy" });   // grade, haze, halation, vignette, grain (top layer)
 *   AnimeFinish.cam(tl, "#planeFg", at, dur, { to:1.09, dx:-30, dy:-12 });             // slow camera, rate based, per plane
 *   AnimeFinish.glow("#bigword", "#F2A541", 1);                                       // multi-radius glow on ONE hero (drop-shadow stack)
 *   AnimeFinish.dof("#planeBg", { blur:6, sat:.75, dim:.85 });                         // soft out-of-focus plane
 *   AnimeFinish.pull(tl, "#planeBg", at, dur, { from:7, to:0 });                       // focus pull
 *   AnimeFinish.twos(tl, [".tag",".big"], 12);                                         // paper boil / stepped jitter at 12 fps
 *   AnimeFinish.stepEase("power3.out", dur, 12)                                        // ease sampled on twos for entrances
 *   AnimeFinish.punch(tl, "#cam", at)                                                  // impact kit: zoom punch + 2-frame flash + shake (earned beats only)
 *   AnimeFinish.outline("#cutout", 5, "#F4EDE1")                                       // sticker edge
 * Everything is driven by the GSAP timeline so renders are deterministic (no wall-clock, no Math.random).
 */
(function () {
  const AF = {};
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x) - 0.5; };
  const GRADES = {
    navy: { shadow: "rgba(20,33,61,.34)", mid: "rgba(242,165,65,.10)", lift: "rgba(20,33,61,.10)", halo: "rgba(255,150,90,.13)" },
    warm: { shadow: "rgba(60,30,20,.26)", mid: "rgba(242,165,65,.18)", lift: "rgba(60,30,20,.08)", halo: "rgba(255,170,90,.16)" },
    red:  { shadow: "rgba(40,16,24,.34)", mid: "rgba(209,73,91,.14)", lift: "rgba(40,16,24,.10)", halo: "rgba(255,110,90,.16)" },
    teal: { shadow: "rgba(16,40,44,.30)", mid: "rgba(42,157,143,.12)", lift: "rgba(16,40,44,.09)", halo: "rgba(150,255,230,.10)" },
  };
  AF.GRADES = GRADES;

  /** Top-of-film finishing layers. Call once. Returns { setGrade(name) }. */
  AF.mount = function (o) {
    const root = document.querySelector(o.root || "#film"), g = GRADES[o.grade || "navy"], W = o.W || 1920, H = o.H || 1080;
    const mk = (id, css) => { const d = document.createElement("div"); d.id = id; d.style.cssText = "position:absolute;inset:0;pointer-events:none;" + css; root.appendChild(d); return d; };
    // 1. grade: cool shadows via multiply, warm mids via soft-light, lifted blacks (matching black level for photos, vectors and type)
    mk("af_shadow", `z-index:60;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,${g.shadow} 100%);mix-blend-mode:multiply;`);
    mk("af_mid", `z-index:61;background:${g.mid};mix-blend-mode:soft-light;`);
    mk("af_lift", `z-index:62;background:${g.lift};mix-blend-mode:lighten;`);
    // 2. haze: depth fade from the top (distant plane lighter)
    mk("af_haze", `z-index:63;background:linear-gradient(180deg,rgba(244,237,225,.13) 0%,rgba(244,237,225,0) 45%);mix-blend-mode:screen;`);
    // 3. halation: faint warm bloom from the upper-left light source, drifts slowly
    const halo = mk("af_halo", `z-index:64;background:radial-gradient(ellipse 60% 55% at 28% 24%,${g.halo},rgba(0,0,0,0) 70%);mix-blend-mode:screen;`);
    // 4. vignette 30%
    mk("af_vig", `z-index:65;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 52%,rgba(8,12,24,.46) 100%);`);
    // 5. grain last: seeded noise, 8% opacity, jittered at 12 fps
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg"); svg.setAttribute("width", W + 160); svg.setAttribute("height", H + 160); svg.id = "af_grain";
    svg.style.cssText = "position:absolute;left:-80px;top:-80px;z-index:66;pointer-events:none;opacity:.2;mix-blend-mode:multiply;";
    svg.innerHTML = `<filter id="af_gf"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.4  0 0 0 0.9 0"/></filter><rect width="100%" height="100%" filter="url(#af_gf)"/>`;
    root.appendChild(svg);
    const c = { t: 0 };
    o.tl.fromTo(c, { t: 0 }, { t: o.dur, duration: o.dur, ease: "none", immediateRender: false, onUpdate: () => {
      const k = Math.floor(c.t * 12);
      svg.style.translate = Math.round(hash(1, k) * 70) + "px " + Math.round(hash(2, k) * 70) + "px";
      halo.style.opacity = (0.85 + 0.15 * Math.sin(c.t * 0.9)).toFixed(3);
    } }, 0);
    return { setGrade(name) { const n = GRADES[name]; if (!n) return; document.getElementById("af_shadow").style.background = `linear-gradient(180deg,rgba(0,0,0,0) 40%,${n.shadow} 100%)`; document.getElementById("af_mid").style.background = n.mid; document.getElementById("af_lift").style.background = n.lift; } };
  };

  /** Slow rate-based camera on a plane (use different `to` per plane for parallax: bg 1.02, mid 1.05, fg 1.09). */
  AF.cam = function (tl, sel, at, dur, o) {
    o = o || {};
    tl.fromTo(sel, { scale: o.from || 1, x: o.x0 || 0, y: o.y0 || 0, transformOrigin: o.origin || "50% 50%" },
      { scale: o.to || 1.05, x: (o.x0 || 0) + (o.dx || 0), y: (o.y0 || 0) + (o.dy || 0), duration: dur, ease: "none", immediateRender: false }, at);
  };

  /** Multi-radius glow on one hero: hot core, sharp falloff, colour shifts outward. Highlights only. */
  AF.glow = function (sel, color, k) {
    k = k == null ? 1 : k; color = color || "#F2A541";
    document.querySelectorAll(sel).forEach((el) => {
      el.style.filter = `drop-shadow(0 0 ${4 * k}px rgba(255,244,214,.95)) drop-shadow(0 0 ${16 * k}px ${color}) drop-shadow(0 0 ${46 * k}px ${color}99)`;
    });
  };

  /** Static depth-of-field look for a plane that is not in focus. */
  AF.dof = function (sel, o) {
    o = o || {};
    document.querySelectorAll(sel).forEach((el) => { el.style.filter = `blur(${o.blur == null ? 6 : o.blur}px) saturate(${o.sat == null ? 0.75 : o.sat}) brightness(${o.dim == null ? 0.88 : o.dim})`; });
  };
  /** Focus pull: animate blur on a plane. */
  AF.pull = function (tl, sel, at, dur, o) {
    const s = o.sat == null ? 0.75 : o.sat, d = o.dim == null ? 0.88 : o.dim;
    tl.fromTo(sel, { filter: `blur(${o.from}px) saturate(${s}) brightness(${d})` }, { filter: `blur(${o.to}px) saturate(${s}) brightness(${d})`, duration: dur, ease: "power2.inOut", immediateRender: false }, at);
  };

  /** Ease sampled at `fps` (on twos = 12) so entrances feel hand-timed. */
  AF.stepEase = function (base, dur, fps) {
    const e = gsap.parseEase(base), n = Math.max(1, Math.round(dur * (fps || 12)));
    return (p) => e(p >= 1 ? 1 : Math.floor(p * n) / n);
  };

  /** Paper boil: tiny stepped jitter on text/tags at 12 fps (deterministic). */
  AF.twos = function (tl, sels, fps, amp) {
    const els = [].concat(sels).flatMap((s) => [...document.querySelectorAll(s)]); fps = fps || 12; amp = amp == null ? 2.4 : amp;
    const c = { t: 0 }, D = tl.duration() || 60;
    tl.fromTo(c, { t: 0 }, { t: D, duration: D, ease: "none", immediateRender: false, onUpdate: () => {
      const k = Math.floor(c.t * fps);
      els.forEach((el, i) => { el.style.translate = (hash(i, k) * amp).toFixed(2) + "px " + (hash(i + 50, k) * amp).toFixed(2) + "px"; });
    } }, 0);
  };

  /** Sticker edge round a cut-out (cream outline, soft shadow). */
  AF.outline = function (sel, px, color) {
    px = px || 5; color = color || "#F4EDE1";
    document.querySelectorAll(sel).forEach((el) => { el.style.filter = [[px, 0], [-px, 0], [0, px], [0, -px]].map((p) => `drop-shadow(${p[0]}px ${p[1]}px 0 ${color})`).join(" ") + " drop-shadow(0 12px 14px rgba(0,0,0,.4))"; });
  };

  /** Impact kit for an EARNED beat: zoom punch, 2-frame flash, small shake. `flashSel` is a full-frame white div. */
  AF.punch = function (tl, sel, at, flashSel) {
    tl.fromTo(sel, { scale: 1.0 }, { scale: 1.07, duration: 0.08, ease: "power4.out", immediateRender: false }, at);
    tl.to(sel, { scale: 1.0, duration: 0.5, ease: "power2.out", immediateRender: false }, at + 0.08);
    [[0, 8, -5], [1, -7, 6], [2, 5, 4], [3, -4, -3], [4, 2, 2], [5, 0, 0]].forEach(([i, x, y]) => tl.set(sel, { x, y }, at + i / 24));
    if (flashSel) { tl.set(flashSel, { opacity: 0.85 }, at); tl.set(flashSel, { opacity: 0 }, at + 2 / 24); }
  };

  window.AnimeFinish = AF;
})();
