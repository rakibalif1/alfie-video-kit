// lists every photo key used in spec.js -> usedkeys.txt, and says what is missing or used twice
const fs=require('fs');const s=fs.readFileSync('page/spec.js','utf8');const U={};
const S=(a,b,p)=>{(U[p]=U[p]||[]).push('S'+a)},N=(a,b,c,p)=>{if(p)(U[p]=U[p]||[]).push('N'+a)},K=()=>{},X=()=>{},D=()=>{};
eval('const window={},W=()=>0,KS={push(){}},P=()=>{};'+s.replace(/function BAR[\s\S]*?\nconst MINT/,'const BAR=()=>{};const MINT')+';SPEC()');
const raw=new Set(fs.readdirSync('raw').map(x=>x.split('.')[0]));
console.log('total',Object.keys(U).length,'MISSING',Object.keys(U).filter(k=>!raw.has(k)).map(k=>k+':'+U[k]).join(' '));console.log('DOUBLE',Object.entries(U).filter(x=>x[1].length>1).map(x=>x.join(':')).join(' '));fs.writeFileSync('usedkeys.txt',Object.keys(U).join('\n'));
