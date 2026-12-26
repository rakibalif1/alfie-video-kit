const {execSync}=require('child_process'),pw=require('playwright'),path=require('path');
(async()=>{const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:1280,height:720}});
for(const k of ['A','B','C']){execSync('node gen.mjs '+k,{cwd:__dirname});await p.goto('file://'+path.join(__dirname,'t.html'));await p.waitForFunction('window.DONE');await p.screenshot({path:`thumb_${k}.jpg`,type:'jpeg',quality:90});}
await b.close();})();
