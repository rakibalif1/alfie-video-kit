SC.sort((a,b)=>a[0]-b[0]);if(BAD.length)console.log('NO WORD: '+BAD.join(' '));window.BAD=BAD;window.SHOTS=SC.map(q=>[q[0],q[2]]);
const NAMES=[...new Set(USED)];
window.ready=Promise.all([document.fonts.load('40px Gochi'),...NAMES.map(k=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{IM[k]=i;r()};i.onerror=()=>j(Error('no picture '+k));i.src='pics/'+k+'.jpg'}))]);
window.seek=async t=>{await window.ready;BO=Math.floor(t*8);X.fillStyle='#000';X.fillRect(0,0,W,H);let s=SC[0];for(const q of SC)if(q[0]<=t)s=q;s[1](t,t-s[0]);flush();finish(t);return 1};
