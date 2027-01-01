# sound: voice + our own airport-lounge bossa (vibraphone, nylon strings, bass, shaker, clarinet), a bing-bong for every boarding pass. A laugh after every joke. run in full/ (cbvenv)
import json,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));SR=48000;D=T['dur'];N=int(D*SR);v,sr=sf.read('voice.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR,sr)[:N];v=np.pad(v,(0,N-len(v)));rg=np.random.default_rng(5)
def at(r):
    m=re.match(r'(s\d+)\.(\d+)(?::(\w+)(?:/(\d))?)?([+-][\d.]+)?$',r);l=[q for q in T['lines'] if q['scene']==m[1]][int(m[2])];t=l['start']
    if m[3]:
        ws=[w[0] for w in l['words'] if re.sub('[^a-z0-9]','',w[1].lower()).startswith(m[3].lower())]
        if not ws: print('MISSING',r);return t
        t=ws[min(int(m[4] or 1),len(ws))-1]
    return t+float(m[5] or 0)
end=lambda s,i:[q for q in T['lines'] if q['scene']==s][i]['end'];S0=lambda s:at(s+'.0')
mus=np.zeros((N,2));fx=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR;nz=lambda d:rg.normal(size=int(d*SR));hz=lambda m:440*2**((m-69)/12)
F=lambda y,a,b,kd='band':sosfilt(butter(2,[a/(SR/2),b/(SR/2)] if kd=='band' else (a or b)/(SR/2),kd,output='sos'),y)
def env(n,a,r):e=np.ones(n);a=max(1,min(int(a*SR),n));r=min(int(r*SR),n);e[:a]=np.linspace(0,1,a);e[-r:]*=np.linspace(1,0,r);return e
def put(b,x,t,g,p=0.):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
PC={}
def pia(m,d=1.2,b=.8,det=0):  # plucked string (Karplus-Strong), short like pizzicato
    if m in PC: return PC[m]
    n=int(SR/hz(m));L=int(.75*SR);r=np.random.default_rng(m);buf=r.uniform(-1,1,n);buf=np.convolve(np.r_[buf,buf,buf],np.ones(5)/5,'same')[n:2*n];y=np.empty(L);p=np.zeros(n)
    y[:n]=buf
    for i in range(n,L,n):
        e=min(n,L-i);prev=y[i-n:i];y[i:i+e]=(.5*(prev+np.r_[prev[-1],prev[:-1]])*.985)[:e]
    y=y*np.exp(-tt(.75)*4.2)+.25*np.sin(2*np.pi*hz(m)*tt(.75))*np.exp(-tt(.75)*9);PC[m]=y*env(L,.001,.1);return PC[m]
def bas(m,d=.5):  # bassoon: reedy, short
    t=tt(.34);f=hz(m+12);y=sum(g*np.sin(2*np.pi*f*k*t+.3*k) for k,g in((1,.6),(2,1),(3,.75),(4,.35),(5,.25),(6,.12)));return .45*y*env(len(t),.02,.16)
brush=lambda:np.sin(2*np.pi*1900*tt(.03))*np.exp(-tt(.03)*170)+.5*F(nz(.03),2500,7000)*np.exp(-tt(.03)*200)
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
_=None
def vib(m,d=1.1): t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*4*f*t)*np.exp(-t*7))*np.exp(-t*2.6)*(1+.13*np.sin(2*np.pi*5.2*t))*env(len(t),.004,.2)
def bass(m,d=.5): t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*3.2)*env(len(t),.008,.12)
shk=lambda:F(nz(.05),4200,9500)*env(int(.05*SR),.012,.03)
def fp(m,d=1.1):  # felt piano
    t=tt(d);f=hz(m);return sum(g*np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(2.2+k*1.5)) for k,g in((1,1),(2,.45),(3,.2),(4,.09),(5,.04)))*env(len(t),.006,.25)
def vln(m,d):  # soft violin: bowed attack, late vibrato
    t=tt(d);f=hz(m);ph=2*np.pi*f*t+.9*np.clip(t*2-.3,0,1)*np.sin(2*np.pi*5.4*t);return F(sum(np.sin(k*ph)/k**1.35 for k in range(1,8)),250,3800)*env(len(t),.09,.16)
def cla(m,d):  # clarinet: odd harmonics, soft start
    t=tt(d);f=hz(m);v=1+.05*np.clip(t*3-.6,0,1)*np.sin(2*np.pi*5*t);return v*sum(g*np.sin(2*np.pi*f*q*t) for q,g in((1,1),(2,.05),(3,.42),(5,.2),(7,.08)))*env(len(t),.035,.09)
def glo(m,d=.9): t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9))*np.exp(-t*5)*env(len(t),.002,.1)
clap=lambda:sum(np.pad(F(nz(.05),900,4200)*np.exp(-tt(.05)*70),(round(o*SR),1440-round(o*SR))) for o in(0,.012,.026))
# brass: bright attack that closes, a little vibrato
def brs(m,d,br=1.):
    t=tt(d);f=hz(m);e=np.minimum(t/.03,1)*(.72+.28*np.exp(-t*7));ph=2*np.pi*f*t+.5*np.clip(t*3-.7,0,1)*np.sin(2*np.pi*5.3*t);return sum(np.sin(k*ph)*np.exp(-k*(.62-.22*br*np.exp(-t*4)))*1.55 for k in range(1,9))*e*env(len(t),.012,.06)
def tub(m,d=.42): t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.55*np.sin(4*np.pi*f*t)+.3*np.sin(6*np.pi*f*t)+.12*np.sin(8*np.pi*f*t))*env(len(t),.02,.2)
snr=lambda:F(nz(.07),1400,7000)*np.exp(-tt(.07)*55)
# four small airport-lounge bossas: chords as (bass, four notes), tune as (note, eighths) per bar. Vibraphone tune, nylon strings off the beat, bass, shaker
M=lambda b,*n:(b,n)
Dm=M(38,65,69,72,76);G7=M(43,65,69,71,76);Cj=M(48,64,67,71,74);Am=M(45,64,67,72,76);Fj=M(41,64,69,72,76);E7=M(40,62,68,71,74);Bb=M(46,62,65,69,74);A7=M(45,61,67,70,76)
CH=dict(a=[Dm,G7,Cj,Am,Dm,G7,Cj,Cj],b=[Fj,G7,Am,Am,Dm,G7,Cj,A7],c=[Am,Dm,E7,Am,Fj,Dm,E7,E7],d=[Dm,Bb,Dm,A7,Bb,G7,Dm,A7])
ME=dict(a=[[(77,3),(76,1),(74,2),(72,2)],[(71,3),(74,1),(77,4)],[(76,3),(74,1),(71,2),(67,2)],[(69,2),(72,2),(76,4)],[(81,3),(79,1),(77,2),(76,2)],[(74,1),(77,2),(81,1),(79,4)],[(76,2),(79,2),(83,2),(79,2)],[(76,4),(_,4)]],
 b=[[(81,2),(84,2),(81,1),(79,1),(77,2)],[(79,3),(77,1),(74,4)],[(76,2),(72,1),(69,1),(76,4)],[(74,1),(72,1),(71,1),(72,1),(69,4)],[(77,2),(81,2),(86,3),(84,1)],[(83,2),(79,2),(77,4)],[(76,3),(79,1),(84,4)],[(82,2),(79,2),(76,4)]],
 c=[[(76,1),(_,1),(76,1),(74,1),(72,4)],[(77,1),(_,1),(77,1),(76,1),(74,4)],[(80,2),(76,2),(74,2),(71,2)],[(72,3),(71,1),(69,4)],[(81,1),(_,1),(81,1),(79,1),(77,4)],[(74,2),(77,2),(81,4)],[(80,2),(83,2),(86,3),(83,1)],[(80,4),(_,4)]],
 d=[[(69,1),(74,1),(77,2),(76,1),(74,3)],[(77,3),(74,1),(82,4)],[(81,2),(77,2),(74,4)],[(73,1),(76,1),(79,2),(82,4)],[(81,1),(79,1),(77,1),(74,1),(82,4)],[(83,2),(79,2),(77,2),(74,2)],[(77,2),(81,2),(86,4)],[(85,2),(82,2),(79,2),(_,2)]])
NS=len({l['scene'] for l in T['lines']});PL=[(f's{i}','cadbacbdacbacdb'[i%15],[126,132,120,128][i%4],[0,-2,2,0,3,-1][i%6]) for i in range(NS)]
QUIET=[(at('s1.2')-.2,end('s1',2)+.1),(at('s11.2')-.2,end('s11',2)+.2),(at('s13.0')-.3,end('s13',1)+.2),(at('s14.0')-.3,end('s14',0)+.2)]
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-2.6;B=60/bpm;n=0
    while a+n*4*B<b:
        bar=n%8;c=CH[k][bar];t=a+n*4*B;ok=lambda x:x<b and not any(q<=x<w for q,w in QUIET)
        for h,x in((c[0],0),(c[0]+7,1.5),(c[0]+7,2),(c[0],3.5)):
            if ok(t+x*B):put(mus,bass(h+tr+12,.6),t+x*B,.2)
        for x in((0,1.5,3) if n%2==0 else (.5,2,3.5)):
            if ok(t+x*B):[put(mus,pia(q+tr),t+x*B+.012*j,.13,-.35+.2*j) for j,q in enumerate(c[1])]
        for x in range(8):
            if ok(t+x*B/2):put(mus,shk(),t+x*B/2,.07 if x%2 else .11,.4)
        w=0
        for m,l in ME[k][bar]:
            x=t+w*B/2;w+=l
            if m and ok(x):
                put(mus,vib(m+tr,min(1.6,l*B/2+.5)),x,.3,.15)
                if n//8%2:put(mus,cla(m+tr-12,l*B/2*.9),x,.08,-.2)
        n+=1
[put(mus,vib(q,2.3),D-2.5+.05*j,.2) for j,q in enumerate((60,64,67,71,76))];put(mus,bass(48,2),D-2.5,.3)
def din(f,d,dec): t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*dec)+.25*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*dec*2))*np.exp(-t*dec)
def wh(d,a,b): y=nz(d);k=np.linspace(0,1,len(y));return (F(y,a,a*3)*(1-k)+F(y,b,b*2.4)*k)*np.sin(np.pi*k)**2
WH=[wh(.26,400,1800),wh(.22,900,2600),wh(.3,300,1200)]
lastcut=-1
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25);x=_x[0] if _x else 0
    if q=='pop':put(fx,F(nz(.09),500,5000)*np.exp(-tt(.09)*75),t,.42,p);put(fx,np.sin(2*np.pi*170*tt(.12))*np.exp(-tt(.12)*40),t,.25,p)
    elif q=='party':put(fx,din(659,1.1,3.2),t-.05,.12,.2);put(fx,din(523,1.4,2.6),t+.36,.12,-.2)
    elif q=='cut':
        if t-lastcut>.6:put(fx,WH[int(x)%3],t-.08,.09,p);lastcut=t
    elif q=='hit':put(fx,np.sin(2*np.pi*(62*tt(.5)+18*np.exp(-tt(.5)*20)))*np.exp(-tt(.5)*8),t,.4);put(fx,F(nz(.12),300,2400)*np.exp(-tt(.12)*40),t,.2)
    elif q=='count':
        for j in range(8):put(fx,din(rg.uniform(2600,4200),.1,36),t+j*.065,.05,rg.uniform(-.3,.3))
        put(fx,din(2350,.7,6.5),t+.55,.1)
    elif q=='sign':put(fx,F(nz(.08),600,4800)*np.exp(-tt(.08)*70),t+.03,.16,p);put(fx,np.sin(2*np.pi*240*tt(.08))*np.exp(-tt(.08)*50),t+.03,.09,p)
    elif q=='paper':
        for j in range(3):put(fx,F(nz(.09),1500,6500)*env(int(.09*SR),.01,.05),t+j*.09,.1,-.35)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/real_laugh_{k%8+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n<=len(T['lines']) else D
    m=min(len(y),int((nx-q['end']-.1)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-21.8/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-5/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
