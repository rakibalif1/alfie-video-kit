"""Cut a finished film again without filming or voicing it again: other order of lines, lines out, new end with a place for YouTube's end screen.
recut.py PLAN.json  (run with cbvenv)   PLAN: {"dir","name","title","tempo","order":[[first,last],...], "end":line, "ptr":wav of the new last sentence,"ptr_text","next":thumbnail of the film to point to,"signs":[[word,text],...],"colour":"r,g,b","chapters":{"0":title,"LINE":title}}
Line numbers = lines in full/tl.json. New plans (rule Dec 30: no end screen boxes): "pics":[photo files] instead of "ptr"/"next"/"signs" = the last lines over quick real pictures, then "air" seconds of music; "music":-17.5 lifts the music to that level under the voice.
Writes DIR/recut/: film.mp4 (-14 LUFS, chapters, subtitles), film.srt, chapters.txt, endstart.txt"""
import json,sys,os,re,subprocess as sp,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from PIL import Image,ImageDraw,ImageFont,ImageFilter
P=json.load(open(sys.argv[1]));D=P['dir'];O=D+'/recut';os.makedirs(O,exist_ok=True);T=json.load(open(D+'/full/tl.json'));L=T['lines'];FPS=24;SR=48000
run=lambda *a:sp.run(a,check=True)
src=P.get('src',D+'/full/pic.mp4')
if not os.path.exists(src): src=[D+'/pack/'+f for f in sorted(os.listdir(D+'/pack')) if f.startswith('01_')][0]
fr=lambda t:round(t*FPS)
def cut(i):   # first picture frame of a line: the engines change the picture 0.12 s before the voice, 0.24 s at a new club
    if i==0: return 0
    if i>=len(L): return fr(T['dur'])
    return fr(L[i]['start']-(.24 if L[i]['scene']!=L[i-1]['scene'] else .12))
seg=[(cut(a),cut(b+1),a,b) for a,b in P['order']];E,Z=(P['end']*2)[:2] if isinstance(P['end'],list) else (P['end'],)*2;e0,e1=cut(E),cut(Z+1)  # one line, or [first, last]
# sound: take the voice out of the mix (exact, same samples), so music + effects + laughs can be cut on their own
v,sr=sf.read(D+'/full/voice.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR,sr);m,_=sf.read(D+'/full/mix.wav');n=min(len(v),len(m));v=v[:n];m=m[:n];g=float((v*m.mean(1)).sum()/(v*v).sum());bed=m-g*v[:,None];print('voice in mix x',round(g,3),'bed vs voice dB',round(20*np.log10(np.sqrt((bed**2).mean())/np.sqrt(((g*v)**2).mean())),1))
def avg(y,w): c=np.concatenate([[0],np.cumsum(np.pad(y,(w//2,w-w//2),mode='edge'))]);return ((c[w:]-c[:-w])/w)[:len(y)]   # moving average, fast
def rms(y,w=SR//2): return np.sqrt(np.maximum(avg((y if y.ndim==1 else y.mean(1))**2,w),0))
if 'music' in P:   # music up to the wanted level, but laughs and effects never louder than 5 dB under the voice
    a=np.abs(v)*g;av=np.sqrt(((g*v)[a>.01]**2).mean());rb=rms(bed)+1e-6;lv=np.sqrt((bed.mean(1)**2).mean());G=min(10**(P['music']/20)*av/lv,6);gn=np.maximum(1,np.minimum(G,av*10**(-5/20)/rb));gn=avg(gn,SR//4);bed=bed*gn[:,None];print('music was %.1f dB, now %.1f dB under the voice'%(20*np.log10(lv/av),20*np.log10(np.sqrt((bed.mean(1)**2).mean())/av)))
S=lambda f:int(f*SR/FPS);X=int(.05*SR)
def piece(b,a,z):   # with 50 ms more on both sides for the cross-fade
    i,j=S(a)-X//2,S(z)+X//2;y=np.zeros((j-i,2));p,q=max(0,i),min(j,len(b));y[p-i:q-i]=b[p:q] if b.ndim==2 else b[p:q,None];y[:X]*=np.linspace(0,1,X)[:,None];y[-X:]*=np.linspace(1,0,X)[:,None];return y
# end: last line + new sentence, over a calm bed from the same film
q,qs=(np.zeros(int(P.get('air',9)*SR)),SR) if 'pics' in P else sf.read(P['ptr']);q=q if q.ndim==1 else q.mean(1);q=resample_poly(q,SR,qs);act=lambda y:np.sqrt((y[np.abs(y)>.01]**2).mean());q=q if 'pics' in P else q*act(g*v)/act(q);say=L[Z]['end']-e0/FPS+.35;end=say+len(q)/SR+(0 if 'pics' in P else 1.9);eN=fr(end);end=eN/FPS
total=sum(b-a for a,b,*_ in seg)+eN;out=np.zeros((S(total)+X,2));f=0;pos=[]
for a,b,i,j in seg:
    y=piece(bed,a,b)+piece(g*v,a,b);k=S(f);y=y[X//2:] if k==0 else y;k=max(0,k-X//2);out[k:k+len(y)]+=y;pos.append((f,a,b,i,j));f+=b-a
F0=f;y=piece(g*v,e0,min(e1,fr(L[Z]['end']+.3)));k=S(F0)-X//2;out[k:k+len(y)]+=y;k=int(S(F0)+say*SR);out[k:k+len(q)]+=q[:,None]
c0=S(P['bed'][0]*FPS) if 'bed' in P else S(e0);c1=int(P['bed'][1]*SR) if 'bed' in P else S(cut(len(L)))-int(1.5*SR);b=bed[c0:c1].copy();Lb=len(b);need=S(eN);w=int(.8*SR);y=np.zeros((need+Lb+w,2));k=0
while k<need:
    c=b.copy();c[:w]*=np.linspace(0,1,w)[:,None] if k else 1;c[-w:]*=np.linspace(1,0,w)[:,None];y[k:k+Lb]+=c;k+=Lb-w
y=y[:need];fo=int(1.6*SR);y[-fo:]*=np.linspace(1,0,fo)[:,None];out[S(F0):S(F0)+need]+=y;out=out[:S(total)];sf.write(O+'/mix.wav',out/max(1,np.abs(out).max()/.95),SR)
# time table, captions, chapters
nt={}
for f,a,b,i,j in pos:
    for z in range(i,j+1): nt[z]=(f-a)/FPS
nt.update({z:(F0-e0)/FPS for z in range(E,Z+1)});cap=[]
for a,b,x,_ in T['caps']:
    z=max((i for i in range(len(L)) if L[i]['start']<=a+.06),default=0)
    if z in nt: cap.append([a+nt[z],b+nt[z],x])
st=F0/FPS+say;W=re.split(r'(?<=[?.]) ',P['ptr_text']) if 'ptr' in P else [];tot=sum(map(len,W)) or 1;t=st
for s in W: d=len(q)/SR*len(s)/tot;cap.append([t,t+d,s]);t+=d
cap.sort()
for a,b in zip(cap,cap[1:]): a[1]=min(a[1],b[0])
tc=lambda t:('%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)).replace('.',',');open(O+'/film.srt','w').write(''.join(f'{i+1}\n{tc(a)} --> {tc(b)}\n{x}\n\n' for i,(a,b,x) in enumerate(cap)))
dur=total/FPS;C=[(0 if k=='0' else L[int(k)]['start']+nt[int(k)]-.25,n) for k,n in P['chapters'].items()];C.sort();assert all(b[0]-a[0]>=10 for a,b in zip(C,C[1:])),C
open(O+'/chapters.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C));o=f";FFMETADATA1\ntitle={P['title']}\n"
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[dur]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open(O+'/meta.txt','w').write(o);es=max(F0/FPS,dur-20);open(O+'/endstart.txt','w').write('%d:%02d'%divmod(int(es+.999),60));print('film %.1f s, first club at %.1f, end card %.1f s, YouTube end screen from %s'%(dur,L[int(list(P['chapters'])[1])]['start']+nt[int(list(P['chapters'])[1])],end,open(O+'/endstart.txt').read()))
json.dump({'lines':[[round(L[z]['start']+nt[z],2),z] for z in sorted(nt,key=lambda z:L[z]['start']+nt[z])],'F0':F0/FPS,'dur':dur},open(O+'/tl.json','w'))
if 'sound' in sys.argv: sys.exit()
if 'pics' not in P:
    # end card: a place for the video box (left) and for the round subscribe button (right); it also looks finished without them
    K='/home/user/alfie-video-kit/projects/football/kit/';import base64
    fb=base64.b64encode(open(K+'fonts/bc800.woff2','rb').read()).decode();im=lambda p:'data:image/%s;base64,'%('png' if p.endswith('png') else 'jpeg')+base64.b64encode(open(p,'rb').read()).decode();col=P.get('colour','200,16,46')
    sg=[(0 if w=='-' else next(x[0] for y in L[E:Z+1] for x in y['words'] if re.sub('[^a-z]','',x[1].lower()).startswith(w.lower()))+nt[E]-F0/FPS-.1,s) for w,s in P['signs']]+[(say-.1,'WATCH IT NOW')]
    css="<style>@font-face{font-family:B;src:url(data:font/woff2;base64,"+fb+")}*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;background:transparent;font-family:B;color:#fff;text-align:center}div,img{position:absolute}</style>"
    base=css+f"""<div style="left:0;top:760px;width:1920px;height:320px;background:linear-gradient(transparent,rgba(0,0,0,.88) 45%)"></div><div style="left:110px;top:78px;width:1000px;font-size:96px;text-shadow:0 6px 20px #000">WATCH NEXT</div><div style="left:110px;top:200px;width:1000px;height:563px;border:10px solid #fff;border-radius:22px;overflow:hidden;box-shadow:0 20px 60px #000"><img src="{im(P['next'])}" style="left:0;top:0;width:980px;height:543px;object-fit:cover"></div>
    <div style="left:1250px;top:78px;width:560px;font-size:96px;text-shadow:0 6px 20px #000">SUBSCRIBE</div><img src="{im(K+P.get('logo','logo.png'))}" style="left:1315px;top:267px;width:430px;height:430px;border-radius:50%;border:10px solid #fff;box-shadow:0 20px 60px #000">"""
    json.dump([['card',base]]+[[f's{i}',css+f'<div style="left:0;top:842px;width:1920px"><span style="display:inline-block;background:rgb({col});border-radius:18px;padding:8px 46px 14px;font-size:124px;box-shadow:0 14px 40px #000">{s}</span></div>'] for i,(_,s) in enumerate(sg)],open(O+'/html.json','w'))
    js="const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});for(const[k,h]of JSON.parse(fs.readFileSync(process.argv[2]+'/html.json'))){await p.setContent(h);await p.evaluate(()=>document.fonts.ready.then(()=>1));await p.waitForTimeout(250);await p.screenshot({path:process.argv[2]+'/'+k+'.png',omitBackground:true})}await b.close()})()"
    open(O+'/shot.cjs','w').write(js);sp.run(['node',O+'/shot.cjs',O],check=True,env={**os.environ,'NODE_PATH':sp.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()})
# picture
if 'pics' in P:   # quick pictures: each about 1.6 s, slow zoom, another transition every time
    n=len(P['pics']);X=['slideleft','circleopen','smoothup','wiperight','zoomin','slidedown','hblur','diagtl','smoothleft','radial','slideup','vertopen','wipeleft','horzclose'];TR=8;step=(eN+TR*(n-1))/n;bd=[0]+[round((i+1)*(eN/n)) for i in range(n)];fc=''.join(f"[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{i}];" for i,(a,b,*_) in enumerate(seg));inp=[]
    for i,f in enumerate(P['pics']):
        ln=bd[i+1]-bd[i]+(TR if i<n-1 else 0);y=P.get('ys',{}).get(str(i),.4);zz=f"1+.07*on/{ln}" if i%2 else f"1.07-.07*on/{ln}";inp+=['-i',f];fc+=f"[{i+1}:v]scale=2880:1620:force_original_aspect_ratio=increase:flags=lanczos,crop=2880:1620:(iw-ow)/2:(ih-oh)*{y},eq=contrast=1.05:saturation=1.1,zoompan=z='{zz}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={ln}:s=1920x1080:fps={FPS},format=yuv420p,setsar=1,settb=1/{FPS}[p{i}];"
    last='p0'
    for i in range(1,n): fc+=f"[{last}][p{i}]xfade=transition={X[i%len(X)]}:duration={TR/FPS:.4f}:offset={bd[i]/FPS:.4f}[x{i}];";last=f'x{i}'
    fc+=f"[{last}]fps={FPS},tpad=stop_mode=clone:stop=24,trim=end_frame={eN},setpts=PTS-STARTPTS,fade=t=out:st={(eN-20)/FPS:.3f}:d={20/FPS:.3f},settb=1/{FPS}[tail];"+''.join(f"[v{i}]settb=1/{FPS},setsar=1,format=yuv420p[w{i}];" for i in range(len(seg)))+''.join(f'[w{i}]' for i in range(len(seg)))+f"[tail]concat=n={len(seg)+1}:v=1:a=0,format=yuv420p[v]"
else:
    inp=['-i',O+'/card.png']+sum((['-i',f'{O}/s{i}.png'] for i in range(len(sg))),[])
    fc=''.join(f"[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{i}];" for i,(a,b,*_) in enumerate(seg));z=(eN/(cut(len(L))-e0));fc+=f"[0:v]trim=start_frame={e0}:end_frame={cut(len(L))},setpts=(PTS-STARTPTS)*{z:.5f},fps={FPS},scale=480:-2,gblur=9,scale=1920:1080,eq=brightness=-.12:saturation=.8,trim=end_frame={eN},tpad=stop_mode=clone:stop=48,trim=end_frame={eN},setpts=PTS-STARTPTS[bg];[bg][1:v]overlay=0:0[e0];"
    for i,(t,_) in enumerate(sg): t1=sg[i+1][0] if i+1<len(sg) else 99;fc+=f"[e{i}][{i+2}:v]overlay=0:0:enable='between(t,{t:.2f},{t1-.02:.2f})'[e{i+1}];"
    fc+=''.join(f'[v{i}]' for i in range(len(seg)))+f"[e{len(sg)}]concat=n={len(seg)+1}:v=1:a=0,format=yuv420p[v]"
J=sp.run(['ffmpeg','-hide_banner','-i',O+'/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads('{'+J.rsplit('{',1)[1])
run('ffmpeg','-v','error','-y','-i',O+'/mix.wav','-af',f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']},aresample=192000,alimiter=limit=0.80:attack=2:release=40:level=0,aresample=48000",O+'/loud.wav')
run('ffmpeg','-v','error','-y','-i',src,*inp,'-filter_complex',fc,'-map','[v]','-r',str(FPS),'-c:v','libx264','-preset','veryfast','-crf','19','-maxrate',P.get('maxr','4600k'),'-bufsize','9M','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-progress',O+'/progress',O+'/pic.mp4')
if os.path.exists(O+'/film.mp4'): os.remove(O+'/film.mp4')   # never write through a hard link into an older pack
run('ffmpeg','-v','error','-y','-i',O+'/pic.mp4','-i',O+'/loud.wav','-i',O+'/film.srt','-i',O+'/meta.txt','-map','0:v','-map','1:a','-map','2:s','-map_metadata','3','-map_chapters','3','-c:v','copy','-c:a','aac','-b:a','192k','-c:s','mov_text','-metadata:s:s:0','language=eng','-metadata:s:a:0','language=eng','-movflags','+faststart',O+'/film.mp4');os.remove(O+'/pic.mp4');print('RECUT_DONE',os.path.getsize(O+'/film.mp4')>>20,'MB')
