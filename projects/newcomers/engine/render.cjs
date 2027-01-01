// node render.cjs OUTDIR T0 T1 [v]  : worker that takes the next free 10-second piece, films it and encodes it. Run 4 at once; stop and start again any time.
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const[,,out,a,b,v]=process.argv,FPS=24,F0=Math.round(+a*FPS),F1=Math.floor(+b*FPS),L=240;fs.mkdirSync(out,{recursive:true});
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const p=await br.newPage({viewport:v?{width:1080,height:1920}:{width:1920,height:1080}});let bad=null;p.on('pageerror',e=>{bad=e.message;console.log('ERR',e.message)});
await p.goto('file:///home/user/newcomers/full/page/index.html'+(v?'#v':''));await p.evaluate(()=>Promise.all(['700 40px Cinzel','800 40px Cinzel','600 40px Corm','italic 600 40px Corm','700 40px Corm','italic 700 40px Corm','40px Metam','40px Uncial','40px Rune','40px Frak','40px Fell','italic 40px Fell','40px Yatra'].map(f=>document.fonts.load(f)).concat(document.fonts.ready)));
for(let c=0;F0+c*L<F1;c++){const n=`${out}/${String(c).padStart(4,'0')}`;if(fs.existsSync(n+'.mp4'))continue;try{fs.mkdirSync(n+'.lock')}catch(e){continue}
const s=F0+c*L,e=Math.min(F1,s+L),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',String(FPS),'-i','-','-c:v','libx264','-threads','1','-crf','17','-preset','medium','-g','48','-pix_fmt','yuv420p','-vf','scale=in_range=pc:out_color_matrix=bt709:out_range=tv,noise=alls=4:allf=t','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-f','mp4',n+'.tmp'],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));
{const n=await p.evaluate(([a,b])=>need(a,b),[s/FPS,e/FPS]);await p.evaluate(n=>load(n),n);const m=await p.evaluate(()=>window.BAD||[]);if(m.length)console.log('BAD',m.join('|'))}
for(let f=s;f<e;f++){await p.evaluate(t=>{seek(t)},f/FPS);const j=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();const code=await done;if(code||bad){console.log('FAIL',c,code,bad);process.exit(1)}fs.renameSync(n+'.tmp',n+'.mp4');fs.rmdirSync(n+'.lock');console.log('piece',c,'done')}
await br.close()})();
