"""voice + script -> voice.wav, page/time.js (line, word and caption times), full.srt. 'mock' = guessed times"""
import json,re,sys,difflib,numpy as np
MOCK='mock' in sys.argv;SP=float(next((a[3:] for a in sys.argv if a.startswith('SP=')),1.0));E=json.load(open('episode.json'))['lines'];off=1 if E[0]['text'].startswith('=') else 0;E=E[off:];N=len(E)
AIR={9:.7,0:.35,1:.5,2:.3,3:.6,4:1.0,5:.5,6:.35,7:1.1,8:.35,10:.6,11:1.0,12:.3,13:.5,14:.5,15:1.0,16:.4,17:.8,18:1.0,19:.5,20:.5,21:1.1,22:.4,23:1.7,24:.3,25:2.6,26:.5,27:.6,28:1.6,29:.5,30:.4,31:.6,32:.5,33:.9,34:1.1,35:.3,36:2.7,37:.5,38:.4,39:.7,40:.6,41:.9,42:.5,43:1.0,44:.3,45:2.7,46:.6,47:.5,48:.6,49:1.7,50:.3,51:2.7,52:.5,53:.4,54:.9,55:.5,56:1.6,57:2.7,58:.4,59:.6,60:1.2,61:.5,62:.4,63:.3,64:2.7,65:.4,66:.4,67:.4,68:.5,69:1.4,70:.4,71:1.0,72:.6,73:.4,74:1.7,75:.3,76:2.7,77:.6,78:.4,79:.7,80:1.0,81:.7,82:.6,83:1.2,84:.6,85:.9,86:.9,87:1.1,88:1.2,89:.5,90:2.4}
if MOCK:
    t=.25;st=[];en=[]
    for i,l in enumerate(E): d=len(l['text'])/14+.25;st.append(t);en.append(t+d);t+=d+.3+AIR.get(i,.15)
    D=t;asr=None
else:
    import soundfile as sf
    x,sr=sf.read('vo.wav');A=json.load(open('audio/lines.json'))[off:];k=1/SP;W0=json.load(open('words.json'));out=[np.zeros(int(.25*sr))];t=.25;st=[];en=[];asr=[]
    for i,l in enumerate(A):
        a=l['start']*k;b=a+l['dur']*k;nx=A[i+1]['start']*k if i+1<N else len(x)/sr;gap=min(nx-b,.4);out.append(x[int(a*sr):int((b+gap)*sr)]);st.append(t);en.append(t+b-a)
        asr.append([(w[0]-a+t,w[1]-a+t,w[2]) for w in W0 if a-.15<=(w[0]+w[1])/2<b+.2]);t+=len(out[-1])/sr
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
PH={'ninety percent':'90%','twelve thousand':'12,000','ten thousand':'10,000','eight thousand':'8,000','six thousand':'6,000','three thousand':'3,000','two thousand':'2,000','four hundred thousand':'400,000','four hundred and ten':'410','four thousand':'4,000','three hundred and sixty':'360','three hundred':'300','two hundred':'200','seven hundred and ninety-three':'793','the year forty-three':'the year 43','ten sixty-six':'1066','twelve ninety':'1290','sixteen eighty-five':'1685','fifty thousand':'50,000','seventeen forty-three':'1743','eighteen ninety-eight':'1898','nineteen seventy-six':'1976','three million':'3 million','eighteen ten':'1810','nineteen forty-eight':'1948','nineteen forty':'1940','nineteen seventy-two':'1972','ninety days':'90 days','twenty-seven thousand':'27,000','a thousand':'1,000'}
KS=sorted(PH,key=lambda k:-len(k.split()))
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
T=dict(dur=round(D,3),lines=lines,caps=caps);json.dump(T,open('tl.json','w'));open('page/time.js','w').write('window.TL='+json.dumps(T,ensure_ascii=False))
f=lambda t:('%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)).replace('.',',')
open('full.srt','w').write(''.join(f"{i+1}\n{f(a)} --> {f(b)}\n{x}\n\n" for i,(a,b,x) in enumerate(caps)))
print('film',round(D,1),'s lines',N,'captions',len(caps),'longest',max(len(c[2]) for c in caps))
if 'show' in sys.argv: print(' | '.join(c[2] for c in caps))
