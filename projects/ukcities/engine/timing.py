"""voice + script -> voice.wav (1.08x, with air), page/time.js (line, word and caption times), full.srt. 'mock' = guess times before the voice is ready"""
import json,re,sys,os,difflib,subprocess,math
import numpy as np
MOCK='mock' in sys.argv;SP=1.08;E=json.load(open('episode.json'))['lines'];N=len(E)
OA={3:.35,4:.55,5:.45,8:.45,9:.55,10:.7}
AIR={14:.5,16:.45,17:1.15,18:.4,19:.45,20:.55,21:.75,23:.7,24:.7,25:.6,27:.35,28:.5,29:.8,31:.6,32:.45,33:.5,34:.7,35:.7,37:.8,38:.6,39:.35,40:1.25,41:.7,42:.4,43:.6,44:1.3,45:.6,46:.7,47:.7,48:.75,49:.55,50:.7,51:.8,52:.35,53:.6,54:.9,55:.6,56:.6,57:.7,58:.6,59:.8,60:.5,61:.6,62:.6,63:.9,64:.7,65:1.0,66:.5,67:.7,68:.6,69:2.2};AIR.update(OA)
if MOCK:
    t=.25;L=[]
    for i,l in enumerate(E): d=len(l['text'])/15.5+.2;L.append((t,t+d));t+=d+.35+AIR.get(i,.15)
    st=[a for a,b in L];en=[b for a,b in L];D=t;asr=None
else:
    import soundfile as sf
    x,sr=sf.read('vo.wav');A=json.load(open('audio/lines.json'));k=1/SP;W0=json.load(open('words.json'));out=[np.zeros(int(.25*sr))];t=.25;st=[];en=[];asr=[]
    for i,l in enumerate(A):
        a=l['start']*k;b=a+l['dur']*k;nx=A[i+1]['start']*k if i+1<N else len(x)/sr;gap=min(nx-b,.42);out.append(x[int(a*sr):int((b+gap)*sr)]);st.append(t);en.append(t+b-a)
        asr.append([(w[0]-a+t,w[1]-a+t,w[2]) for w in W0 if a-.15<=(w[0]+w[1])/2<b+.2]);t+=len(out[-1])/sr
        z=np.zeros(int(AIR.get(i,.12)*sr));out.append(z);t+=len(z)/sr
    v=np.concatenate(out);sf.write('voice.wav',v,sr);D=len(v)/sr
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TEN='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def val(w):
    w=w.lower().strip('.,?!')
    if w in ONE: return ONE.index(w)
    if w in TEN: return TEN.index(w)*10
    m=w.split('-')
    if len(m)==2 and m[0] in TEN and m[1] in ONE: return TEN.index(m[0])*10+ONE.index(m[1])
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
def digits(ws):
    """caption words with real numbers: 'seventeen hundred pounds' -> '£1,700'"""
    o=[];i=0
    while i<len(ws):
        w=ws[i][1];c=lambda j:ws[j][1].lower().strip('.,?!') if j<len(ws) else '';v=val(w);endp=lambda j:re.search(r'[.,?!]*$',ws[j][1]).group()
        if c(i)=='twelve' and c(i+1)=='pounds' and c(i+2)=='seventy-one': o.append((ws[i][0],'£12.71'));i+=3;continue
        big=c(i+1) in('hundred','thousand') and v is not None
        if big or (v is not None and v>=10) or (v is not None and i and c(i-1) in('number','is','to') and c(i+1)!='life' and (c(i-1)=='number')) or (v is not None and c(i+1) in('pounds','percent')) or c(i-1)=='is' and c(i)=='nine' or (c(i)=='a' and c(i+1) in('hundred','thousand') and c(i+2)=='pounds') :
            if c(i)=='a': v=1
            j=i;tot=0;cur=v;last=i;j=i+1
            while j<len(ws):
                if endp(j-1) and not (c(j-1)=='thousand' and endp(j-1)==','): break
                q=c(j)
                if q=='hundred': cur*=100
                elif q=='thousand': tot+=cur*1000;cur=0
                elif q=='and' and c(j-1) in('hundred','thousand') and val(c(j+1)) is not None: pass
                elif val(q) is not None and c(j-1) in('hundred','thousand','and'): cur+=val(q)
                else: break
                j+=1
            tot+=cur;p=endp(j-1);s=f'{tot:,}'
            if c(j)=='pounds': s='£'+s;p=endp(j);j+=1
            elif c(j)=='percent': s+='%';p=endp(j);j+=1
            elif tot>=500 and c(j)!='full-time': s='£'+s
            o.append((ws[i][0],s+p));i=j;continue
        o.append(ws[i]);i+=1
    return o
lines=[];caps=[]
for i in range(N):
    ws=wordtimes(i);lines.append(dict(start=round(st[i],3),end=round(en[i],3),words=[[round(float(a),3),w] for a,w in ws]));d=digits(ws);cur=[];ch=[]
    for a,w in d:
        cur.append((a,w));n=len(' '.join(x[1] for x in cur))
        if w[-1] in '.?!' or n>=30 or (w[-1]==',' and n>16): ch.append(cur);cur=[]
    if cur: ch.append(cur)
    m=[]
    for c in ch:
        tx=' '.join(x[1] for x in c)
        if m and (len(tx)<9 or len(' '.join(x[1] for x in m[-1]))<9) and len(' '.join(x[1] for x in m[-1]))+len(tx)<44: m[-1]+=c
        else: m.append(c)
    for j,c in enumerate(m):
        a=c[0][0];b=m[j+1][0][0] if j+1<len(m) else en[i]+.3
        if caps and caps[-1][1]>a: caps[-1][1]=round(float(a),2)
        caps.append([round(float(a),2),round(float(b),2),' '.join(x[1] for x in c)])
w=lambda i,q,n=1:[a for a,x in lines[i]['words'] if nz(x)==nz(q)][n-1];s=lambda i:st[i]
cue=dict(month=s(2)-.45,tax=s(2)+.55,rent=s(3)+.65,ten=w(6,'ten'),dmonth=w(6,'But')-.35,dtax=w(6,'But')-.2,drent=w(6,'rent')+.15,more=w(8,'five'),famous=w(10,'famous'))
if not MOCK: assert cue['dtax']<cue['drent']
ns={};src=open('/home/user/cities/rank.py').read();sys.modules.setdefault('openpyxl',type(sys)('openpyxl'));exec(src[:src.index('rent={}')],ns);cr={}
cf='/home/user/cities/ph/credits.json'
if os.path.exists(cf): cr=json.load(open(cf))
for i in range(len(caps)-1,0,-1):
    m=re.match(r"^(\S+\.) (.+)$",caps[i][2])
    if m and not re.match(r'^(One|Two|Three|Four|Aberdeen|Bristol|\d+)\.',m[1]) and not re.search(r'[.?!]$',caps[i-1][2]) and len(caps[i-1][2]+m[1])<46:
        k=caps[i][0]+(caps[i][1]-caps[i][0])*len(m[1])/len(caps[i][2]);caps[i-1]=(caps[i-1][0],k,caps[i-1][2]+' '+m[1]);caps[i]=(k,caps[i][1],m[2])
T=dict(dur=round(D,3),open=round(en[10]+.75,3),lines=lines,cue={a:round(float(b),3) for a,b in cue.items()},caps=caps,nmw=ns['take'](12.71*37.5*52,False),sw=ns['take'](41700,False),cr=cr)
json.dump(T,open('tl.json','w'));open('page/time.js','w').write('window.TL='+json.dumps(T,ensure_ascii=False))
f=lambda t:('%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)).replace('.',',')
open('full.srt','w').write(''.join(f"{i+1}\n{f(a)} --> {f(b)}\n{x}\n\n" for i,(a,b,x) in enumerate(caps)))
print('film',round(D,1),'s','captions',len(caps),'longest',max(len(c[2]) for c in caps),'nmw',round(T['nmw'],1),'sw',round(T['sw'],1))
if 'show' in sys.argv: print(' | '.join(c[2] for c in caps))
