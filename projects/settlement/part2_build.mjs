// PART 2 (script sections 5 Lords, 6 fast lanes, 7 practical tips). Same collage kit/figures as the approved test.
import { readFileSync, writeFileSync } from "node:fs";
import { RFONTS, RCSS, RDEFS, RHELPERS, ransom, reseed } from "./ransom-kit.mjs";
import { fig as figBase, FIGCSS } from "./figs.mjs";
import { baseCss } from "./css_base.mjs";
reseed(33);
const LINES = JSON.parse(readFileSync("audio/lines.json", "utf8"));
const DUR = +(LINES.at(-1).start + LINES.at(-1).dur + 0.35).toFixed(2), W = 1920, H = 1080;
const SFX = []; const cue = (t, n, g = 1) => SFX.push([+t.toFixed(2), n, g]);
const J = []; // timeline js lines
const FIGS = [];

// ---------- html helpers (as test) ----------
const photo = (id, src, x, y, w, h, rot = 0, o = {}) => `<div class="ph ${o.cls || ""}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);">
  <div class="blk" style="background:${o.blk || "#C8302B"}"></div>
  <div class="frm"><div class="pic" id="${id}_i" style="background-image:url(${src});background-size:${o.size || "cover"};background-position:${o.pos || "center"};"></div></div>
  ${o.tape === false ? "" : `<div class="tape" style="left:${w / 2 - 70}px;top:-22px;transform:rotate(${rot * -1 - 3}deg)"></div>`}</div>`;
const tag = (id, text, x, y, cls = "") => `<div class="tag ${cls}" id="${id}" style="left:${x}px;top:${y}px">${text}</div>`;
const typed = (id, text, x, y, cls = "") => `<div class="typ ${cls}" id="${id}" style="left:${x}px;top:${y}px">${[...text].map((c, i) => `<span id="${id}_${i}">${c === " " ? "&nbsp;" : c}</span>`).join("")}</div>`;
const big = (id, text, x, y, size, cls = "") => `<div class="big ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${size}px">${text}</div>`;
const paper = (id, base) => base === "cork" ? `<div class="cork" id="${id}"></div>` : `<div class="paper" id="${id}" style="background:${base}"></div>`;
const scene = (id, inner) => `<div class="scene" id="${id}">${inner}</div>`;
const card = (id, x, y, w, h, rot, inner) => `<div class="card" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)">${inner}</div>`;
// new: Hansard quote card, name plate, sticky note
const OPL = "Hansard text re-typeset. Parliamentary information under the Open Parliament Licence v3.0";
const hans = (id, x, y, w, h, rot, label, quote, size = 60, src = OPL) => card(id, x, y, w, h, rot, `<div class="hl0">${label}</div><div class="hq" style="font-size:${size}px">${quote}</div><div class="src">${src}</div>`);
const nplate = (id, x, y, name, sub, rot = -2) => `<div class="npl" id="${id}" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg)"><div class="nn">${name}</div><div class="ns">${sub}</div></div>`;
const note = (id, x, y, w, h, rot, color, inner, size = 76) => `<div class="note" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);background:${color};font-size:${size}px"><span class="pin"></span>${inner}</div>`;
const hl = (s) => `<span class="hlt">${s}</span>`;

// fig with mouth ellipse (flaps while the speaker's line plays) + registry for the life updater
const SPK = { alif: "S", sam: "A" };
const fig = (id, who, x, y, s, flip, a, b) => {
  FIGS.push({ id, spk: SPK[who], a, b });
  let h = figBase(id, who, x, y, s, flip);
  const mouth = `<ellipse class="mo" cx="150" cy="156" rx="13" ry="9" fill="#5A1512" stroke="#1B1613" stroke-width="3" style="opacity:0"/>`;
  const k = h.lastIndexOf("</g>\n  </svg>");
  return h.slice(0, k) + mouth + h.slice(k);
};

// ---------- timeline emitters (they also add sfx cues) ----------
const sfx = (t, n, g) => cue(t, n, g);
const pop = (sel, at) => { J.push(`popT(${JSON.stringify(sel)},${at});`); sfx(at, "pop", .6); };
const slam = (sel, at) => { J.push(`slamT(${JSON.stringify(sel)},${at});`); sfx(at, "paper-tap", 1.5); };
const cardIn = (sel, at, rot) => { J.push(`cardIn(${JSON.stringify(sel)},${at},${rot});`); sfx(at, "paper-slide", 1); };
const ransomOn = (sel, at, gap = .07) => { J.push(`ransomIn(${JSON.stringify(sel)},${at},${gap});`); sfx(at, "paper-tap", 1.2); };
const hlOn = (sel, at, d = .4) => { J.push(`hl(${JSON.stringify(sel)},${at},${d});`); sfx(at, "marker", .6); };
const phIn = (id, at, from, rot, end, z0 = 1, z1 = 1.14) => { J.push(`ph(${JSON.stringify(id)},${at},${JSON.stringify(from)},${rot},${end},${z0},${z1});`); sfx(at, "paper-slide", 1); };
const figIn = (id, at, fromX, faceKind, arms = []) => {
  J.push(`figIn(${JSON.stringify(id)},${at},${fromX});face(${JSON.stringify(id)},${JSON.stringify(faceKind)},${at});`); sfx(at, "whoosh", .5);
  arms.forEach(([side, deg, dt]) => J.push(`arm(${JSON.stringify(id)},${JSON.stringify(side)},${deg},${(at + dt).toFixed(2)});`));
};
const react = (id, kind, at, tiltDeg) => { J.push(`face(${JSON.stringify(id)},${JSON.stringify(kind)},${at});`); if (tiltDeg !== undefined) J.push(`tilt(${JSON.stringify(id)},${tiltDeg},${at});`); };
const typeIn = (id, text, at, cps) => { J.push(`typeIn(${JSON.stringify(id)},${JSON.stringify(text)},${at},${cps});`); for (let i = 0; i < text.length; i++) if (text[i] !== " ") sfx(at + i / cps, "key-press", .55); };
const draw = (sel, at, d) => { J.push(`draw(${JSON.stringify(sel)},${at},${d});`); sfx(at, "marker", .8); };
const noteIn = (sel, at, y0 = -500) => { J.push(`noteIn(${JSON.stringify(sel)},${at},${y0});`); sfx(at, "paper-tap", 1.3); };
const counter = (id, at, dur, target) => { J.push(`counter(${JSON.stringify(id)},${at},${dur},${target});`); for (let i = 0; i < 6; i++) sfx(at + i * dur / 6, "key-press", .5); };

// ---------- scenes ----------
const CLOCK = `<svg viewBox="0 0 400 400" width="620" height="620"><circle cx="200" cy="200" r="184" fill="#FBF8F0" stroke="#141210" stroke-width="12"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${200 + 150 * Math.sin(a)}" y1="${200 - 150 * Math.cos(a)}" x2="${200 + 170 * Math.sin(a)}" y2="${200 - 170 * Math.cos(a)}" stroke="#141210" stroke-width="10" stroke-linecap="round"/>`; }).join("")}<g id="clkH"><line x1="200" y1="200" x2="200" y2="112" stroke="#141210" stroke-width="16" stroke-linecap="round"/></g><g id="clkM"><line x1="200" y1="200" x2="200" y2="52" stroke="#C8302B" stroke-width="10" stroke-linecap="round"/></g><circle cx="200" cy="200" r="14" fill="#141210"/></svg>`;
const FOLDER = (w) => `<svg viewBox="0 0 500 380" width="${w}"><path d="M20 60 h170 l40 40 h250 v260 h-460z" fill="#E4B94A" stroke="#141210" stroke-width="8" stroke-linejoin="round"/><rect x="50" y="130" width="400" height="190" fill="#FBF8F0" stroke="#141210" stroke-width="6" transform="rotate(-3 250 225)"/><path d="M20 140 h460 v220 h-460z" fill="#F2C230" stroke="#141210" stroke-width="8" stroke-linejoin="round"/><text x="250" y="262" text-anchor="middle" font-family="Anton" font-size="54" fill="#141210">PAYSLIPS + TAX</text></svg>`;
const PAYSLIP = (id, x, y, rot) => card(id, x, y, 640, 780, rot, `<div class="fl">SAMPLE PAYSLIP</div><div class="pr"><b>Employer</b><i></i></div><div class="pr"><b>Gross pay</b><i></i></div><div class="pr"><b id="${id}_t">Income tax</b><i></i></div><div class="pr"><b id="${id}_n">National Insurance</b><i></i></div><div class="pr"><b>Net pay</b><i></i></div><div class="src">Illustration only, no real data</div>`);

const S = [];
const T0 = [0, 3.22, 8, 10.8, 14.7, 17, 19.1, 22.3, 24.1, 27.4, 28.8, 33.1, 36.3, 38.4, 41.8, 44, 50.6, 52.8, 56.3, 65.29, 66.99, 69.59, 72.69, 76.19, 78.99, 80.69, 85.09, 87.09, 90.19, 93.29, 97.59, 100.79, 103.79, 106.19, 109.59, 112.89, 115.89, 117.79, DUR];
const sc = (paperCol, inner) => { const n = S.length + 1; S.push(scene("s" + n, `${paper("p" + n, paperCol)}${inner}`)); return n; };

// ===== SECTION 5: HOUSE OF LORDS =====
// 1 hook 0-3.22
sc("#C8D5E0", `${photo("ph1", "assets/img/lords1.jpg", 110, 110, 1120, 780, -2, { blk: "#2343A8" })}${ransom("rw1a", "HOUSE OF", 1470, 150, 105)}${ransom("rw1b", "LORDS", 1470, 380, 170)}${typed("d1", "9 DEC 2026", 1190, 700, "date")}${tag("t1", "HANSARD", 1300, 810, "k")}`);
phIn("ph1", 0.0, { scale: 1.1 }, -2, 3.22, 1.0, 1.16); ransomOn("#rw1a", .45); ransomOn("#rw1b", 1.0, .09); typeIn("d1", "9 DEC 2026", 1.7, 9); pop("#t1", 2.5);
// 2 Royall question 3.22-8.0
sc("#ECE4D4", `${hans("hq2", 110, 150, 1180, 650, -1.5, "HANSARD &middot; HOUSE OF LORDS &middot; 9 DEC 2026", "&ldquo;will the Government further consider the inclusion in earned settlement calculations of transitional arrangements and <span id='hl2' class='hlt'>time spent on student and graduate visas</span>?&rdquo;", 58)}${nplate("np2", 150, 800, "Baroness Royall of Blaisdon", "Labour &middot; Hansard, House of Lords, 9 Dec 2026")}${fig("sam1", "sam", 1420, 190, 1.2, true, 3.4, 8.0)}`);
cardIn("#hq2", 3.3, -1.5); hlOn("#hl2", 4.4, 1.0); pop("#np2", 3.7); figIn("sam1", 3.45, 700, "N", [["R", -55, .3]]); react("sam1", "H", 6.4);
// 3 Collins intro 8.0-10.8
sc("#F2C230", `${photo("ph3", "assets/img/west.jpg", 120, 90, 1150, 640, -2, { blk: "#141210" })}${nplate("np3", 150, 770, "Lord Collins of Highbury", "Home Office minister &middot; Hansard, House of Lords, 9 Dec 2026", 1.5)}${fig("sam2", "sam", 1430, 170, 1.25, true, 8.0, 10.8)}`);
phIn("ph3", 8.0, { x: 900, rotation: 8, scale: 1 }, -2, 10.8, 1.0, 1.1); pop("#np3", 8.5); figIn("sam2", 8.1, 700, "N", [["L", 40, .4]]);
// 4 Collins quote 10.8-14.7
sc("#141210", `${hans("hq4", 150, 130, 1620, 640, 0, "HANSARD &middot; HOUSE OF LORDS &middot; 9 DEC 2026", "&ldquo;Neither route is intended to provide a <span id='hl4' class='hlt'>direct pathway to permanent settlement</span>.&rdquo;", 88)}${nplate("np4", 170, 820, "Lord Collins of Highbury", "Home Office minister &middot; Hansard, House of Lords, 9 Dec 2026", -1.5)}`);
cardIn("#hq4", 10.85, 0); hlOn("#hl4", 12.55, 1.4); pop("#np4", 11.6);
// 5 "That is pretty clear" 14.7-17.0
sc("#C8D5E0", `${fig("alif1", "alif", 80, 150, 1.35, false, 14.7, 17.0)}${ransom("rw5", "PRETTY CLEAR", 960, 330, 86)}${fig("sam3", "sam", 1450, 150, 1.35, true, 14.7, 17.0)}`);
figIn("alif1", 14.7, -500, "N", [["R", -40, .3]]); J.push(`tilt("alif1",6,15.0);`);
figIn("sam3", 15.05, 700, "N", [["L", 40, .3]]); ransomOn("#rw5", 14.85, .06); react("sam3", "H", 16.2);
// 6 2 Nov 17.0-19.1
sc("#ECE4D4", `${typed("d6", "2 NOV 2026", 120, 150, "date")}${tag("t6", "THE GOVERNMENT STATEMENT", 140, 400, "k")}${photo("ph6", "assets/img/lords1.jpg", 1010, 440, 800, 500, 3, { blk: "#2343A8" })}`);
typeIn("d6", "2 NOV 2026", 17.1, 9); pop("#t6", 17.9); phIn("ph6", 18.0, { x: 900, rotation: 8, scale: 1 }, 3, 19.1, 1.0, 1.1);
// 7 Foster intro 19.1-22.3
sc("#C8D5E0", `${photo("ph7", "assets/img/west.jpg", 110, 110, 880, 620, -2, { blk: "#C8302B" })}${nplate("np7", 150, 760, "Lord Foster of Bath", "Lib Dem &middot; Chair, Lords Justice and Home Affairs Committee &middot; Hansard, House of Lords, 2 Nov 2026", 1.5)}${ransom("rw7", "RETROSPECTIVE", 1450, 300, 78)}`);
phIn("ph7", 19.1, { x: -900, rotation: -8, scale: 1 }, -2, 22.3, 1.0, 1.12); pop("#np7", 19.6); ransomOn("#rw7", 20.9, .06);
// 8 Foster quote 22.3-24.1
sc("#F2C230", `${hans("hq8", 160, 190, 1600, 560, 1, "HANSARD &middot; HOUSE OF LORDS &middot; 2 NOV 2026", "&ldquo;Is extending their time retrospectively not a <span id='hl8' class='hlt'>huge broken promise</span>&rdquo;", 84)}${tag("t8", "LORD FOSTER OF BATH", 170, 830, "k")}`);
cardIn("#hq8", 22.3, 1); hlOn("#hl8", 22.4, .8); pop("#t8", 23.0);
// 9 Collins "no retrospection" 24.1-27.4
sc("#C8D5E0", `${nplate("np9", 150, 130, "Lord Collins of Highbury", "Home Office minister &middot; Hansard, House of Lords, 2 Nov 2026", -1.5)}${hans("hq9", 150, 330, 1500, 450, 1, "THE MINISTER REPLIED", "&ldquo;&hellip; so there is <span id='hl9' class='hlt'>no retrospection</span>.&rdquo;", 92)}${tag("t9", "THE GOVERNMENT'S LINE", 1300, 160, "red")}`);
pop("#np9", 24.2); cardIn("#hq9", 25.0, 1); hlOn("#hl9", 26.3, .8); pop("#t9", 26.9);
// 10 Alif "can Lords stop it" 27.4-28.8
sc("#F2C230", `${fig("alif2", "alif", 300, 160, 1.3, false, 27.4, 28.8)}${ransom("rw10", "STOP IT?", 1270, 350, 170)}`);
figIn("alif2", 27.4, -500, "C", [["L", 40, .2]]); J.push(`tilt("alif2",-8,27.55);`); ransomOn("#rw10", 27.5, .06);
// 11 speech not law 28.8-33.1
sc("#141210", `${photo("ph11", "assets/img/lords1.jpg", 0, 0, 1920, 1080, 0, { tape: false, blk: "#141210", cls: "dim" })}${big("sp", "SPEECH, NOT LAW", 280, 390, 190, "stampred on")}${tag("t11a", "THEY CAN ASK QUESTIONS", 200, 760, "y")}${tag("t11b", "AND RAISE CONCERNS", 700, 860, "y")}`);
phIn("ph11", 28.8, { scale: 1.1 }, 0, 33.1, 1.0, 1.12); slam("#sp", 30.1); pop("#t11a", 31.1); pop("#t11b", 32.0);
// 12 HC 791 doc 33.1-36.3
sc("#ECE4D4", `${card("hc", 140, 140, 1050, 720, -1.5, `<div class="gs">GOV.UK &middot; Immigration Rules</div><div class="gh" style="font-size:58px;margin-top:20px"><span id="hl12" class="hlt">Statement of changes</span> to the Immigration Rules</div><div class="gb2" style="margin-top:40px">HC 791</div><div class="gb2">Made on 10 December 2026</div><div class="gb2">First phase: Skilled Worker</div><div class="src">Source: GOV.UK (text re-typeset, no logo)</div>`)}${fig("sam4", "sam", 1380, 150, 1.3, true, 33.1, 36.3)}${tag("t12", "10 DEC 2026", 1250, 880, "k")}`);
cardIn("#hc", 33.15, -1.5); figIn("sam4", 33.2, 700, "N", [["R", -50, .3]]); pop("#t12", 35.0);
hlOn("#hl12", 34.5, .5);
// 13 not yet scrutinised 36.3-38.4
sc("#C8D5E0", `${photo("ph13", "assets/img/lords1.jpg", 120, 120, 960, 640, -2, { blk: "#2343A8" })}${big("ns13", "NOT YET<br>SCRUTINISED", 1130, 220, 125, "stampred on")}${tag("t13", "BY THE LORDS", 1200, 640, "k")}`);
phIn("ph13", 36.3, { x: -900, rotation: -8, scale: 1 }, -2, 38.4, 1.0, 1.1); slam("#ns13", 36.45); pop("#t13", 37.3);

// ===== SECTION 6: FAST LANES =====
// 14 default 38.4-41.8
sc("#F2C230", `${photo("ph14", "assets/img/coin.jpg", 1000, 560, 820, 340, 3, { blk: "#2343A8" })}${big("b14", "10 YEARS", 960, 70, 330, "inkblack c")}${tag("t14a", "THE DEFAULT", 160, 560, "red")}${tag("t14b", "FASTER LANES &rarr;", 160, 740, "green")}`);
slam("#b14", 39.4); phIn("ph14", 38.5, { y: 600, scale: 1 }, 3, 41.8, 1.0, 1.1); pop("#t14a", 40.1); pop("#t14b", 40.75);
// 15a 3 years 41.8-44.0
sc("#D9D5CE", `${ransom("rw15", "3 YEARS", 960, 260, 250)}${tag("t15", "THE HIGHEST EARNERS", 560, 720, "green")}${tag("t15x", "ANNOUNCED", 1330, 140, "orange")}`);
ransomOn("#rw15", 41.9, .09); pop("#t15", 42.7); pop("#t15x", 43.3);
// 15b counter 44.0-47.9
sc("#C8D5E0", `${big("c15", "<span id='n15'>&pound;0</span>", 960, 130, 340, "inkblack c")}${big("y15", "&rarr; 3 YEARS", 960, 560, 220, "inkred c")}${tag("t15b", "ANNOUNCED", 150, 860, "orange")}${tag("t15d", "NOT YET IN THE RULES", 1050, 770, "orange")}${tag("t15c", "AT LEAST", 130, 20, "k")}`);
J.push(`slamT("#c15",44.0);`); sfx(44.0, "paper-tap", 1.5); pop("#t15c", 44.05); counter("n15", 44.1, 2.7, 125141); slam("#y15", 46.9); pop("#t15b", 47.3); pop("#t15d", 48.9);
// 16 5 years 47.9-50.0
sc("#ECE4D4", `${ransom("rw16", "5 YEARS", 960, 260, 250)}${tag("t16", "HIGHER-PAID SKILLED WORKERS", 400, 720, "green")}${tag("t16x", "SKILLED WORKER ROUTE", 1250, 140, "k")}`);
ransomOn("#rw16", 50.7, .09); pop("#t16", 51.5); pop("#t16x", 52.1);
// 17 counter 50.0-53.0
sc("#C8D5E0", `${big("c17", "<span id='n17'>&pound;0</span>", 960, 130, 340, "inkblack c")}${big("y17", "&rarr; 5 YEARS", 960, 560, 220, "inkred c")}${tag("t17b", "WHEN YOU APPLY", 150, 860, "k")}${tag("t17c", "AT LEAST", 130, 20, "k")}`);
J.push(`slamT("#c17",52.8);`); sfx(52.8, "paper-tap", 1.5); pop("#t17c", 52.85); counter("n17", 52.9, 2.2, 50271); slam("#y17", 55.2); pop("#t17b", 55.7);
// 18 lane card 56.3-65.29
sc("#F2C230", `${card("lane5", 250, 160, 1420, 600, -1, `<div class="calh" style="font-size:60px">THE 5-YEAR LANE</div><div class="gq" style="margin-top:34px;font-size:64px">Salary &pound;50,271+ when you apply</div><div class="gb2" style="margin-top:34px;font-size:50px">And your ${hl("sponsor still needs you")}</div><div class="src">Source: GOV.UK, A Fairer Pathway to Settlement (re-typeset)</div>`)}${tag("t18", "IN THE RULES &middot; 27 JAN 2027", 560, 820, "green")}`);
cardIn("#lane5", 56.3, -1); hlOn("#lane5 .hlt", 58.3, .8); pop("#t18", 60.6);
// 19 and 10 for everyone else 65.29-66.99
sc("#D9D5CE", `${fig("alif3", "alif", 300, 150, 1.3, false, 65.29, 66.99)}${ransom("rw19", "AND 10?", 1290, 340, 190)}`);
figIn("alif3", 65.29, -500, "S", [["L", 130, .2], ["R", -130, .2]]); ransomOn("#rw19", 65.44, .08);
// 20a 10 years default 66.99-69.59
sc("#ECE4D4", `${ransom("rw20", "10 YEARS", 960, 230, 230)}${tag("t20a", "THE DEFAULT", 380, 640, "red")}${tag("t20b", "FOR A SUSTAINED CONTRIBUTION", 330, 800, "k")}`);
ransomOn("#rw20", 67.09, .08); pop("#t20a", 67.89); pop("#t20b", 68.49);
// 20b counter 69.59-72.69
sc("#C8D5E0", `${big("c20", "<span id='n20'>&pound;0</span>", 960, 130, 340, "inkblack c")}${big("y20", "&rarr; 10 YEARS", 960, 560, 220, "inkred c")}${tag("t20c", "ANNOUNCED", 150, 860, "orange")}${tag("t20d", "SUSTAINED CONTRIBUTION OF", 130, 20, "k")}`);
J.push(`slamT("#c20",69.59);`); sfx(69.59, "paper-tap", 1.5); pop("#t20d", 69.64); counter("n20", 69.74, 1.6, 12571); slam("#y20", 71.49); pop("#t20c", 71.99);
// 21 public service 72.69-76.19
sc("#D9D5CE", `${photo("ph21a", "assets/img/hosp.jpg", 110, 120, 1000, 640, -2, { blk: "#2343A8" })}${photo("ph21b", "assets/img/school.png", 1060, 300, 760, 520, 3, { blk: "#C8302B" })}${tag("t21a", "PUBLIC SERVICE JOBS", 220, 800, "k")}${tag("t21b", "5 YEARS", 1200, 850, "green")}${tag("t21c", "IN THE RULES &middot; 27 JAN 2027", 120, 30, "green")}`);
phIn("ph21a", 72.74, { x: -900, rotation: -8, scale: 1 }, -2, 76.19, 1.0, 1.12); phIn("ph21b", 73.39, { x: 900, rotation: 8, scale: 1 }, 3, 76.19, 1.0, 1.1); pop("#t21a", 74.19); pop("#t21b", 74.89); pop("#t21c", 75.49);
// 22 doctors nurses teachers 76.19-78.99
sc("#F2C230", `${photo("ph22a", "assets/img/hosp.jpg", 50, 250, 400, 300, -3, { blk: "#2343A8" })}${photo("ph22b", "assets/img/school.png", 1500, 520, 380, 330, 3, { blk: "#C8302B" })}${ransom("rw22a", "DOCTORS", 960, 90, 150)}${ransom("rw22b", "NURSES", 960, 370, 150)}${ransom("rw22c", "TEACHERS", 960, 650, 150)}`);
phIn("ph22a", 76.24, { x: -700, rotation: -8, scale: 1 }, -3, 78.99, 1.0, 1.1); phIn("ph22b", 77.69, { x: 700, rotation: 8, scale: 1 }, 3, 78.99, 1.0, 1.1); ransomOn("#rw22a", 76.29, .07); ransomOn("#rw22b", 77.54, .07); ransomOn("#rw22c", 78.09, .07);
// 23 Alif volunteering 78.99-80.69
sc("#C8D5E0", `${fig("alif4", "alif", 300, 160, 1.3, false, 78.99, 80.69)}${ransom("rw23", "VOLUNTEERING?", 1290, 330, 105)}`);
figIn("alif4", 78.99, -500, "C", [["L", 40, .2]]); J.push(`tilt("alif4",8,79.29);`); ransomOn("#rw23", 79.14, .05);
// 24 no volunteering 80.69-85.09
sc("#ECE4D4", `${big("no", "NO", 140, 250, 460, "stampred on")}${card("vq", 760, 170, 1060, 600, 1, `<div class="hl0">GOVERNMENT RESPONSE, 2 NOV 2026</div><div class="hq" style="font-size:56px">&ldquo;The Government will therefore <span id='hl24' class='hlt'>not use volunteering</span> to reduce settlement periods&rdquo;</div><div class="src">Source: GOV.UK, A Fairer Pathway to Settlement (re-typeset)</div>`)}${tag("t24", "ANNOUNCED", 200, 780, "orange")}`);
slam("#no", 80.79); cardIn("#vq", 81.49, 1); hlOn("#hl24", 82.69, .9); pop("#t24", 83.59);

// ===== SECTION 7: PRACTICAL TIPS (corkboard) =====
const Y = "#F7E27A", P = "#F4A8B8", G = "#A8E0A0", B = "#9CD0F0", O = "#F8B878";
// 25 what can I do 85.09-87.09
sc("cork", `${fig("alif5", "alif", 200, 150, 1.35, false, 85.09, 87.09)}${ransom("rw25", "WHAT CAN I DO?", 1260, 300, 105)}`);
figIn("alif5", 85.09, -500, "N", [["R", -140, .35]]); J.push(`tilt("alif5",-5,85.39);`); ransomOn("#rw25", 85.39, .05);
// 26 step one 87.09-90.19
sc("cork", `${note("n26", 150, 130, 880, 640, -2, Y, `<div class="nb">1</div>GET A SPONSORED JOB`)}${fig("sam5", "sam", 1340, 150, 1.3, true, 87.09, 90.19)}${tag("t26", "STEP ONE", 220, 830, "k")}`);
noteIn("#n26", 87.14); figIn("sam5", 87.29, 700, "N", [["L", 40, .4]]); pop("#t26", 87.89);
// 27 clock starts 90.19-93.29
sc("cork", `${note("n27", 130, 170, 800, 700, 2, P, `THE CLOCK STARTS WHEN YOU MOVE ONTO A ROUTE THAT COUNTS`, 74)}<div class="clk" id="clk" style="left:1030px;top:200px">${CLOCK}</div>`);
noteIn("#n27", 90.24); J.push(`tl.fromTo("#clk",{opacity:1,y:-800,rotation:10},{opacity:1,y:0,rotation:0,duration:.4,ease:sm("back.out(1.3)",.4),immediateRender:false},90.69);spin("#clkM",90.89,2.2,1440);spin("#clkH",90.89,2.2,120);`); sfx(90.69, "paper-slide", 1);
// 28 step two 93.29-97.59
sc("cork", `${note("n28", 200, 130, 900, 580, -2, G, `<div class="nb">2</div>AIM FOR THE 5-YEAR LANE`, 64)}${note("n28b", 1150, 440, 700, 300, 3, Y, `IF IT FITS YOUR CAREER`, 66)}${tag("t28", "NOBODY CAN PROMISE IT", 230, 800, "red")}`);
noteIn("#n28", 93.34); noteIn("#n28b", 95.59); pop("#t28", 96.79);
// 29 skills/certs/promotion 97.59-100.79
sc("cork", `${note("n29a", 140, 160, 520, 260, -3, B, `SKILLS`, 84)}${note("n29b", 760, 300, 920, 260, 2, Y, `CERTIFICATIONS`, 84)}${note("n29c", 330, 600, 780, 260, -2, P, `PROMOTION`, 84)}`);
noteIn("#n29a", 97.69); noteIn("#n29b", 98.19); noteIn("#n29c", 99.69);
// 30 switch/sector 100.79-103.79
sc("cork", `${note("n30a", 150, 150, 940, 300, -2, O, `SWITCH EMPLOYER`, 80)}${note("n30b", 700, 520, 1100, 300, 2, G, `MOVE INTO A HIGHER-PAID SECTOR`, 74)}`);
noteIn("#n30a", 100.99); noteIn("#n30b", 102.19);
// 31 check pay by sector and city 103.79-106.19
sc("#C8D5E0", `${fig("alif6", "alif", 260, 150, 1.3, false, 103.79, 106.19)}${ransom("rw31", "SECTOR? CITY?", 1290, 330, 110)}`);
figIn("alif6", 103.79, -500, "C", [["L", 40, .2]]); J.push(`tilt("alif6",-9,104.09);`); ransomOn("#rw31", 104.19, .05);
// 32 check sponsor etc 106.19-109.59
sc("#ECE4D4", `${card("brow", 110, 150, 1100, 430, -1.5, `<div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><div class="url" id="urlb">${[..."gov.uk"].map((c, i) => `<span id="urlb_${i}" style="opacity:0">${c}</span>`).join("")}</div></div><div class="bp">Check the official rules before you decide.</div><div class="src">GOV.UK pages are free to read (re-typeset, no logo)</div>`)}${tag("t32a", "&#10003; THE SPONSOR", 150, 650, "green")}${tag("t32b", "&#10003; THE JOB CODE", 520, 760, "green")}${tag("t32c", "&#10003; SALARY RULES", 150, 850, "green")}${fig("sam6", "sam", 1400, 130, 1.3, true, 106.19, 109.59)}`);
cardIn("#brow", 106.24, -1.5); typeIn("urlb", "gov.uk", 106.49, 9); figIn("sam6", 106.29, 700, "N", [["R", -50, .4]]); pop("#t32a", 107.29); pop("#t32b", 107.99); pop("#t32c", 108.79);
// 33 no guarantees 109.59-112.89
sc("cork", `${fig("sam7", "sam", 130, 140, 1.3, false, 109.59, 112.89)}${typed("gu", "GOV.UK", 780, 180, "date")}${big("ng", "NO GUARANTEES", 640, 560, 175, "stampred on")}`);
figIn("sam7", 109.64, -500, "N", [["L", 40, .4]]); typeIn("gu", "GOV.UK", 109.89, 9); slam("#ng", 111.29);
// 34 step three payslip 112.89-115.89
sc("cork", `${note("n34", 130, 150, 800, 640, -2, B, `<div class="nb">3</div>KEEP EVERY PAYSLIP AND TAX RECORD`, 72)}${PAYSLIP("ps34", 1050, 120, 3)}`);
noteIn("#n34", 112.99); cardIn("#ps34", 113.69, 3); hlOn("#ps34_t", 114.29, .5); hlOn("#ps34_n", 114.89, .5);
// 35 earnings and records matter 115.89-117.79
sc("#F2C230", `${ransom("rw35", "RECORDS MATTER", 960, 80, 105)}<div class="fold" id="fold" style="left:610px;top:280px">${FOLDER(700)}</div>`);
ransomOn("#rw35", 116.04, .05); J.push(`tl.fromTo("#fold",{opacity:1,y:800,rotation:-8},{opacity:1,y:0,rotation:0,duration:.4,ease:sm("back.out(1.4)",.4),immediateRender:false},116.49);`); sfx(116.49, "paper-slide", 1);
// 36 proud Alif + confetti 117.79-DUR
const conf = Array.from({ length: 16 }, (_, i) => `<div class="cf" id="cf${i}" style="left:${100 + ((i * 117) % 1700)}px;background:${["#FBF8F0", "#F2C230", "#9CD0F0", "#F4A8B8"][i % 4]}"></div>`).join("");
sc("#DCE8D2", `${fig("alif7", "alif", 330, 110, 1.45, false, 117.79, DUR)}<div class="fold" id="fold2" style="left:610px;top:520px">${FOLDER(330)}</div>${tag("t36", "I AM SO ADULT", 1060, 330, "y")}${ransom("rw36", "DONE", 1440, 600, 200)}${conf}`);
figIn("alif7", 117.79, -500, "H", [["L", 60, .2], ["R", -20, .3]]); J.push(`tl.fromTo("#fold2",{opacity:1,y:500},{opacity:1,y:0,duration:.35,ease:sm("back.out(1.4)",.35),immediateRender:false},118.19);`); pop("#t36", 119.69); ransomOn("#rw36", 118.69, .09);
for (let i = 0; i < 16; i++) { const at = 118.59 + i * .12; J.push(`tl.fromTo("#cf${i}",{opacity:1,y:-120,rotation:${i * 37 % 90}},{opacity:1,y:1200,rotation:${300 + i * 20},duration:2.2,ease:"none",immediateRender:false},${at.toFixed(2)});`); }
sfx(118.59, "whoosh", .6);

const T = T0.slice(0, -1).map((a, i) => [a, T0[i + 1]]);
if (T.length !== S.length) throw new Error("scene count " + S.length + " vs T " + T.length);

// ---------- captions (<=6 words, script words spread over each line) ----------
const FIX = [[/gov dot you-kay/gi, "GOV.UK"], [/I L R/g, "ILR"], [/O I S C/g, "OISC"], [/Aleef/g, "Alif"],
  [/one hundred twenty-five thousand, one hundred forty-one pounds/i, "&pound;125,141"], [/fifty thousand, two hundred seventy-one pounds/i, "&pound;50,271"], [/twelve thousand, five hundred seventy-one pounds/i, "&pound;12,571"]];
const CAPS = [];
for (const l of LINES) {
  let txt = l.text; for (const [a, b] of FIX) txt = txt.replace(a, b);
  const ws = txt.split(/\s+/); const chunks = []; let cur = [];
  ws.forEach((w) => { cur.push(w); if (cur.length >= 6 || /[.?!,:]$/.test(w) && cur.length >= 3) { chunks.push(cur); cur = []; } });
  if (cur.length) { if (chunks.length && cur.length < 3) chunks[chunks.length - 1].push(...cur); else chunks.push(cur); }
  const tot = chunks.reduce((a, c) => a + c.join(" ").length, 0); let at = l.start;
  chunks.forEach((c) => { const d = l.dur * c.join(" ").length / tot; CAPS.push([c.join(" "), +at.toFixed(2), +(at + d - 0.02).toFixed(2)]); at += d; });
}
CAPS.forEach((c, i) => { const n = CAPS[i + 1]; if (n && c[2] > n[1]) c[2] = n[1] - 0.02; });

const css = baseCss(W, H, RCSS, FIGCSS) + `
  .typ { opacity:0; } .big.on { background:#F3EEE4; } .big.c { transform:none !important; left:0 !important; width:1920px; text-align:center; }
  .cork { position:absolute; inset:-40px; background:#C89A5B; box-shadow:inset 0 0 0 40px #8B5A2B; }
  .cork:after { content:""; position:absolute; inset:0; background-image:radial-gradient(rgba(90,55,20,.45) 2px, transparent 3px), radial-gradient(rgba(255,230,180,.35) 2px, transparent 3px); background-size:26px 31px, 41px 37px; background-position:0 0, 13px 17px; }
  .hl0 { font:700 30px 'Courier Prime',monospace; color:#C8302B; letter-spacing:3px; } .hq { font:700 italic 60px/1.25 'Playfair Display',serif; color:#141210; margin-top:36px; }
  .npl { position:absolute; opacity:0; background:#141210; color:#F3EEE4; padding:12px 30px 16px; box-shadow:0 10px 18px rgba(0,0,0,.35); z-index:5; border-left:14px solid #C8302B; max-width:1250px; }
  .npl .nn { font:900 52px 'Archivo Black',sans-serif; } .npl .ns { font:600 28px 'Inter',sans-serif; margin-top:4px; color:#F2C230; }
  .note { position:absolute; opacity:0; padding:70px 40px 30px; font-family:'Caveat',cursive; font-weight:700; line-height:1.05; color:#141210; box-shadow:10px 16px 22px rgba(0,0,0,.4); text-align:center; display:flex; flex-direction:column; justify-content:center; align-items:center; }
  .note .nb { font:400 230px 'Anton',sans-serif; color:#C8302B; line-height:.9; }
  .pin { position:absolute; left:50%; top:16px; width:34px; height:34px; margin-left:-17px; border-radius:50%; background:radial-gradient(circle at 35% 30%, #ff8a80, #C8302B 60%, #7a1511); box-shadow:3px 6px 6px rgba(0,0,0,.45); }
  .clk { position:absolute; opacity:0; filter:drop-shadow(0 16px 20px rgba(0,0,0,.45)); }
  .pr { display:flex; justify-content:space-between; align-items:center; margin-top:34px; font:700 38px 'Inter',sans-serif; } .pr i { display:block; width:200px; height:10px; background:#8E8579; opacity:.55; } .pr b { padding:0 6px; background:linear-gradient(#FFE14D,#FFE14D) no-repeat 0 62%/0% 80%; }
  .fold { position:absolute; opacity:0; filter:drop-shadow(0 16px 20px rgba(0,0,0,.4)); }
  .cf { position:absolute; top:0; width:46px; height:60px; opacity:0; border:3px solid #141210; box-shadow:3px 4px 0 rgba(0,0,0,.3); }
`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" />
<script src="gsap.min.js"></script>
${RFONTS}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Courier+Prime:wght@700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Anton&family=Archivo+Black&family=Caveat:wght@700&display=swap" />
<style>${css}</style></head><body>
${RDEFS}
<svg width="0" height="0" style="position:absolute"><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.9 0"/></filter></svg>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
  <div id="film" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0" style="position:absolute; inset:0;">
    ${S.join("\n")}
    ${CAPS.map((c, i) => `<div class="cap" id="cap${i}"><span>${c[0]}</span></div>`).join("")}
    <div id="badge">Info as of December 2026 &middot; Always check GOV.UK</div>
    <svg id="grain" width="${W + 160}" height="${H + 160}"><rect width="100%" height="100%" filter="url(#gr)"/></svg><div id="vig"></div>
  </div>
</div>
<script>
  window.__timelines = window.__timelines || {};
  gsap.config({ force3D:true });
  const tl = gsap.timeline({ paused:true });
  const DUR = ${DUR};
  const sm = (base, d) => { const e = gsap.parseEase(base), n = Math.max(1, Math.round(d * 12)); return (p) => e(p >= 1 ? 1 : Math.floor(p * n) / n); };
  ${RHELPERS.replace("const out =", "const outf =")}
  const SC = ${JSON.stringify(T)};
  SC.forEach(([a, b], i) => { tl.set("#s" + (i + 1), { opacity: 1 }, a); if (i < SC.length - 1) tl.set("#s" + (i + 1), { opacity: 0 }, b); });
  const ph = (id, at, from, rot, endAt, z0, z1) => {
    tl.fromTo("#" + id, Object.assign({ opacity: 1 }, from), { opacity: 1, x: 0, y: 0, scale: 1, rotation: rot, duration: 0.34, ease: sm("back.out(1.5)", 0.34), immediateRender: false }, at);
    tl.fromTo("#" + id + "_i", { scale: z0 || 1.0 }, { scale: z1 || 1.14, duration: endAt - at, ease: "none", immediateRender: false }, at);
  };
  const popT = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 0.4, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: sm("back.out(2.2)", 0.24), immediateRender: false }, at);
  const slamT = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power4.in", immediateRender: false }, at);
  const noteIn = (sel, at, y0) => tl.fromTo(sel, { opacity: 1, y: y0, scale: 1.2 }, { opacity: 1, y: 0, scale: 1, duration: .38, ease: sm("back.out(1.5)", .38), immediateRender: false }, at);
  const typeIn = (id, text, at, cps) => { tl.set("#" + id, { opacity: 1 }, at); for (let i = 0; i < text.length; i++) tl.set("#" + id + "_" + i, { opacity: 1 }, at + i / cps); };
  const cardIn = (sel, at, rot) => tl.fromTo(sel, { opacity: 1, y: 900, rotation: rot - 8 }, { opacity: 1, y: 0, rotation: rot, duration: .4, ease: sm("power3.out", .4), immediateRender: false }, at);
  const hl = (sel, at, d) => tl.fromTo(sel, { backgroundSize: "0% 80%" }, { backgroundSize: "100% 80%", duration: d || .35, ease: "none", immediateRender: false }, at);
  const figIn = (id, at, fromX) => { tl.fromTo("#" + id, { opacity: 1, x: fromX, y: 0 }, { opacity: 1, x: 0, duration: .45, ease: sm("power3.out", .45), immediateRender: false }, at); };
  const face = (id, kind, at) => { tl.set("#" + id + " .face", { opacity: 0 }, at); tl.set("#" + id + " .f" + kind, { opacity: 1 }, at); };
  const arm = (id, side, deg, at, d) => tl.to("#" + id + " .ar" + side, { rotation: deg, svgOrigin: side === "L" ? "96 222" : "204 222", duration: d || .22, ease: sm("back.out(1.6)", d || .22), immediateRender: false }, at);
  const tilt = (id, deg, at) => tl.to("#" + id + " .hd", { rotation: deg, svgOrigin: "150 190", duration: .25, ease: sm("power2.out", .25), immediateRender: false }, at);
  const spin = (sel, at, d, deg) => tl.fromTo(sel, { rotation: 0, svgOrigin: "200 200" }, { rotation: deg, svgOrigin: "200 200", duration: d, ease: "power1.inOut", immediateRender: false }, at);
  const fmt = (n) => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");
  const counter = (id, at, dur, target) => { const o = { n: 0 }; const el = document.getElementById(id); tl.fromTo(o, { n: 0 }, { n: target, duration: dur, ease: "power2.out", immediateRender: false, onUpdate: () => { el.innerHTML = "&pound;" + fmt(Math.round(o.n)); } }, at); };

  ${J.join("\n  ")}

  const CAPS = ${JSON.stringify(CAPS.map((c) => [c[1], c[2]]))};
  CAPS.forEach(([a, b], i) => { tl.set("#cap" + i, { opacity: 1 }, a); tl.set("#cap" + i, { opacity: 0 }, b); });
  // life: stop-motion bob + mouth flaps while the speaker's line plays (pure function of time)
  const FIGS = ${JSON.stringify(FIGS)}, LN = ${JSON.stringify(LINES.map((l) => [l.who, l.start, +(l.start + l.dur).toFixed(2)]))};
  const FE = FIGS.map((f) => ({ f, bd: document.querySelector("#" + f.id + " .bd"), hd: document.querySelector("#" + f.id + " .hd"), mo: document.querySelector("#" + f.id + " .mo") }));
  const hh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x) - 0.5; };
  const life = (t) => { const k = Math.floor(t * 12);
    document.querySelectorAll(".tag, .typ, .big").forEach((el, i) => { el.style.translate = (hh(i, k) * 2.4).toFixed(2) + "px " + (hh(i + 50, k) * 2.4).toFixed(2) + "px"; });
    const g = document.getElementById("grain"); g.style.translate = Math.round(hh(1, k) * 70) + "px " + Math.round(hh(2, k) * 70) + "px";
    FE.forEach(({ f, bd, hd, mo }) => { if (t < f.a || t > f.b) return;
      const y = (Math.floor((t - f.a) * 6) % 2) * 4; bd.style.translate = "0 " + y + "px"; hd.style.translate = (hh(f.a, k) > 0.2 ? 2 : 0) + "px " + (y * 1.4) + "px";
      const sp = LN.some(([w, a, b]) => w === f.spk && t >= a && t <= b);
      if (sp) { const j = Math.floor(t * 9); const open = (j % 2 === 0) || hh(j, 3) > 0.3; mo.style.opacity = open ? 1 : 0; mo.setAttribute("ry", (5 + (hh(j, 9) + .5) * 8).toFixed(1)); } else mo.style.opacity = 0; }); };
  { const c = { t: 0 }; tl.fromTo(c, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: true, onUpdate: () => life(c.t) }, 0); }
  tl.to({}, { duration: DUR }, 0);
  window.__timelines["main"] = tl;
</script></body></html>`;
writeFileSync("index.html", html);
writeFileSync("sfx.json", JSON.stringify(SFX));
writeFileSync("caps.json", JSON.stringify(CAPS));
console.log("built", S.length, "scenes", DUR, "s,", SFX.length, "cues,", CAPS.length, "caps");
