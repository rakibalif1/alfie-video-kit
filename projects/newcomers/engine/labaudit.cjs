// every name label, the picture under it, and that picture's own title and description
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const p=await br.newPage();await p.goto('file:///home/user/newcomers/full/page/index.html');
const R=await p.evaluate(()=>O.filter(o=>o.k=='lab').map(o=>[o.a,o.h.replace(/<[^>]+>/g,' '),(S.filter(s=>s.a<=o.a+.6).pop()||{o:{}}).o.i]));await br.close();
const M={...JSON.parse(fs.readFileSync('../ph/meta.json')),...JSON.parse(fs.readFileSync('../ph/meta2.json'))};
for(const[a,h,i]of R){const m=M[i]||{};console.log(a.toFixed(0),h.trim(),'<=',i,'|',(m.t||'?').slice(0,110),'|',(m.date||'')+'|',(m.desc||'').replace(/\s+/g,' ').slice(0,230))}})()
