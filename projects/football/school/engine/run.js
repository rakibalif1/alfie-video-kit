SC.forEach((s,i)=>s[4]=i);SC.sort((a,b)=>a[0]-b[0]);CLUBAT.sort((a,b)=>a[0]-b[0]);if(BAD.length)console.log('NO WORD: '+BAD.join(' '));window.BAD=BAD;window.SHOTS=SC.map(q=>[q[0],q[2]]);window.CUES=CUES;
const load=k=>new Promise(r=>{const i=new Image;i.decoding='sync';i.onload=()=>{IM[k]=i;r()};i.onerror=()=>{console.log('NO PICTURE '+k);const c=cvs(1600,900),g=c.getContext('2d');g.fillStyle='#5b6b7a';g.fillRect(0,0,1600,900);g.fillStyle='#fff';g.font='90px sans-serif';g.fillText(k,200,450);IM[k]=c;r()};i.src='pics/'+k+'.jpg'});
window.ready=Promise.all([...['Al','B6','B7','B8','Ka','SE','PH','GH'].map(f=>document.fonts.load('40px '+f)),...[...USED].map(load)]);
window.seek=async t=>{await window.ready;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#000';X.fillRect(0,0,W,H);let s=SC[0];for(const q of SC)if(q[0]<=t)s=q;s[1](t,t-s[0]);
 let n=null;for(const q of CLUBAT)if(q[0]<=t)n=q;if(n&&n[1])tag(n[1],cl((t-n[0])/.3));
 for(const[r,n,e]of NAMES)wh(t,r,n,960,150,104,{end:typeof e=='number'?at(r)+e:e});
 for(const[d,n]of WALLS)if(t>=d&&t<d+1.2)wall(t,d,n);
 X.globalAlpha=.09;X.globalCompositeOperation='overlay';const f=Math.floor(t*12);X.drawImage(GR,-(rnd(f)*40),-(rnd(f+9)*40),W+80,H+80);X.globalCompositeOperation='source-over';X.globalAlpha=1;return 1};
