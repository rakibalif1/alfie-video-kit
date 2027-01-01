# sound for the stadium estate agent: voice + a relaxed bossa (marimba, soft bass, shaker, own tunes) + doors, keys, FOR SALE board, notes. A laugh after every joke. run in full/ (cbvenv)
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
def pia(m,d=1.2,b=.8,det=0):  # marimba
    if m in PC: return PC[m]
    t=tt(.9);f=hz(m);y=np.sin(2*np.pi*f*t)*np.exp(-t*(4+m/30))+.32*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*14)+.1*np.sin(2*np.pi*f*9.5*t)*np.exp(-t*40);PC[m]=y*env(len(t),.002,.1);return PC[m]
def gtr(m):  # soft nylon guitar
    k=('g',m)
    if k in PC: return PC[k]
    t=tt(.8);f=hz(m);PC[k]=sum(g*np.sin(2*np.pi*f*h*t)*np.exp(-t*(3+h*1.6)) for h,g in((1,1),(2,.55),(3,.3),(4,.16),(5,.08)))*env(len(t),.003,.15);return PC[k]
def bas(m,d=.5):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*2.2)*env(len(t),.008,.12)
brush=lambda:F(nz(.05),4500,9500)*env(int(.05*SR),.012,.03)
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
_=None
# a calm bossa in five parts
CH=dict(a=[(41,57,60,64),(38,53,57,60),(43,58,62,65),(36,58,62,64)],b=[(46,57,62,65),(45,55,60,64),(43,58,62,65),(48,58,62,64)],c=[(43,58,62,65),(48,58,62,64),(45,55,60,64),(38,54,60,64)],d=[(41,57,60,64),(39,55,58,62),(41,57,60,64),(43,58,61,65)],e=[(38,53,57,60),(43,57,59,65),(48,55,59,64),(45,55,60,61)])
ME=dict(a=[_,72,_,76,_,_,77,76,_,_,72,_,69,_,_,_,_,70,_,74,_,_,77,74,_,_,72,_,_,_,_,_],b=[77,_,_,74,_,_,70,_,72,_,_,_,76,_,72,_,_,74,_,70,_,_,67,_,70,_,69,_,67,_,_,_],c=[_,_,74,77,_,82,_,81,_,_,79,_,76,_,_,_,79,_,_,76,_,72,_,_,74,_,72,_,_,_,_,_],
 d=[72,_,_,_,_,_,69,_,70,_,_,_,_,_,_,_,72,_,_,_,76,_,_,_,73,_,_,_,_,_,_,_],e=[_,77,_,_,76,_,74,_,_,71,_,_,74,_,_,_,_,76,_,_,79,_,76,_,73,_,_,_,69,_,_,_])
KY='aabcabecbadcabecbadabca';TR=[0,0,2,-2,0,3,0,-3,2,0,-2,0,3,0,-2,2,0,-3,0,2,0,3,0]
PL=[(f's{i}',KY[i],132 if KY[i]!='d' else 112,TR[i]) for i in range(23)]
QUIET=[(at('s10.1'),end('s10',1)+.3),(at('s21.0')-.3,at('s21.0')+2.6)]
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-3.0;B=60/bpm/2;n=0;slow=k in 'de'
    while a+n*B<b:
        t=a+n*B;c=[q+tr for q in CH[k][n//8%4]];sw=t
        if not any(x<=t<y for x,y in QUIET):
            if n%8 in(0,3,4,7): put(mus,bas(c[0]-(0 if n%8 in(0,7) else -7),.5),t,.55 if n%8 in(0,4) else .3)
            if n%16 in(0,3,6,10,13): [put(mus,gtr(q),t+.008*j,.2,-.25) for j,q in enumerate(c[1:])]
            m=ME[k][n%32]
            if m and not(n//32%3==2 and not slow): put(mus,pia(m+tr,.7),sw,.5,.25);put(mus,pia(m+12+tr,.5,.7),sw,.15,.25)
            if not slow: put(mus,brush(),sw,.10 if n%2 else .05)
        n+=1
    c=CH[k][0]
    if i+1<len(PL): [put(mus,pia(q+tr,1.6),b+.02*j,.4) for j,q in enumerate((c[0],c[2],c[3]))]
[put(mus,pia(q,2.8),D-w,.7) for q,w in((41,2.9),(53,2.9),(57,2.8),(60,2.7),(65,2.6))]
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25)
    x=_x[0] if _x else 0
    if q=='door':  # both doors shut, then swing open with a small squeak
        for u,g in((.24,.42),(.27,.3)): k=tt(.3);put(fx,(np.sin(2*np.pi*88*k)*np.exp(-k*17)+.5*F(nz(.3),180,1500)*np.exp(-k*38)),t+u,g)
        k=tt(.42);fr=520+240*k/.42+30*np.sin(2*np.pi*13*k);put(fx,np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR))*env(len(k),.1,.2)*.5,t+.45,.022);put(fx,F(nz(.5),200,1800)*env(int(.5*SR),.2,.25),t+.42,.09)
    elif q=='keys':
        for j in range(5): k=tt(.25);f=rg.uniform(3100,6200);put(fx,(np.sin(2*np.pi*f*k)+.6*np.sin(2*np.pi*f*1.47*k))*np.exp(-k*24),t+j*.055+rg.uniform(0,.02),.035,rg.uniform(-.3,.3))
    elif q=='board':k=tt(.35);put(fx,(np.sin(2*np.pi*150*k)*np.exp(-k*22)+.6*np.sin(2*np.pi*410*k)*np.exp(-k*40)+.4*F(nz(.35),300,2500)*np.exp(-k*50)),t,.26,.3)
    elif q=='note':put(fx,F(nz(.16),1500,7500)*np.exp(-tt(.16)*32),t,.2,.2);put(fx,np.sin(2*np.pi*(700+900*tt(.09)/.09)*tt(.09))*env(int(.09*SR),.01,.05),t+.04,.07,.2)
    elif q=='turn':put(fx,F(nz(1.2),90,700)*env(int(1.2*SR),.3,.5),t,.3)
    elif q=='sign':put(fx,F(nz(.09),500,4200)*np.exp(-tt(.09)*60),t+.05,.24,p);put(fx,np.sin(2*np.pi*310*tt(.09))*np.exp(-tt(.09)*45),t+.05,.10,p)
    elif q=='print':put(fx,F(nz(.3),700,6500)*env(int(.3*SR),.1,.15),t-.05,.13,p)
    elif q=='pen':put(fx,F(nz(.38),1800,6500)*env(int(.38*SR),.04,.1)*(.6+.4*np.sin(tt(.38)*70)),t,.10,.2)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start']
    m=min(len(y),int((nx-q['end']+.3)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-24.5/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
