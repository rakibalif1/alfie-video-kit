LATER.forEach(f=>f());SC.sort((a,b)=>a[0]-b[0]);CUES.sort((a,b)=>a[1]-b[1]);if(BAD.length)console.log('NO WORD: '+BAD.join(' '));if(SHORT.length)console.log('NO PICTURE LEFT: '+Object.entries(SHORT.reduce((o,c)=>(o[c]=(o[c]||0)+1,o),{})).join(' '));
window.BAD=BAD;window.SHOTS=SC.map(q=>[q[0],q[3]]);window.CUES=CUES;
const load=k=>new Promise(r=>{const i=new Image;i.decoding='sync';i.onload=()=>{IM[k]=i;r()};i.onerror=()=>{console.log('NO PICTURE '+k);const c=cvs(1600,900),g=c.getContext('2d');g.fillStyle='#5b6b7a';g.fillRect(0,0,1600,900);IM[k]=c;r()};i.src='pics/'+k+'.jpg'});
// pictures are loaded when they are needed (400 big photos do not fit in memory at once)
const LRU=[];const need=async k=>{if(IM[k]){const i=LRU.indexOf(k);i>=0&&LRU.push(LRU.splice(i,1)[0]);return}await load(k);LRU.push(k);while(LRU.length>16)delete IM[LRU.shift()]};
window.ready=Promise.all(['Al','B6','B7','B8','Ka','SE','LO'].map(f=>document.fonts.load('40px '+f)));
window.seek=async t=>{await window.ready;let i=0;for(let q=0;q<SC.length;q++)if(SC[q][0]<=t)i=q;for(const q of[i-1,i])if(SC[q])await need(SC[q][3]);if(window.EXTRA)for(const k of EXTRA)if(!IM[k])await load(k);for(const m of MULTI)if(t>=m[0]-.1&&t<=m[1])for(const k of m[2])await need(k);
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#000';X.fillRect(0,0,W,H);const s=SC[i];s[1](t,t-s[0]);
 for(const[a,b,f]of LAYERS)if(t>=a&&t<b){X.globalAlpha=1;f(t)}for(const c of ROUNDS)rcard(t,c);X.globalAlpha=1;if(!ROUNDS.some(c=>t>c.a&&t<c.b)||1)board(t);
 X.globalAlpha=.08;X.globalCompositeOperation='overlay';const f=Math.floor(t*12);X.drawImage(GR,-(rnd(f)*40),-(rnd(f+9)*40),W+80,H+80);X.globalCompositeOperation='source-over';X.globalAlpha=1;return 1};
