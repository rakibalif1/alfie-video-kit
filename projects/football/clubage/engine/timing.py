"""voice + script -> voice.wav (with air), page/time.js (window.TL: lines, words, captions, mouth envelope), full.srt.  python3 timing.py [mock] [show]   run in the video folder"""
import json,re,sys,difflib,math
import numpy as np
MOCK='mock' in sys.argv;SP=float(__import__('os').environ.get('TEMPO',1.08))
S=[]
for r in open(__import__('os').environ.get('SCRIPT','/home/user/alfie-video-kit/projects/football/clubage/script.txt')):
    r=r.strip()
    if not r or r[0]=='#': continue
    sc,who,emo,tx=r.split('|',3);tx=tx.split('||')[0].strip();pz=re.search(r'\[P([\d.]+)\]',tx);tx=re.sub(r'\[P[\d.]+\]','',tx);S.append(dict(pz=float(pz[1]) if pz else 0,scene=sc,who=who,emo=emo,joke=bool(re.search(r'\[J(OKE)?\]',tx)),text=re.sub(r'\[[A-Z][^\]]*\]','',tx).strip()))
N=len(S);AIR=[]
for i,l in enumerate(S):
    a=.16;nx=S[i+1] if i+1<N else None
    if nx and nx['scene']!=l['scene']: a=1.0
    elif nx and nx['who']!=l['who']: a=.28
    if l['joke']: a=max(a,1.75 if nx and nx['scene']!=l['scene'] else 1.5)
    if l['emo'] in('quiet','serious'): a+=.22
    if l['pz']: a=l['pz']+.12  # [P3] in the script = three seconds to guess
    AIR.append(a)
AIR[-1]=4.2
for i,a in json.loads(__import__('os').environ.get('AIRX','{}')).items(): AIR[int(i)]=a  # own pauses: AIRX='{"2":2.6}'
if MOCK:
    t=.25;st=[];en=[]
    for i,l in enumerate(S): d=len(l['text'])/15.2+.15;st.append(t);en.append(t+d);t+=d+AIR[i]
    D=t;asr=None;env=[round(.5+.5*math.sin(k*1.9)*math.sin(k*.7),2) for k in range(int(D*24)+2)]
else:
    import soundfile as sf
    x,sr=sf.read('vo.wav');A=json.load(open('audio/lines.json'));k=1/SP;W0=json.load(open('words.json'));t=.25;out=[np.zeros(int(t*sr))];st=[];en=[];asr=[]
    assert len(A)==N,(len(A),N)
    for i,l in enumerate(A):
        a=l['start']*k;b=a+l['dur']*k;nx=A[i+1]['start']*k if i+1<N else len(x)/sr;gap=max(0,min(nx-b,.30));out.append(x[int(a*sr):int((b+gap)*sr)]);st.append(t);en.append(t+b-a)
        asr.append([(w[0]-a+t,w[1]-a+t,w[2]) for w in W0 if a-.15<=(w[0]+w[1])/2<b+.2]);t+=len(out[-1])/sr;z=np.zeros(int(AIR[i]*sr));out.append(z);t+=len(z)/sr
    v=np.concatenate(out);sf.write('voice.wav',v,sr);D=len(v)/sr;h=sr/24;env=[float(np.sqrt(np.mean(v[int(q*h):int((q+1)*h)+1]**2))) if int(q*h)<len(v) else 0. for q in range(int(D*24)+2)];p=np.percentile([e for e in env if e>.003],92);env=[round(min(1,e/p),2) for e in env]
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
def wordtimes(i):
    T=S[i]['text'].split();a,b=st[i],en[i];cw=np.cumsum([0]+[len(w)+1.5+(3 if w[-1] in '.?!' else 1 if w[-1]==',' else 0) for w in T]);g=[a+(b-a)*c/cw[-1] for c in cw[:-1]]
    if not asr or not asr[i]: return list(zip(g,T))
    R=asr[i];m=difflib.SequenceMatcher(None,[nz(w) for w in T],[nz(r[2]) for r in R],autojunk=False);an={}
    for p,q,n in m.get_matching_blocks():
        for j in range(n): an[p+j]=R[q+j][0]
    an.setdefault(0,a);ks=sorted(an);ks=[k for j,k in enumerate(ks) if j==0 or an[k]>an[ks[j-1]]];r=[]
    for j in range(len(T)):
        lo=max(k for k in ks if k<=j);hi=[k for k in ks if k>j];h=hi[0] if hi else None;t1=an[h] if h is not None else b;c1=cw[h] if h is not None else cw[-1]
        r.append((an[lo]+(t1-an[lo])*(cw[j]-cw[lo])/(c1-cw[lo]),T[j]))
    return r
ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TEN='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def val(w):
    w=w.lower().strip('.,?!')
    if w in ONE: return ONE.index(w)
    if w in TEN: return TEN.index(w)*10
    m=w.split('-')
    if len(m)==2 and m[0] in TEN and m[1] in ONE: return TEN.index(m[0])*10+ONE.index(m[1])
DEC=dict(twenties=20,thirties=30,forties=40,fifties=50,sixties=60,seventies=70,eighties=80,nineties=90)
def digits(ws):
    o=[];i=0;c=lambda j:ws[j][1].lower().strip('.,?!') if 0<=j<len(ws) else '';e=lambda j:re.search(r'[.,?!]*$',ws[j][1]).group()
    while i<len(ws):
        a,w=ws[i];v=val(w);v2=val(c(i+1)) if i+1<len(ws) else None
        # four hundred and sixty-nine -> 469, a hundred and twenty-five -> 125, two hundred -> 200, two thousand and five -> 2005, nineteen twenties -> 1920s
        h=1 if c(i)=='a' else v
        if h and h<10 and not e(i) and c(i+1) in('hundred','thousand') and c(i+2)!='thousand' and (c(i+1)=='hundred' or h==2):
            u=100 if c(i+1)=='hundred' else 1000;q=val(c(i+3)) if c(i+2)=='and' and not e(i+1) and i+3<len(ws) else None
            if q is not None: o.append((a,f"{h*u+q}{e(i+3)}"));i+=4;continue
            if h>1: o.append((a,f"{h*u}{e(i+1)}"));i+=2;continue
        if v is not None and not e(i) and c(i+1)=='point' and val(c(i+2)) is not None: # seven point six nine -> 7.69
            j=i+2;f=''
            while j<len(ws) and val(c(j)) is not None and val(c(j))<10:
                f+=str(val(c(j)));j+=1
                if e(j-1): break
            o.append((a,f"{v}.{f}{e(j-1)}"));i=j;continue
        if v in(18,19) and c(i+1) in DEC: o.append((a,f"{v}{DEC[c(i+1)]}s{e(i+1)}"));i+=2;continue
        if v in(18,19) and not e(i) and c(i+1)=='oh': o.append((a,f"{v}0{val(c(i+2))}{e(i+2)}"));i+=3;continue
        if v in(18,19) and not e(i) and c(i+1)=='hundred': o.append((a,f"{v}00{e(i+1)}"));i+=2;continue
        if v in(18,19) and not e(i) and v2 is not None and v2>=10: o.append((a,f"{v}{v2}{e(i+1)}"));i+=2;continue
        nu=lambda q:0 if q=='nil' else val(q) if q else None
        if v==20 and not e(i) and v2 is not None and v2>=10: o.append((a,f"20{v2}{e(i+1)}"));i+=2;continue
        if nu(c(i)) is not None and nu(c(i))<20 and not e(i) and nu(c(i+1)) is not None and nu(c(i+1))<10 and e(i+1): o.append((a,f"{nu(c(i))}-{nu(c(i+1))}{e(i+1)}"));i+=2;continue # scores: six two -> 6-2
        if v is not None and v<10 and e(i) and i and ws[i-1][1][0].isupper() and not e(i-1) and i>1: o.append((a,f"{v}{e(i)}"));i+=1;continue # Ipswich one -> Ipswich 1
        if v is not None and c(i+1)=='thousand': o.append((a,f"{v},000{e(i+1)}"));i+=2;continue
        if c(i)=='one' and c(i+1)=='hundred': o.append((a,'100'+e(i+1)));i+=2;continue
        if v is not None and (v>=10 or c(i-1)=='number'): o.append((a,f"{v}{e(i)}"));i+=1;continue
        o.append((a,w));i+=1
    return o
lines=[];caps=[]
for i in range(N):
    ws=wordtimes(i);lines.append(dict(scene=S[i]['scene'],who=S[i]['who'],joke=S[i]['joke'],start=round(st[i],3),end=round(en[i],3),words=[[round(float(a),3),w] for a,w in ws]));cur=[];ch=[]
    for a,w in digits(ws):
        cur.append((a,w))
        if w[-1] in '.?!' and not re.match(r'^(F\.A\.|F\.C\.)',w): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    m=[];J=lambda c:' '.join(x[1] for x in c)
    for c in ch:   # one sentence: cut into even parts, best at a comma
        k=math.ceil(len(J(c))/42)
        while k>1 and c:
            goal=len(J(c))/k;best=min(range(1,len(c)),key=lambda q:abs(len(J(c[:q]))-goal)-(7 if c[q-1][1][-1]==',' else 0)-(3 if c[q][1].lower() in('and','to','of','in','with','for','that','by','from','at','who','is','was') else 0)+(8 if c[q-1][1].lower() in('a','the','of','to','and','in','his','their','that') else 0)+(99 if len(J(c[:q]))>46 else 0));m.append([c[:best],1]);c=c[best:];k-=1
        m.append([c,0])
    q=[]
    for c,_ in m:
        if q and len(J(q[-1]))+len(J(c))<34 and (len(J(c))<14 or len(J(q[-1]))<14): q[-1]=q[-1]+c
        else: q.append(c)
    m=q
    for j,c in enumerate(m):
        a=c[0][0];b=m[j+1][0][0] if j+1<len(m) else en[i]+.3
        if caps and caps[-1][1]>a: caps[-1][1]=round(float(a),2)
        caps.append([round(float(a),2),round(float(b),2),' '.join(x[1] for x in c),S[i]['who']])
T=dict(dur=round(D,3),lines=lines,caps=caps,env=env);open('page/time.js','w').write('window.TL='+json.dumps(T,ensure_ascii=False));json.dump(T,open('tl.json','w'))
f=lambda t:('%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)).replace('.',',')
assert not any('[' in x for _,_,x,_ in caps),'marks in captions'
open('full.srt','w').write(''.join(f"{i+1}\n{f(a)} --> {f(b)}\n{x}\n\n" for i,(a,b,x,_) in enumerate(caps)))
print('film',round(D,1),'s =',round(D/60,2),'min, captions',len(caps),'longest',max(len(c[2]) for c in caps))
if 'show' in sys.argv: print(' | '.join(c[2] for c in caps))
