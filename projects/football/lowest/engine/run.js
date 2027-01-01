SC.sort((a,b)=>a[0]-b[0]);CLUBAT.sort((a,b)=>a[0]-b[0]);if(BAD.length)console.log('NO WORD: '+BAD.join(' '));window.BAD=BAD;window.SHOTS=SC.map(q=>[q[0],q[2]]);window.CUES=CUES;
const NAMES=[...USED],HTN=[...new Set(FRONTP)];use('wood');
const load=k=>new Promise((r,j)=>{const i=new Image;i.decoding='sync';i.onload=()=>{IM[k]=i;r()};i.onerror=()=>{console.log('NO PICTURE '+k);const c=cvs(1600,900),g=c.getContext('2d');g.fillStyle='#5b6b7a';g.fillRect(0,0,1600,900);g.fillStyle='#fff';g.font='90px sans-serif';g.fillText(k,200,450);IM[k]=c;r()};i.src='pics/'+k+'.jpg'});
window.ready=Promise.all([...['Bl','Os','Ka','Ab','An'].map(f=>document.fonts.load('40px '+f)),document.fonts.load('700 40px Os'),...[...new Set([...NAMES,...HTN,'wood'])].map(load),...HTN.map(k=>load('ht_'+k))]);
window.seek=async t=>{await window.ready;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#000';X.fillRect(0,0,W,H);let s=SC[0];for(const q of SC)if(q[0]<=t)s=q;s[1](t,t-s[0]);
 if(s[3]=='photo'&&!s[5]){let n=null;for(const q of CLUBAT)if(q[0]<=t)n=q;if(n&&n[1])badge(n[1],104,104,74)}
 X.globalAlpha=.10;X.globalCompositeOperation='overlay';const f=Math.floor(t*12);X.drawImage(GR,-(rnd(f)*40),-(rnd(f+9)*40),W+80,H+80);X.globalCompositeOperation='source-over';X.globalAlpha=1;return 1};
