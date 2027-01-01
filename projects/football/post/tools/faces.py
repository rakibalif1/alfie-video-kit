import json,re,shutil
B='/home/user/post/mo/';R='/home/user/alfie-video-kit/projects/football/post/'
W=dict([x.strip() for x in l.split('|')] for l in open(B+'want.txt') if '|' in l);D=json.load(open(B+'lic.json'))
A={'s01a1':('mp_01a','JUSTIN KLUIVERT',.33,.12,2.3),'s02a1':('mp_02a','MATT CROOKS',.65,.12,1.1),'s03a1':('mp_03b','IGOR THIAGO',.5,.2,1.2),'s04a1':('mp_04a','CALEB YIRENKYI',.5,.17,1),'s05a1':('mp_05a','MOISÉS CAICEDO',.55,.1,1.6),'s05a2':('mp_05b','JOSH KING',.36,.2,1.9),'s06a1':('mp_06a','NIKOLA MILENKOVIĆ',.4,.1,1),'s07a1':('mp_07a','WILFRIED GNONTO',.5,.08,1),'s07a2':('mp_07c','MARCUS RASHFORD',.5,.1,1),'s08a1':('mp_08c','SAŠA LUKIĆ',.4,.04,1.3),'s09a1':('mp_09a','AMADOU ONANA',.5,.1,1),'s11a1':('mp_11a','CHRIS RICHARDS',.6,.2,2.2),'s11a2':('mp_11b','YANKUBA MINTEH',.42,.05,1.2),'s12a1':('mp_12c','TINO LIVRAMENTO',.6,.2,1.3),'s12a2':('mp_12b','ENZO LE FÉE',.4,.08,1),'s13a2':('mp_13a','JÉRÉMY DOKU',.5,.13,1.5),'s13a3':('mp_13c','KOBBIE MAINOO',.5,.1,1),'s14a1':('mp_14a','PIERO HINCAPIÉ',.5,.05,1.7),'s14a2':('mp_14b','SANDRO TONALI',.7,.2,1.2),'s15a1':('mp_15a','ALEXIS MAC ALLISTER',.7,.2,1),'s15a2':('mp_15c','BRUNO FERNANDES',.5,.2,1.4),'s16a2':('mp_16a','JEREMIE FRIMPONG',.55,.17,1.2),'s16a3':('mp_16b','DAVID MOYES',.6,.12,1)}
from PIL import Image,ImageFilter
# face centre x, y and height (share of the picture): cut so that the whole face stands above the letter; missing sky is made from the blurred edge
FC={'01a':(.33,.19,.13),'02a':(.72,.27,.52),'03b':(.46,.33,.5),'04a':(.47,.235,.35),'05a':(.53,.135,.115),'05b':(.36,.26,.16),'06a':(.37,.23,.35),'07a':(.47,.245,.41),'07c':(.48,.19,.28),'08c':(.42,.1,.16),'09a':(.5,.25,.36),'11a':(.55,.13,.2),'11b':(.43,.2,.36),'12b':(.27,.27,.5),'12c':(.56,.29,.35),'13a':(.55,.185,.16),'13c':(.48,.26,.4),'14a':(.48,.105,.13),'14b':(.76,.24,.24),'15a':(.81,.35,.4),'15c':(.52,.21,.2),'16a':(.64,.27,.27),'16b':(.67,.33,.6)}
def face(r):
    I=Image.open(B+f'raw/{r}.jpg').convert('RGB');w,h=I.size;cx,cy,f=FC[r[3:]];fh=f*h;hb=min(fh/.38,w*9/16);wb=hb*16/9
    if fh/hb>.5: hb=fh/.5;wb=hb*16/9
    x0=cx*w-wb/2;y0=cy*h-hb*max(.25,fh/hb/2+.01)
    if wb<=w:x0=min(max(x0,0),w-wb)
    x0,y0,x1,y1=map(round,(x0,y0,x0+wb,y0+hb));O=I.crop((max(0,x0),max(0,y0),min(w,x1),min(h,y1)));N=Image.new('RGB',(x1-x0,y1-y0));px,py=max(0,-x0),max(0,-y0)
    if px or py or x1>w:
        N=I.crop((max(0,x0),max(0,y0),min(w,x1),max(0,y0)+max(8,(y1-y0)//10))).resize(N.size).filter(ImageFilter.GaussianBlur(60))
        M=Image.new('L',O.size,255);e=max(6,(x1-x0)//25)
        import PIL.ImageDraw as Q;d=Q.Draw(M)
        for i in range(e):
            v=int(255*i/e)
            if py:d.line((0,i,O.width,i),fill=v)
        for i in range(e):
            v=int(255*i/e)
            if px:d.line((i,i if py else 0,i,O.height),fill=v)
            if x1>w:d.line((O.width-1-i,i if py else 0,O.width-1-i,O.height),fill=v)
        N.paste(O,(px,py),M)
    else:N=O
    N.resize((1920,1080),Image.LANCZOS).save(f'/home/user/post/raw/{r}.jpg',quality=92)
s=open(R+'pics.txt').read();C=json.load(open(R+'credits_extra.json'))
for k,(r,n,x,y,z) in A.items():
    x=.5
    s,c=re.subn(rf'^{k} \|.*$',f'{k} | {r} | {x},0,1.05 | {x},0,1 | 0,0,1,1',s,flags=re.M);assert c==1,k
    face(r);v=D[W[r]];C[r]=[W[r],v['lic'],v['by'],v['page']]
open(R+'pics.txt','w').write(s);json.dump(C,open(R+'credits_extra.json','w'),indent=0,ensure_ascii=False)
p=R+'engine/film_head.js';t=open(p).read();N='const WHO='+json.dumps({k:a[1] for k,a in A.items()},ensure_ascii=False)+';\n'
t=re.sub(r'^const WHO=.*\n','',t,flags=re.M);t=t.replace('/* club(scene)','%s/* club(scene)'%N,1)
a="L(i,0,W2,t=>{reg(t,a,i,"
if a in t:t=t.replace(a,"const ks='s'+String(i).padStart(2,'0')+'a',R=['s'+i+'.0:Number-.1',...W2.map(w=>q+':'+w+'-.1')];L(i,0,W2,t=>{R.forEach((r,n)=>{if(WHO[ks+(n+1)]&&t<(o.end?at(o.end):1e9))wh(t,n?r:a,WHO[ks+(n+1)],960,o.f&&0||575,92,{end:R[n+1]})});reg(t,a,i,")
open(p,'w').write(t)
