"""voice + script -> voice.wav, page/time.js (line, word and caption times), full.srt. 'mock' = guessed times"""
import json,re,sys,difflib,numpy as np
MOCK='mock' in sys.argv;SP=float(next((a[3:] for a in sys.argv if a.startswith('SP=')),1.0));E=json.load(open('episode.json'))['lines'];off=1 if E[0]['text'].startswith('=') else 0;E=E[off:];N=len(E)
HOLD={5:('and shared',.45),7:('And the',.5),10:('The rent',.5),14:('By one',.5),17:('Somebody',.45),23:('These ones',.45),27:('that is',.45),33:('that is',.45),39:('He always',.45),43:('And now',.45),44:('And another',.5),49:('London is bad',.5),51:('without stealing',.4)}
LAUGH=[2.0,1.9,2.3,2.0,2.2,1.9,2.0,2.2];JK=[i for i,l in enumerate(E) if l['joke']];assert set(JK)==set(HOLD),(JK,set(HOLD))
XA={0:.15,3:.3,13:.3,15:.35,32:.35,45:.4,46:.45,47:.4,48:.2,53:.35,54:.7,56:.4,58:.5,62:.6,63:6.5}
AIR={i:XA.get(i,.35 if i+1<N and E[i+1]['scene']!=l['scene'] else .1) for i,l in enumerate(E)}
for n,i in enumerate(JK): AIR[i]=.12+LAUGH[n%8]+.1+(.15 if i+1<N and E[i+1]['scene']!=E[i]['scene'] else 0)   # tiny breath, the whole laugh, small gap
if MOCK:
    t=.1;st=[];en=[]
    for i,l in enumerate(E): d=len(l['say'])/17.5+.15;st.append(t);en.append(t+d);t+=d+.12+AIR.get(i,.15)
    D=t;asr=None
else:
    import soundfile as sf
    x,sr=sf.read('vo.wav');A=json.load(open('audio/lines.json'))[off:];k=1/SP;W0=json.load(open('words.json'));out=[np.zeros(int(.25*sr))];t=.1;st=[];en=[];asr=[]
    for i,l in enumerate(A):
        a=l['start']*k;b=a+l['dur']*k;nx=A[i+1]['start']*k if i+1<N else len(x)/sr;gap=min(nx-b,.18);y=x[int(a*sr):int((b+gap)*sr)];wl=[(w[0]-a,w[1]-a,w[2]) for w in W0 if a-.15<=(w[0]+w[1])/2<b+.2];hs=0
        if HOLD.get(i):   # pause before the punchline: cut at the quietest point just before its first word
            ph,hs=HOLD[i];tw=E[i]['text'].split();fw=ph.split();j=next(j for j in range(len(tw)) if tw[j:j+len(fw)]==fw or [q.strip('.,?!') for q in tw[j:j+len(fw)]]==fw);nw=lambda w:re.sub(r'[^a-z0-9]','',w.lower());c=[q for q,w in enumerate(wl) if nw(w[2])==nw(fw[0]) and (len(fw)<2 or q+1<len(wl) and nw(wl[q+1][2])==nw(fw[1]))];assert c,(i,ph,[w[2] for w in wl]);q=c[-1];w0=wl[q][0];lo=max(0,wl[q-1][1]-.12);hh=int(.02*sr);cand=np.arange(int(lo*sr),int((w0+.06)*sr),hh//2);cut=min(cand,key=lambda p:(y[p:p+hh]**2).sum())+hh//2
            y=np.concatenate([y[:cut],np.zeros(int(hs*sr)),y[cut:]]);wl=[(u+hs,v+hs,w) if n>=q else (u,v,w) for n,(u,v,w) in enumerate(wl)];wl[q]=(max(wl[q][0],cut/sr+hs),)+wl[q][1:];print('hold',i,repr(ph),'at',round(cut/sr,2),'quiet',round(float(np.sqrt((y[max(0,cut-hh//2):cut]**2).mean())),4))
        out.append(y);st.append(t);en.append(t+b-a+hs)
        asr.append([(u+t,v+t,w) for u,v,w in wl]);t+=len(y)/sr
        z=np.zeros(int(AIR.get(i,.12)*sr));out.append(z);t+=len(z)/sr
    v=np.concatenate(out);sf.write('voice.wav',v,sr);D=len(v)/sr
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
def wordtimes(i):
    T=E[i]['text'].split();a,b=st[i],en[i];cw=np.cumsum([0]+[len(w)+1.5+(3 if w[-1] in '.?!' else 1 if w[-1]==',' else 0) for w in T]);g=[a+(b-a)*c/cw[-1] for c in cw[:-1]]
    if not asr or not asr[i]: return list(zip(g,T))
    R=asr[i];m=difflib.SequenceMatcher(None,[nz(w) for w in T],[nz(r[2]) for r in R],autojunk=False);an={}
    for p,q,n in m.get_matching_blocks():
        for j in range(n): an[p+j]=R[q+j][0]
    an.setdefault(0,a);ks=sorted(an);ks=[k for j,k in enumerate(ks) if j==0 or an[k]>an[ks[j-1]]];r=[]
    for j in range(len(T)):
        lo=max(k for k in ks if k<=j);hi=[k for k in ks if k>j];h=hi[0] if hi else None;t1=an[h] if h is not None else b;c1=cw[h] if h is not None else cw[-1]
        r.append((an[lo]+(t1-an[lo])*(cw[j]-cw[lo])/(c1-cw[lo]),T[j]))
    return r
PH={}
KS=[]
def digits(ws):
    o=[];i=0;L=[re.sub(r'[.,?!]+$','',w.lower()) for a,w in ws]
    while i<len(ws):
        for k in KS:
            q=k.split()
            if L[i:i+len(q)]==q:
                p=re.search(r'[.,?!]*$',ws[i+len(q)-1][1]).group();s=PH[k];s=s[0].upper()+s[1:] if ws[i][1][0].isupper() else s;o.append((ws[i][0],s+p));i+=len(q);break
        else: o.append(ws[i]);i+=1
    return o
lines=[];caps=[]
for i in range(N):
    ws=wordtimes(i);lines.append(dict(start=round(st[i],3),end=round(en[i],3),words=[[round(float(a),3),w] for a,w in ws]));d=digits(ws);cur=[];ch=[]
    for j,(a,w) in enumerate(d):
        cur.append((a,w));n=len(' '.join(x[1] for x in cur));rest=len(' '.join(x[1] for x in d[j+1:]))
        if w[-1] in '.?!' or (n>=34 and rest>9) or (w[-1]==',' and n>18 and rest>9): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    m=[];tx=lambda c:' '.join(x[1] for x in c)
    for c in ch:
        if m and ((len(tx(c))<12 and tx(m[-1])[-1] not in '.?!') or len(tx(m[-1]))<12) and len(tx(m[-1]))+len(tx(c))<46: m[-1]+=c
        else: m.append(c)
    for j,c in enumerate(m):
        a=c[0][0];b=m[j+1][0][0] if j+1<len(m) else en[i]+.35
        if caps and caps[-1][1]>a: caps[-1][1]=round(float(a),2)
        caps.append([round(float(a),2),round(float(b),2),tx(c)])
T=dict(dur=round(D,3),lines=lines,caps=caps,laughs=[[round(en[i]+.12,3),n%8+1] for n,i in enumerate(JK)]);json.dump(T,open('tl.json','w'));open('page/time.js','w').write('window.TL='+json.dumps(T,ensure_ascii=False))
f=lambda t:('%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)).replace('.',',')
open('full.srt','w').write(''.join(f"{i+1}\n{f(a)} --> {f(b)}\n{x}\n\n" for i,(a,b,x) in enumerate(caps)))
print('film',round(D,1),'s lines',N,'captions',len(caps),'longest',max(len(c[2]) for c in caps))
if 'show' in sys.argv: print(' | '.join(c[2] for c in caps))
