// PART 3: sections 8 traps, 9 still unknown, 10 your move, 11 recap + disclaimer + subscribe. Same look/kit as the approved test.
import { readFileSync, writeFileSync } from "node:fs";
import { RFONTS, RDEFS, RHELPERS, ransom, reseed } from "./ransom-kit.mjs";
import { fig, FIGCSS } from "./figs.mjs";
import { mkcss } from "./css.mjs";
reseed(77);
const LINES = JSON.parse(readFileSync("audio/lines.json", "utf8"));
const TR = JSON.parse(readFileSync("audio/transcript.json", "utf8"));
const W = 1920, H = 1080;
const st = (l) => LINES[l].start, en = (l) => LINES[l].start + LINES[l].dur;
const DUR = +(en(16) + 2.0).toFixed(2);
// word start time k of line l (cut on words), from the ASR transcript
const lw = (l) => TR.filter((w) => w.start >= st(l) - 0.15 && w.start <= en(l) + 0.1);
const wt = (l, k) => { const ws = lw(l); if (!ws.length) return st(l); return k >= ws.length ? en(l) : +(Math.max(st(l), ws[k].start - 0.04)).toFixed(2); };

const SFX = []; const cue = (t, n, g = 1) => SFX.push([+t.toFixed(2), n, g]);
const JS = []; const js = (s) => JS.push(s);

const photo = (id, src, x, y, w, h, rot = 0, o = {}) => `<div class="ph ${o.cls || ""}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);"><div class="blk" style="background:${o.blk || "#C8302B"}"></div><div class="frm"><div class="pic" id="${id}_i" style="background-image:url(${src});background-size:${o.size || "cover"};background-position:${o.pos || "center"};"></div></div><div class="tape" style="left:${w / 2 - 70}px;top:-22px;transform:rotate(${rot * -1 - 3}deg)"></div></div>`;
const tag = (id, text, x, y, cls = "", st2 = "") => `<div class="tag ${cls}" id="${id}" style="left:${x}px;top:${y}px;${st2}">${text}</div>`;
const typed = (id, text, x, y, cls = "") => `<div class="typ ${cls}" id="${id}" style="left:${x}px;top:${y}px">${[...text].map((c, i) => `<span id="${id}_${i}">${c === " " ? "&nbsp;" : c}</span>`).join("")}</div>`;
const big = (id, text, x, y, size, cls = "") => `<div class="big ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${size}px">${text}</div>`;
const paper = (id, base) => `<div class="paper" id="${id}" style="background:${base}"></div>`;
const card = (id, x, y, w, h, rot, inner) => `<div class="card" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)">${inner}</div>`;
const hz = (id, text, x, y, w, h, rot, size = 150) => `<div class="hz" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="hzi" style="font-size:${size}px">${text}</div></div>`;
const bar = (id, y) => `<div class="hbar" id="${id}" style="top:${y}px"></div>`;
const plant = (w) => `<svg viewBox="0 0 200 300" width="${w}" height="${w * 1.5}"><path d="M100 170 C 70 120, 20 120, 10 60 C 60 70, 95 100, 100 170Z" fill="#3E9B4F" stroke="#141210" stroke-width="5"/><path d="M100 170 C 130 100, 180 100, 190 40 C 140 50, 105 90, 100 170Z" fill="#58B35F" stroke="#141210" stroke-width="5"/><path d="M100 175 C 95 120, 100 80, 100 30" stroke="#141210" stroke-width="5" fill="none"/><path d="M45 190 h110 l-14 100 h-82z" fill="#D9672B" stroke="#141210" stroke-width="5"/><rect x="38" y="178" width="124" height="22" rx="4" fill="#E8884A" stroke="#141210" stroke-width="5"/></svg>`;
const folder = `<div class="folder" id="folder"><div class="ft"></div><div class="fbody">MY<br>FOLDER</div></div>`;

const SC = []; // {a, html, figs:[[id,who]], tl:[js lines]}
let cur = null;
const scene = (a, paperColor, inner, figs = []) => { cur = { a, html: `${paper("p" + (SC.length + 1), paperColor)}${inner}`, figs }; SC.push(cur); return SC.length; };
const popT = (sel, at, g = 0.6) => { js(`popT(${JSON.stringify(sel)},${at.toFixed(2)})`); cue(at, "pop", g); };
const slamT = (sel, at, g = 1.4) => { js(`slamT(${JSON.stringify(sel)},${at.toFixed(2)})`); cue(at + 0.17, "paper-tap", g); };
const cardIn = (sel, at, rot) => { js(`cardIn(${JSON.stringify(sel)},${at.toFixed(2)},${rot})`); cue(at, "paper-slide", 0.9); };
const ransomIn = (sel, at, gap = 0.06) => { js(`ransomIn(${JSON.stringify(sel)},${at.toFixed(2)},${gap})`); cue(at, "key-press", 1); };
const hl = (sel, at, d = 0.35) => { js(`hl(${JSON.stringify(sel)},${at.toFixed(2)},${d})`); cue(at, "marker", 0.6); };
const draw = (sel, at, d = 0.45) => { js(`draw(${JSON.stringify(sel)},${at.toFixed(2)},${d})`); cue(at, "marker", 0.9); };
const phIn = (id, at, from, rot, endAt) => { js(`ph(${JSON.stringify(id)},${at.toFixed(2)},${JSON.stringify(from)},${rot},${endAt.toFixed(2)})`); cue(at, "paper-slide", 0.8); };
const show = (sel, at) => js(`tl.set(${JSON.stringify(sel)},{opacity:1},${at.toFixed(2)})`);
const put = (sel, at) => js(`tl.set(${JSON.stringify(sel)},{opacity:1,scale:1,y:0},${at.toFixed(2)})`);

// ---------- scene starts (cut on words) ----------
const A = [0, wt(0, 5), st(1), wt(1, 10), st(3), wt(3, 9), wt(3, 14), st(4), wt(5, 2), wt(5, 6), st(6), wt(6, 11), wt(6, 22), st(8), st(9), st(10), st(11), st(12), st(13), wt(13, 6), wt(13, 15), st(14), st(15), st(15) + 6.0];
const E = (i) => (i + 1 < A.length ? A[i + 1] : DUR);

// 1 trap 1: public funds
let n = scene(A[0], "#F2C230", `${bar("hb1", 70)}${bar("hb1b", 840)}${tag("t1", "TRAP 1: PUBLIC FUNDS", 160, 170, "red")}${hz("hz1", "BENEFITS &rarr; 20 YEARS?", 120, 290, 1260, 400, -2, 130)}${fig("sam1", "sam", 1430, 250, 1.0, true)}`, [["sam1", "sam"]]);
{ const a = A[0]; show("#hb1", 0); show("#hb1b", 0); popT("#t1", a + 0.5); js(`hzIn("#hz1",${(a + 0.9).toFixed(2)})`); cue(a + 0.9, "paper-tap", 1.4); js(`tl.fromTo("#hz1",{rotation:-9},{rotation:-2,duration:.3,ease:"power2.out",immediateRender:false},${(a + 0.9).toFixed(2)})`); }
// 2 quote
scene(A[1], "#E6DFD0", `${photo("ph2", "src/ho.jpg", 1090, 130, 700, 520, 3, { blk: "#2343A8" })}${card("gov2", 100, 190, 1000, 560, -1.5, `<div class="gq">&ldquo;if they continue to access public funds, they will have to <span id="hl2" class="hlt">complete 20 years</span>&rdquo;</div><div class="src">Source: GOV.UK, A Fairer Pathway to Settlement, 2 Nov 2026 (re-typeset)</div>`)}${tag("t2", "ANNOUNCED", 1150, 740, "orange")}`);
{ const a = A[1]; cardIn("#gov2", a, -1.5); phIn("ph2", a + 0.25, { x: 900, rotation: 8, scale: 1 }, 3, E(1)); hl("#hl2", a + 1.2, 0.5); popT("#t2", a + 1.9); }
// 3 conflict
scene(A[2], "#C8D5E0", `${card("c3a", 70, 150, 860, 560, -2, `<div class="idh">THE STATEMENT</div><div class="gq" style="font-size:50px;margin-top:20px">&ldquo;must have had <span id="hl3a" class="hlt">5 continuous years</span> without falling on the state before they make their application&rdquo;</div><div class="src">Source: GOV.UK, Home Secretary statement, 2 Nov 2026</div>`)}${card("c3b", 990, 260, 860, 520, 2, `<div class="idh">THE GOVERNMENT RESPONSE</div><div class="gq" style="font-size:50px;margin-top:20px">&ldquo;if they continue to access public funds, they will have to <span id="hl3b" class="hlt">complete 20 years</span>&rdquo;</div><div class="src">Source: GOV.UK, government response, 2 Nov 2026</div>`)}${tag("t3", "CONFLICT IN SOURCES", 560, 800, "orange", "font-size:74px;transform:rotate(-4deg)")}`);
{ const a = A[2]; cardIn("#c3a", a + 0.1, -2); hl("#hl3a", a + 0.9, 0.5); cardIn("#c3b", a + 1.8, 2); hl("#hl3b", a + 2.6, 0.5); slamT("#t3", a + 3.3); }
// 4 which benefits? + Alif asks
scene(A[3], "#F2C230", `${card("c4", 90, 140, 940, 700, -1, `<div class="idh">WHICH BENEFITS COUNT?</div><div class="fb" style="margin-top:50px"><i style="width:80%"></i><i style="width:60%"></i><i style="width:90%"></i><i style="width:50%"></i><i style="width:70%"></i></div>`)}${big("st4", "NOT YET PUBLISHED", 190, 420, 120, "stampred")}${fig("alif4", "alif", 1250, 200, 1.25)}${ransom("rw4", "TRAP 2?", 1450, 40, 120)}`, [["alif4", "alif"]]);
{ const a = A[3]; cardIn("#c4", a, -1); slamT("#st4", a + 1.0); }
// 5 English B2
scene(A[4], "#ECE4D4", `${bar("hb5", 90)}${hz("hz5", "ENGLISH B2", 110, 230, 1130, 380, -2, 150)}${photo("ph5", "src/grad.jpg", 1330, 170, 480, 520, 3, { blk: "#2343A8" })}${tag("t5", "THE STANDARD FOR SETTLEMENT", 150, 700, "k")}`);
{ const a = A[4]; show("#hb5", 0); js(`hzIn("#hz5",${(a + 0.1).toFixed(2)})`); cue(a + 0.1, "paper-tap", 1.4); phIn("ph5", a + 0.9, { x: 900, rotation: 8, scale: 1 }, 3, E(4)); popT("#t5", a + 1.9); }
// 6 today B1 -> B2 counter
scene(A[5], "#F2C230", `${tag("t6a", "TODAY", 200, 190, "red")}${big("b6", "<span id='bn'>B1</span> &rarr; B2", 960, 330, 340, "inkblack c")}${tag("t6b", "THE LEVEL YOU NEED", 540, 780, "k")}`);
{ const a = A[5]; popT("#t6a", a + 0.05); slamT("#b6", a + 0.2); popT("#t6b", a + 0.9); }
// 7 Life in the UK test
scene(A[6], "#DCE8D2", `${card("c7", 330, 170, 1260, 540, -1.5, `<div class="idh">LISTED IN THE GOVERNMENT RESPONSE</div><div class="idn" style="font-size:130px;line-height:1.05">LIFE IN THE UK TEST</div><div class="ids" style="font-size:40px">Details not yet published</div>`)}${tag("t7", "MAY ALSO BE NEEDED", 520, 780, "orange")}`);
{ const a = A[6]; cardIn("#c7", a, -1.5); popT("#t7", a + 1.3); }
// 8 Alif happy + Sam
scene(A[7], "#C8D5E0", `${fig("alif8", "alif", 230, 160, 1.3)}${fig("sam8", "sam", 1360, 160, 1.3, true)}${ransom("rw8", "B2", 960, 280, 260)}${tag("t8", "START NOW", 700, 640, "green")}`, [["alif8", "alif"], ["sam8", "sam"]]);
{ const a = A[7]; ransomIn("#rw8", a + 0.3, 0.12); popT("#t8", a + 1.4); }
// 9 breaches
scene(A[8], "#D9D5CE", `${bar("hb9", 90)}${hz("hz9", "IMMIGRATION BREACH", 100, 230, 1050, 330, -2, 105)}${photo("ph9", "src/pass.jpg", 1250, 130, 560, 400, 3, { size: "230%", pos: "88% 28%", blk: "#2343A8" })}${tag("t9", "CAN PUSH YOU BACK", 160, 660, "red")}${fig("sam9", "sam", 1500, 640, 0.55, true)}`, [["sam9", "sam"]]);
{ const a = A[8]; show("#hb9", 0); js(`hzIn("#hz9",${(a + 0.1).toFixed(2)})`); cue(a + 0.1, "paper-tap", 1.4); phIn("ph9", a + 0.7, { x: 900, rotation: 8, scale: 1 }, 3, E(8)); popT("#t9", a + 1.4); }
// 10 government debt
scene(A[9], "#ECE4D4", `${card("c10", 200, 150, 1100, 430, -1.5, `<div class="idh">CONDITION</div><div class="idn" style="font-size:120px;line-height:1.05">NO OUTSTANDING GOVERNMENT DEBT</div>`)}${ransom("rw10", "CLEAR IT", 1000, 650, 170)}${tag("t10", "ANNOUNCED", 1360, 200, "orange")}${fig("sam10", "sam", 1500, 330, 0.8, true)}`, [["sam10", "sam"]]);
{ const a = A[9]; cardIn("#c10", a, -1.5); ransomIn("#rw10", a + 1.4, 0.1); popT("#t10", a + 2.2); }

// 11-13 STILL UNKNOWN board
const UQ = [["u1", "START DATE", "Student + Graduate part", 110, 330, -2], ["u2", "CLOSURE DATE", "Long Residence", 700, 340, 1.5], ["u3", "PEOPLE MID-WAY", "Already part-way", 1290, 330, -1.5], ["u4", "WHICH BENEFITS", "Which count", 330, 590, 2], ["u5", "TEST DETAILS", "Life in the UK, English", 940, 600, -2]];
const board = (k, pre, figHtml) => `${ransom("rw" + k, "STILL UNKNOWN", 960, 80, 130)}${UQ.map(([id, a, b, x, y, r], i) => `<div class="tq" id="${id}_${k}" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><div class="qm">?</div><div><div class="ql">${a}</div><div class="qs">${b}</div></div></div>`).join("")}${figHtml || ""}`;
scene(A[10], "#E6DFD0", board(11), []);
{ const a = A[10]; ransomIn("#rw11", a + 0.1, 0.07); popT("#u1_11", wt(6, 3), 0.8); }
scene(A[11], "#E6DFD0", board(12), []);
{ const a = A[11]; put("#rw12", 0); js(`tl.set("#rw12 .rk-l",{opacity:1},${a.toFixed(2)})`); put("#u1_12", a); popT("#u2_12", wt(6, 11), 0.8); popT("#u3_12", wt(6, 17), 0.8); }
scene(A[12], "#E6DFD0", board(13, 0, fig("alif13", "alif", 1560, 490, 0.7)), [["alif13", "alif"]]);
{ const a = A[12]; js(`tl.set("#rw13 .rk-l",{opacity:1},${a.toFixed(2)})`); put("#rw13", a); for (const u of ["u1", "u2", "u3"]) put(`#${u}_13`, a); popT("#u4_13", wt(6, 22), 0.8); popT("#u5_13", en(6) - 0.5, 0.8); js(`shrug("alif13",${st(7).toFixed(2)})`); }

// 14-18 checklist
const CK = ["Do not plan on your student years counting", "Aim for a route that counts, such as Skilled Worker", "Keep payslips and tax records", "Work on B2 English. Avoid benefits and breaches", "Check GOV.UK and talk to a regulated adviser"];
const checklist = (k) => `<div class="ckc" id="ckc${k}"><div class="ckh">YOUR MOVE</div>${CK.map((t, i) => `<div class="ck"><span class="bx"><i class="tk" id="tk${k}_${i}" style="opacity:${i < k ? 1 : 0}">&#10003;</i></span><span>${t}</span></div>`).join("")}</div>`;
const ckBg = ["#F2C230", "#DCE8D2", "#ECE4D4", "#C8D5E0", "#F2C230"];
const rightVis = [
  `${photo("ck1p", "src/grad.jpg", 1130, 130, 640, 380, 3, { blk: "#2343A8" })}${tag("ck1t", "ANNOUNCED: WON'T COUNT", 1100, 570, "orange", "font-size:46px")}`,
  `${card("ck2c", 1110, 140, 680, 330, 2, `<div class="idh">ROUTE THAT COUNTS</div><div class="idn" style="font-size:96px;line-height:1.05">SKILLED WORKER</div><div class="ids">First phase in the rules from 27 Jan 2027</div>`)}${tag("ck2t", "IN THE RULES", 1200, 540, "green", "font-size:50px")}`,
  `${card("ck3c", 1120, 120, 640, 400, 3, `<div class="idh">PAYSLIP</div><div class="fb"><i style="width:80%"></i><i style="width:55%"></i><i style="width:90%"></i><i style="width:65%"></i></div>`)}${tag("ck3t", "KEEP EVERY ONE", 1180, 570, "k", "font-size:48px")}`,
  `${big("ck4b", "B2", 1440, 120, 300, "inkblack c")}${tag("ck4t", "NO PUBLIC FUNDS", 1100, 470, "red", "font-size:46px")}${tag("ck4u", "NO BREACHES", 1260, 560, "red", "font-size:46px")}`,
  `${card("ck5c", 1110, 140, 700, 280, -1.5, `<div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><div class="url" id="urlk">${[..."gov.uk"].map((c, i) => `<span id="urlk_${i}" style="opacity:0">${c}</span>`).join("")}</div></div><div class="bp" style="font-size:40px;margin-top:20px">Check the official page</div>`)}${tag("ck5t", "OR A REGULATED ADVISER", 1080, 500, "y", "font-size:44px")}`,
];
for (let k = 0; k < 5; k++) {
  const l = 8 + k; const a = A[13 + k];
  scene(a, ckBg[k], `${checklist(k)}${rightVis[k]}${fig("sam" + (14 + k), "sam", 1640, 610, 0.58, true)}`, [["sam" + (14 + k), "sam"]]);
  if (k === 0) cardIn(`#ckc0`, a, -1); else put(`#ckc${k}`, a);
  // tick stamped at the number word
  js(`tick("#tk${k}_${k}",${(a + 0.45).toFixed(2)})`); cue(a + 0.45, "paper-tap", 1.6);
  const p = [["#ck1p", 0], ["#ck2c", 0], ["#ck3c", 0], ["#ck4b", 0], ["#ck5c", 0]][k];
  if (k === 0) { phIn("ck1p", a + 0.9, { x: 900, rotation: 8, scale: 1 }, 3, E(13)); popT("#ck1t", a + 1.9); }
  if (k === 1) { cardIn("#ck2c", a + 0.8, 2); popT("#ck2t", a + 1.9); }
  if (k === 2) { cardIn("#ck3c", a + 0.7, 3); hl("#ck3t", a, 0.01); popT("#ck3t", a + 1.4); }
  if (k === 3) { slamT("#ck4b", a + 0.7); popT("#ck4t", a + 1.7); popT("#ck4u", a + 2.3); }
  if (k === 4) { cardIn("#ck5c", a + 0.7, -1.5); js(`typeIn("urlk","gov.uk",${(a + 1.2).toFixed(2)},9)`); for (let i = 0; i < 6; i++) cue(a + 1.2 + i / 9, "key-press", 0.55); popT("#ck5t", a + 2.4); }
}
// 19-21 recap
scene(A[18], "#F2C230", `${fig("sam19", "sam", 90, 250, 0.95)}${big("cnt", "<span id='cn'>0</span> YEARS", 1210, 120, 330, "inkblack c")}${tag("t19a", "THE DEFAULT", 760, 560, "k")}${tag("t19b", "&pound;50,271 &rarr; 5 YEARS: IN THE RULES", 560, 720, "green", "font-size:44px")}${tag("t19c", "&pound;125,141 &rarr; 3 YEARS: ANNOUNCED", 560, 830, "orange", "font-size:44px")}`, [["sam19", "sam"]]);
{ const a = A[18]; slamT("#cnt", a + 0.5); js(`counter("cn",0,10,${(a + 0.6).toFixed(2)},1.0)`); popT("#t19a", a + 1.6); popT("#t19b", a + 1.0); popT("#t19c", a + 1.4); }
scene(A[19], "#E6DFD0", `${card("c20", 120, 130, 1150, 620, -1.5, `<div class="idh">ANNOUNCED</div><div class="idn" style="font-size:130px;line-height:1.05">STUDENT + GRADUATE TIME</div><div class="ids" style="font-size:44px">Announced not to count towards settlement</div>`)}${big("nc", "WON'T COUNT", 330, 600, 120, "stampred")}${fig("sam20", "sam", 1400, 220, 1.1, true)}`, [["sam20", "sam"]]);
{ const a = A[19]; cardIn("#c20", a, -1.5); slamT("#nc", a + 1.8); }
scene(A[20], "#DCE8D2", `${tag("t21a", "IN THE RULES", 140, 150, "green")}${big("d21", "27 JAN 2027", 150, 300, 230, "inkblack")}${tag("t21b", "SKILLED WORKER: FIRST PHASE ONLY", 150, 680, "k", "font-size:52px")}${fig("sam21", "sam", 1450, 250, 1.0, true)}`, [["sam21", "sam"]]);
{ const a = A[20]; popT("#t21a", a + 0.1); slamT("#d21", a + 1.2); popT("#t21b", a + 2.4); }
// 22 Alif plan
scene(A[21], "#DCE8D2", `${fig("alif22", "alif", 230, 160, 1.3)}${folder}${fig("sam22", "sam", 1360, 160, 1.3, true)}${tag("t22a", "FOLDER", 700, 240, "k")}${tag("t22b", "JOB", 780, 400, "red")}${tag("t22c", "ENGLISH", 700, 560, "green")}`, [["alif22", "alif"], ["sam22", "sam"]]);
{ const a = A[21]; js(`folderIn("#folder",${a.toFixed(2)})`); popT("#t22a", wt(14, 5)); popT("#t22b", wt(14, 6)); popT("#t22c", wt(14, 7)); }
// 23 disclaimer card, exactly 6.0 s
const DISC = "General information, not legal or immigration advice. Rules are announced, not final. Check GOV.UK or a regulated adviser (OISC or solicitor).";
scene(A[22], "#E9E1CF", `<div class="disc" id="disc"><div class="dh">SAFETY NOTE</div><div class="db" id="dbody"></div></div>`);
// 24 subscribe
scene(A[23], "#F2C230", `${fig("alif24", "alif", 180, 250, 1.15)}${fig("sam24", "sam", 1440, 250, 1.15, true)}${big("sub", "SUBSCRIBE", 960, 90, 230, "inkblack c")}${tag("t24", "for more UK student guides", 560, 400, "k")}<div class="plant" id="plant24" style="left:830px;top:520px">${plant(230)}</div>`, [["alif24", "alif"], ["sam24", "sam"]]);
{ const a = A[23]; slamT("#sub", Math.max(a + 0.1, st(16) - 0.05)); popT("#t24", wt(16, 3)); js(`tl.fromTo("#plant24",{opacity:1,y:600},{opacity:1,y:0,duration:.4,ease:sm("back.out(1.5)",.4),immediateRender:false},${wt(16, 5).toFixed(2)})`); cue(wt(16, 5), "pop", 0.8); }

// ---------- figure motion (auto): enter, bob, head tilts, mouth flaps while their line plays ----------
SC.forEach((s, i) => {
  const a = s.a, b = E(i);
  s.figs.forEach(([id, who], fi) => {
    const fromX = who === "alif" ? -600 : 600;
    js(`figIn("${id}",${(a + fi * 0.1).toFixed(2)},${fromX})`); cue(a + fi * 0.1, "whoosh", 0.4);
    js(`bob("${id}",${(a + 0.5).toFixed(2)},${b.toFixed(2)})`);
    let k = 0; for (let t = a + 0.9; t < b - 0.5; t += 1.3 + (k % 3) * 0.4, k++) js(`tilt("${id}",${[-6, 5, -3, 7][k % 4]},${t.toFixed(2)})`);
    LINES.forEach((L, li) => { const isW = (L.who === "A") === (who === "sam"); if (!isW) return; const x = Math.max(a, L.start), y = Math.min(b, L.start + L.dur); if (y - x > 0.25) { js(`talk("${id}",${x.toFixed(2)},${y.toFixed(2)})`); js(`arm("${id}","R",${[-28, -50, -20][li % 3]},${(x + 0.1).toFixed(2)},.25)`); js(`arm("${id}","R",0,${Math.min(y - 0.3, x + 1.1).toFixed(2)},.4)`); } });
  });
});
// faces (hand-set per figure)
const FACE = { sam1: "N", alif4: "C", alif8: "H", sam8: "H", sam9: "N", sam10: "N", alif13: "N", alif22: "H", sam22: "H", alif24: "H", sam24: "H", sam19: "N", sam20: "N", sam21: "H" };
Object.entries(FACE).forEach(([id, f]) => { const s = SC.find((x) => x.figs.some((q) => q[0] === id)); js(`face("${id}","${f}",${(s.a + 0.05).toFixed(2)})`); });
js(`face("alif4","C",${wt(1, 10).toFixed(2)})`);
js(`face("alif13","H",${st(7).toFixed(2)})`);
for (let k = 0; k < 5; k++) js(`face("sam${14 + k}","${k === 4 ? "H" : "N"}",${(A[13 + k] + 0.05).toFixed(2)})`);

// ---------- captions (script text, chunk starts snapped to ASR words) ----------
const FIX = [[/gov dot you-kay/gi, "GOV.UK"], [/Life in the you-kay test/g, "Life in the UK test"], [/Aleef/g, "Alif"], [/\bB two\b/g, "B2"], [/\bB one\b/g, "B1"], [/\bU K\b/g, "UK"], [/twenty-seventh/g, "27th"]];
const CAPS = [];
LINES.forEach((L, li) => {
  let txt = L.text; for (const [x, y] of FIX) txt = txt.replace(x, y);
  const ws = txt.split(/\s+/); const chunks = []; let cur2 = [];
  ws.forEach((w) => { cur2.push(w); if (cur2.length >= 6 || (/[.?!,:]$/.test(w) && cur2.length >= 3)) { chunks.push(cur2); cur2 = []; } });
  if (cur2.length) { if (chunks.length && cur2.length < 3) chunks[chunks.length - 1].push(...cur2); else chunks.push(cur2); }
  let j = 0; const nW = lw(li).length || 1;
  const starts = chunks.map((c) => { const k = Math.round(j * nW / ws.length); j += c.length; return j - c.length === 0 ? L.start : wt(li, Math.min(k, nW - 1)); });
  chunks.forEach((c, ci) => { const e = ci + 1 < chunks.length ? starts[ci + 1] - 0.03 : L.start + L.dur; CAPS.push([c.join(" "), +starts[ci].toFixed(2), +e.toFixed(2)]); });
});
CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; if (nx && c[2] > nx[1]) c[2] = nx[1] - 0.02; });

const css = mkcss(W, H) + `
  .hz { position:absolute; opacity:0; background:#F2C230; border:10px solid #141210; box-shadow:0 18px 40px rgba(0,0,0,.4); padding:18px; }
  .hz:before { content:""; position:absolute; left:-10px; right:-10px; top:-10px; height:34px; background:repeating-linear-gradient(-45deg,#F2C230 0 26px,#141210 26px 52px); }
  .hz:after { content:""; position:absolute; left:-10px; right:-10px; bottom:-10px; height:34px; background:repeating-linear-gradient(-45deg,#F2C230 0 26px,#141210 26px 52px); }
  .hzi { position:absolute; left:20px; right:20px; top:50px; bottom:50px; display:flex; align-items:center; justify-content:center; text-align:center; font-family:'Anton',sans-serif; line-height:.98; color:#141210; background:#FBF8F0; }
  .hbar { position:absolute; left:-20px; right:-20px; height:50px; opacity:0; background:repeating-linear-gradient(-45deg,#F2C230 0 30px,#141210 30px 60px); border-top:6px solid #141210; border-bottom:6px solid #141210; }
  .tq { position:absolute; opacity:0; width:560px; background:#FBF8F0; border:4px solid #141210; box-shadow:8px 8px 0 #141210; padding:18px 24px; display:flex; gap:22px; align-items:center; }
  .qm { flex:none; width:100px; height:100px; border-radius:50%; background:#F28C28; border:5px solid #141210; font:400 90px 'Anton',sans-serif; text-align:center; line-height:100px; }
  .ql { font:400 48px 'Anton',sans-serif; letter-spacing:1px; } .qs { font:700 28px 'Inter',sans-serif; color:#5B554C; margin-top:4px; }
  .ckc { position:absolute; left:80px; top:110px; width:960px; height:790px; background:#FBF8F0; border:4px solid #141210; box-shadow:12px 14px 0 #141210; padding:30px 44px; opacity:0; transform:rotate(-1deg); }
  .ckh { font:400 74px 'Anton',sans-serif; color:#C8302B; letter-spacing:4px; margin-bottom:10px; }
  .ck { display:flex; align-items:center; gap:44px; font:700 42px/1.15 'Inter',sans-serif; margin:20px 0; min-height:96px; } .ck span:last-child { flex:1; }
  .bx { flex:none; width:84px; height:84px; border:6px solid #141210; background:#fff; position:relative; display:inline-block; }
  .tk { position:absolute; left:-2px; top:-18px; font:900 104px 'Archivo Black',sans-serif; font-style:normal; color:#2E9E5B; -webkit-text-stroke:4px #141210; transform:rotate(-6deg); }
  .folder { position:absolute; left:520px; top:640px; opacity:0; width:300px; height:230px; } .folder .ft { width:120px; height:30px; background:#D9A441; border:5px solid #141210; border-bottom:0; border-radius:12px 12px 0 0; margin-left:12px; }
  .folder .fbody { width:300px; height:200px; background:#E9B43A; border:5px solid #141210; font:400 60px/1.0 'Anton',sans-serif; text-align:center; padding-top:34px; box-shadow:8px 8px 0 #141210; }
`;
const css2 = css;
const SCRIPTJS = JS.join("\n  ");
const html = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" />
<script src="gsap.min.js"></script>
${RFONTS}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Courier+Prime:wght@700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Anton&family=Archivo+Black&display=swap" />
<style>${css2}</style></head><body>
${RDEFS}
<svg width="0" height="0" style="position:absolute"><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.9 0"/></filter></svg>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
  <div id="film" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0" style="position:absolute; inset:0;">
    ${SC.map((s, i) => `<div class="scene" id="s${i + 1}">${s.html}</div>`).join("\n")}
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
  const SCN = ${JSON.stringify(A.map((a, i) => [a, E(i)]))};
  SCN.forEach(([a, b], i) => { tl.set("#s" + (i + 1), { opacity: 1 }, a); if (i < SCN.length - 1) tl.set("#s" + (i + 1), { opacity: 0 }, b); });
  const ph = (id, at, from, rot, endAt) => {
    tl.fromTo("#" + id, Object.assign({ opacity: 1 }, from), { opacity: 1, x: 0, y: 0, scale: 1, rotation: rot, duration: 0.34, ease: sm("back.out(1.5)", 0.34), immediateRender: false }, at);
    tl.fromTo("#" + id + "_i", { scale: 1.0 }, { scale: 1.14, duration: Math.max(.5, endAt - at), ease: "none", immediateRender: false }, at);
  };
  const popT = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 0.4, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: sm("back.out(2.2)", 0.24), immediateRender: false }, at);
  const slamT = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power4.in", immediateRender: false }, at);
  const hzIn = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 2.2 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, at);
  const tick = (sel, at) => tl.fromTo(sel, { opacity: 0, scale: 2.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power4.in", immediateRender: false }, at);
  const typeIn = (id, text, at, cps) => { for (let i = 0; i < text.length; i++) tl.set("#" + id + "_" + i, { opacity: 1 }, at + i / cps); };
  const draw = (sel, at, d) => { const el = document.querySelector(sel); const L = el.getTotalLength(); tl.fromTo(sel, { strokeDasharray: L, strokeDashoffset: L, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, duration: d, ease: "power1.inOut", immediateRender: false }, at); };
  const cardIn = (sel, at, rot) => tl.fromTo(sel, { opacity: 1, y: 420, rotation: rot - 5 }, { opacity: 1, y: 0, rotation: rot, duration: .4, ease: sm("power3.out", .4), immediateRender: false }, at);
  const hl = (sel, at, d) => tl.fromTo(sel, { backgroundSize: "0% 80%" }, { backgroundSize: "100% 80%", duration: d || .35, ease: "none", immediateRender: false }, at);
  const counter = (id, a, b, at, d) => { const o = { n: a }; tl.fromTo(o, { n: a }, { n: b, duration: d, ease: "none", immediateRender: false, onUpdate: () => { document.getElementById(id).textContent = Math.round(o.n); } }, at); };
  const folderIn = (sel, at) => tl.fromTo(sel, { opacity: 1, y: 700 }, { opacity: 1, y: 0, duration: .4, ease: sm("back.out(1.5)", .4), immediateRender: false }, at + .3);
  const figIn = (id, at, fromX) => { tl.fromTo("#" + id, { opacity: 1, x: fromX, y: 0 }, { opacity: 1, x: 0, duration: .45, ease: sm("power3.out", .45), immediateRender: false }, at); };
  const bob = (id, a, b) => { const c = { t: 0 }; tl.fromTo(c, { t: 0 }, { t: b - a, duration: b - a, ease: "none", immediateRender: false, onUpdate: () => { const k = Math.floor(c.t * 6); const el = document.querySelector("#" + id + " .bd"); const h = document.querySelector("#" + id + " .hd"); const y = (k % 2) * 4; el.style.translate = "0 " + y + "px"; h.style.translate = "0 " + (y * 1.4) + "px"; } }, a); };
  const face = (id, kind, at) => { tl.set("#" + id + " .face", { opacity: 0 }, at); tl.set("#" + id + " .f" + kind, { opacity: 1 }, at); };
  const arm = (id, side, deg, at, d) => tl.to("#" + id + " .ar" + side, { rotation: deg, svgOrigin: side === "L" ? "96 222" : "204 222", duration: d || .22, ease: sm("back.out(1.6)", d || .22), immediateRender: false }, at);
  const tilt = (id, deg, at) => tl.to("#" + id + " .hd", { rotation: deg, svgOrigin: "150 190", duration: .25, ease: sm("power2.out", .25), immediateRender: false }, at);
  // mouth flaps: deterministic open/close pattern at ~9 Hz while the line plays
  const MO = [3, 9, 5, 12, 2, 8, 11, 4, 7, 2];
  const talk = (id, a, b) => { let k = 0; for (let t = a; t < b - 0.05; t += 0.11, k++) tl.set("#" + id + " .mo", { attr: { ry: MO[(k * 7 + Math.floor(a * 10)) % MO.length] }, opacity: 1 }, t); tl.set("#" + id + " .mo", { opacity: 0 }, b); };
  const shrug = (id, at) => { arm(id, "L", 35, at + .2); arm(id, "R", -35, at + .2); tilt(id, -9, at + .2); arm(id, "L", 0, at + 1.6, .4); arm(id, "R", 0, at + 1.6, .4); tilt(id, 0, at + 1.6); };

  ${SCRIPTJS}

  const CAPS = ${JSON.stringify(CAPS.map((c) => [c[1], c[2]]))};
  CAPS.forEach(([a, b], i) => { tl.set("#cap" + i, { opacity: 1 }, a); tl.set("#cap" + i, { opacity: 0 }, b); });
  // disclaimer card: in at its line start, typewriter, exactly 6.0 s on screen
  { const A0 = ${A[22].toFixed(2)}; const txt = ${JSON.stringify(DISC)}; const el = document.getElementById("dbody"); el.innerHTML = [...txt].map((c, i) => "<span id='dc" + i + "'>" + (c === " " ? "&nbsp;" : c) + "</span>").join("").replace(/(&nbsp;)/g, " ");
    tl.fromTo("#disc", { opacity: 1, y: 900, rotation: 3 }, { opacity: 1, y: 0, rotation: 0, duration: .4, ease: sm("power3.out", .4), immediateRender: false }, A0 + 0.02);
    [...txt].forEach((c, i) => tl.set("#dc" + i, { opacity: 1 }, A0 + 0.5 + i / 34)); }
  { const c = { t: 0 }; const h = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x) - 0.5; };
    tl.fromTo(c, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: true, onUpdate: () => { const k = Math.floor(c.t * 12);
      document.querySelectorAll(".tag, .typ, .big").forEach((el, i) => { el.style.translate = (h(i, k) * 2.4).toFixed(2) + "px " + (h(i + 50, k) * 2.4).toFixed(2) + "px"; });
      const g = document.getElementById("grain"); g.style.translate = Math.round(h(1, k) * 70) + "px " + Math.round(h(2, k) * 70) + "px"; } }, 0); }
  tl.to({}, { duration: DUR }, 0);
  window.__timelines["main"] = tl;
</script></body></html>`;
writeFileSync("index.html", html);
// sfx: typewriter for disclaimer
for (let i = 0; i < DISC.length; i += 3) cue(A[22] + 0.5 + i / 34, "key-press", 0.35);
cue(A[22] + 0.02, "paper-slide", 0.9);
writeFileSync("sfx.json", JSON.stringify(SFX));
writeFileSync("caps.json", JSON.stringify(CAPS));
console.log("built", SC.length, "scenes", DUR, "s,", SFX.length, "cues,", CAPS.length, "caps; disclaimer", A[22].toFixed(2), "->", E(22).toFixed(2), "(", (E(22) - A[22]).toFixed(2), ")");
console.log("scene lengths", A.map((a, i) => +(E(i) - a).toFixed(1)).join(" "));
