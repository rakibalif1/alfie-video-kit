const http=require('http'),fs=require('fs'),path=require('path'),pw=require('playwright');
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'t.html':q.url.split('?')[0]);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200);r.end(b);});});
srv.listen(0,async()=>{const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:1280,height:720}});
for(const k of (process.argv[2]||'1,2,3').split(',')){await p.goto(`http://127.0.0.1:${srv.address().port}/?k=${k}`);await p.waitForFunction('window.DONE');await p.waitForTimeout(300);await p.screenshot({path:`thumb${k}.jpg`,type:'jpeg',quality:90});}
await b.close();srv.close();});
