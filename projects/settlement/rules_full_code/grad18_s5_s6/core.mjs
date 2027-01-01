// shared core for s5/s6 (adapted from rules_full s3 template). Scene t=0 = window start.
import fs from 'node:fs';
import { fig, FIGCSS } from '/home/user/settlement/rules_full/scenes/common/figs2.mjs';
export { fig };
export const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
const R = '/home/user/graduate18/video/audio/';
export function timing(sceneId, W0, W1) {
  const ALL = JSON.parse(fs.readFileSync(R + 'lines115.json')).filter(l => l.scene === sceneId);
  const WD = JSON.parse(fs.readFileSync(R + 'words.json'));
  const D = +(W1 - W0).toFixed(3);
  const lines = ALL.map(l => {
    const t = l.text.split(/\s+/), s = l.start - W0, e = WD.find(x => x.i === l.i), A = e.words;
    const nz = x => x.toLowerCase().replace(/[^a-z0-9]/g, '');
    const m = new Array(t.length).fill(-1); let j = 0;
    t.forEach((x, i) => { for (let k = j; k < Math.min(A.length, j + 3); k++) if (nz(A[k][0]) && nz(A[k][0]) === nz(x)) { m[i] = k; j = k + 1; break; } });
    const res = new Array(t.length); let i = 0, jp = 0;
    const spread = (i0, i1, ta, tb) => { const tot = t.slice(i0, i1).reduce((q, x) => q + x.length + 1, 0); let c = ta; for (let q = i0; q < i1; q++) { const d = (tb - ta) * (t[q].length + 1) / tot; res[q] = [c, Math.max(c + .05, c + d - .02)]; c += d; } };
    while (i < t.length) {
      if (m[i] >= 0) { res[i] = [A[m[i]][1], Math.min(A[m[i]][2], A[m[i]][1] + 1.0)]; jp = m[i] + 1; i++; continue; }
      let i1 = i; while (i1 < t.length && m[i1] < 0) i1++;
      const jn = i1 < t.length ? m[i1] : A.length;
      let ta, tb;
      if (jn > jp) { ta = A[jp][1]; tb = A[jn - 1][2]; } else { ta = jp > 0 ? A[jp - 1][2] : 0; tb = i1 < t.length ? A[jn][1] : ta + .4 * (i1 - i); }
      if (tb < ta + .1) tb = ta + .1 * (i1 - i);
      spread(i, i1, ta, tb); i = i1;
    }
    const ws = t.map((x, k) => [x, s + res[k][0], s + res[k][1]]);
    return { who: l.who, s, d: l.dur, ws };
  });
  const w = (li, k, e = 1) => lines[li].ws[Math.min(k, lines[li].ws.length - 1)][e];
  const chunks = []; lines.forEach((L, li) => { let a = 0; L.ws.forEach(([t], k) => { if (k - a >= 4 || /[.,?]$/.test(t) || k === L.ws.length - 1) { chunks.push({ li, a, b: k }); a = k + 1; } }); });
  chunks.forEach(c => { c.t0 = lines[c.li].ws[c.a][1] - .06; c.t1 = lines[c.li].ws[c.b][2] + .25; });
  chunks.forEach((c, i) => { if (chunks[i + 1] && c.t1 > chunks[i + 1].t0) c.t1 = chunks[i + 1].t0 - .01; });
  const flat = []; lines.forEach((L, li) => L.ws.forEach((x, k) => flat.push({ li, k, w: x[0], a: x[1], b: x[2], who: L.who })));
  const capHtml = chunks.map((c, ci) => `<div class="cap" id="cap${ci}"><span class="pill">${flat.filter(x => x.li === c.li && x.k >= c.a && x.k <= c.b).map(x => `<span class="w" data-i="${flat.indexOf(x)}">${x.w}</span>`).join(' ')}</span></div>`).join('');
  return { lines, w, chunks, flat, capHtml, D };
}
export const WINS = () => JSON.parse(fs.readFileSync('assets/windows.json'));
export const bd = () => { const WI = WINS().dusk; return `<div class="plane bgp"><img src="assets/sky_dusk.jpg"/></div><div class="plane bgp"><img src="assets/far_dusk.png"/></div><div class="plane bgp"><img src="assets/near_dusk.png"/>${WI.map(([x, y, w, h], i) => `<i class="win dusk" data-k="${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('')}</div><div class="plane bgp"><img src="assets/ground_dusk.png"/></div><div class="plane bgp"><img src="assets/bokeh.png"/></div>`; };
export const photo = (id, src, extra = '') => `<div class="ph" id="${id}"><img src="${src}"/></div><div class="tint"></div><div class="frame"></div>${extra}`;
export const pair = n => fig('fa' + n, 'alif', 140, 176, .75, false) + fig('fs' + n, 'sam', 885, 176, .75, true);
export const CSS = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#14213D}
.scene{position:absolute;inset:0;overflow:hidden;opacity:0}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px}.plane img{width:100%;height:100%;display:block;position:absolute;left:0;top:0}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85);opacity:.7}
.ph{position:absolute;inset:0;overflow:hidden}.ph img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
.tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,33,61,.45),rgba(20,33,61,.1) 40%,rgba(242,165,65,.18));mix-blend-mode:multiply}
.frame{position:absolute;inset:10px;border:6px solid #F4EDE1;outline:4px solid #1B1613;z-index:15;pointer-events:none}
${FIGCSS}
.cap{position:absolute;left:0;right:0;bottom:30px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.88);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px;color:#F4EDE1}.pill .w.on{color:#F2A541}
.badge{position:absolute;right:10px;bottom:4px;z-index:85;font:700 15px 'Archivo Black',sans-serif;color:#F4EDE1;background:rgba(12,18,40,.8);padding:2px 10px;border-radius:10px;letter-spacing:.3px}
.tag{position:absolute;font:400 34px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:20}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}.tag.blue{background:#3A6EA5;color:#F4EDE1}
.tape{position:absolute;left:34px;top:26px;z-index:55;opacity:0;font:400 31px 'Anton';letter-spacing:3px;color:#14213D;padding:6px 26px 8px;white-space:nowrap;outline:3px solid #1B1613;box-shadow:6px 6px 0 rgba(20,33,61,.6);background:repeating-linear-gradient(-45deg,#F2A541 0 22px,#E8922A 22px 44px);transform:rotate(-2deg)}
.big{position:absolute;font:400 150px/1 'Anton';white-space:nowrap;opacity:0;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;z-index:25;color:#F2A541}
.card{position:absolute;background:#F4EDE1;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:12;color:#14213D;font-family:'Anton'}
.card .hd{position:absolute;left:0;right:0;top:0;height:58px;background:#14213D;color:#F4EDE1;font:400 28px 'Anton';letter-spacing:3px;text-align:center;padding-top:13px}
.card .ln{position:absolute;left:30px;right:30px;height:12px;background:#14213D33}
.flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90;pointer-events:none}
.cal{position:absolute;width:420px;height:370px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:12}
.cal .hd{position:absolute;left:0;right:0;top:0;height:56px;background:#D1495B;color:#F4EDE1;font:400 36px 'Anton';letter-spacing:4px;text-align:center;padding-top:7px;border-bottom:4px solid #1B1613}
.cal .g{position:absolute;left:8px;top:68px;width:406px;height:290px}.dn{position:absolute;width:56px;text-align:center;font:400 20px 'Anton';color:#D1495B}
.cell{position:absolute;width:56px;height:46px;border:2px solid #14213D66;font:700 22px 'Archivo Black';color:#14213D;text-align:center;padding-top:8px;font-style:normal;background:#fffc}
.ring{position:absolute;border:6px solid #D1495B;border-radius:50%;opacity:0;width:70px;height:62px}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}#paper img{width:100%;height:100%;object-fit:cover}`;
// timeline helper source (inserted in page)
export const PAGEJS = `
const tl=gsap.timeline({paused:true}),E='power3.out';
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
const w=(li,k,e)=>{const L=W.filter(x=>x.li===li);return L[Math.min(k,L.length-1)][e||'a']};
document.querySelectorAll('.win').forEach((e,i)=>{const a=.35+(Math.sin(i*12.9)*.5+.5)*.6;tl.set(e,{opacity:a},0)});
const push=(id,[a,b],f,t,o)=>tl.fromTo(id+' img',{scale:f,xPercent:o?o[0]:0,yPercent:o?o[1]:0},{scale:t,xPercent:o?o[2]:0,yPercent:o?o[3]:0,duration:b-a,ease:'none'},a);
const pop=(q,t,r=-2)=>tl.fromTo(q,{opacity:0,scale:2,rotation:-10},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)'},t);
const slide=(q,t,dx=-50)=>tl.fromTo(q,{opacity:0,x:dx},{opacity:1,x:0,duration:.3,ease:E},t);
const card=(q,t,r=-1.5)=>tl.fromTo(q,{opacity:0,y:90,rotation:r+6,scale:.85},{opacity:1,y:0,rotation:r,scale:1,duration:.45,ease:'back.out(1.5)'},t);
const hide=(q,t)=>tl.set(q,{opacity:0},t);
const pv=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
const flap=(id,who,t0,t1)=>W.filter(x=>x.who===who&&x.a>=t0&&x.a<t1).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+(Math.sin(i*7.1+x.li)*.5+.5)*8;tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
const idle=(ids2,a,b)=>ids2.forEach((id,k)=>{for(let t=a+.4,i=0;t<b-.5;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}[1.1,3.0,5.1].forEach(bb=>{const t=a+bb+k*.7;if(t<b){tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)}})});
// puppet pair n active in shot [a,b]: enter, idle, lip-flap (Alfie=S voice, Sam=A voice)
const actors=(n,a,b,fa='N',fs='N')=>{tl.fromTo('#fa'+n,{opacity:0,x:-130},{opacity:1,x:0,duration:.4,ease:E},a).fromTo('#fs'+n,{opacity:0,x:130},{opacity:1,x:0,duration:.4,ease:E},a+.05);idle(['#fa'+n,'#fs'+n],a,b);flap('#fa'+n,'S',a,b);flap('#fs'+n,'A',a,b);face('#fa'+n,fa,a);face('#fs'+n,fs,a)};
const showShots=(ids,B)=>ids.forEach((id,i)=>{tl.set('#'+id,{opacity:1},B[i]);tl.set('#'+id,{opacity:0},B[i+1]+0)});
const drift=(ids,B,list)=>list.forEach(si=>document.querySelectorAll('#'+ids[si]+' .bgp').forEach((p,k)=>tl.fromTo(p,{scale:1.03+k*.01,x:0},{scale:1,x:-8-k*8,duration:B[si+1]-B[si],ease:'none'},B[si])));
const finish=()=>{CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
W.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=W[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.li===x.li&&nx.a-x.b<.4?nx.a:x.b+.12)});
AnimeFinish.twos(tl,['.tag','.big','.stamp','.tape'],12,1.6);tl.to('#root',{opacity:1},0);tl.to({},{duration:D},0);window.__timelines=window.__timelines||{};window.__timelines['main']=tl;};`;
export function page(T, css, body, script) {
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&display=swap"/><style>${CSS}${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${T.D}" data-width="1280" data-height="720">
${body}${T.capHtml}
<div class="badge">Info as of December 2026 &middot; always check GOV.UK</div>
<div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div></div>
<script>${AFJS}</script>
<script>const W=${JSON.stringify(T.flat)},CH=${JSON.stringify(T.chunks)},D=${T.D};${PAGEJS}
${script}
finish();</script></body></html>`;
}
