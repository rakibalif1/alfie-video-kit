# sound for the club size film: voice + a museum waltz (pizzicato, clarinet, celesta, and a tuba that grows with the animals; own tune) + wall, scale, labels. A laugh after every joke. run in full/ (cbvenv)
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
def memo(f):
    def g(*k):
        if (f.__name__,)+k not in PC: PC[(f.__name__,)+k]=f(*k)
        return PC[(f.__name__,)+k]
    return g
@memo
def piz(m):t=tt(.55);f=hz(m);return sum(g*np.sin(2*np.pi*f*h*t)*np.exp(-t*(6+h*2.6)) for h,g in((1,1),(2,.6),(3,.4),(4,.22),(5,.12),(6,.07)))*env(len(t),.003,.1)
@memo
def cel(m):t=tt(1.1);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*3.6)+.28*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9)+.12*np.sin(2*np.pi*f*2*t)*np.exp(-t*5))*env(len(t),.002,.2)
@memo
def cla(m,d):t=tt(d);f=hz(m)*(1+.003*np.sin(2*np.pi*5*t)*np.clip(t*3-.4,0,1));p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+.05*np.sin(2*p)+.38*np.sin(3*p)+.16*np.sin(5*p)+.06*np.sin(7*p))*env(len(t),.035,.09)*.6
@memo
def tub(m,d):t=tt(d);f=hz(m);return sum(g*np.sin(2*np.pi*f*h*t) for h,g in((1,1),(2,.7),(3,.42),(4,.2),(5,.1)))*env(len(t),.03,.14)*np.exp(-t*1.3)*.6
tri=lambda:sum(np.sin(2*np.pi*f*tt(.5))*np.exp(-tt(.5)*9) for f in(4100,6230,8900))*.3
_=None
# the museum waltz: 3/4, own tune. chord = (bass, three notes); melody = 6 eighths a bar, 8 bars
W=dict(a=([(48,55,60,64),(45,57,60,64),(41,57,60,65),(43,55,59,65),(48,55,60,64),(40,55,59,64),(41,57,60,65),(43,55,59,62)],
 [76,_,79,_,76,_, 72,_,_,71,72,_, 69,_,72,_,77,_, 74,_,_,_,_,_, 76,_,79,_,84,_, 83,_,79,_,76,_, 77,_,74,_,71,_, 72,_,_,_,_,_]),
 b=([(45,57,60,64),(38,57,62,65),(43,55,59,65),(48,55,60,64),(41,57,60,65),(47,57,62,65),(40,56,59,62),(45,57,60,64)],
 [69,_,72,_,76,_, 74,_,_,72,74,_, 71,_,74,_,79,_, 76,_,_,_,_,_, 77,_,76,_,72,_, 74,_,71,_,69,_, 68,_,71,_,76,_, 69,_,_,_,_,_]),
 c=([(43,55,59,62),(43,55,60,64),(38,57,60,66),(43,55,59,62),(40,55,59,64),(45,57,60,64),(38,54,60,62),(43,55,59,65)],
 [79,_,78,79,81,_, 79,_,76,_,72,_, 74,_,73,74,78,_, 74,_,_,_,71,_, 79,_,78,79,83,_, 81,_,76,_,72,_, 74,_,78,_,81,_, 79,_,_,_,_,_]))
KY=['a','a','b','c','a','b','c','a','b','c','a','b','a','c','a','b','c','a','b','a','c','a','b','a'];TR=[0,0,2,0,-2,0,2,0,3,0,-2,0,0,2,0,-3,0,0,-2,0,2,0,0,0]
NS=len({l['scene'] for l in T['lines']})
QUIET=[(at('s22.1'),end('s22',1)+.6)]
for i in range(NS):
    s=f's{i}';a=.1 if i==0 else S0(s)-.4;b=(S0(f's{i+1}')-.8) if i+1<NS else D-3.0;tr=TR[i];ch,me=W[KY[i]];heavy=cl2=max(0,(i-11)/10);B=60/(172-26*heavy)/2;n=0
    while a+n*B<b:
        t=a+n*B;bar=n//6;c=[x+tr for x in ch[bar%8]];p6=n%6
        if not any(x<=t<y for x,y in QUIET):
            if p6==0:
                put(mus,piz(c[0]),t,.55);
                if heavy>0: put(mus,tub(c[0]-12 if c[0]>43 else c[0],.5),t,.22+.3*heavy)
            if p6 in(2,4): [put(mus,piz(q),t+.006*j,.2,-.3) for j,q in enumerate(c[1:])]
            if p6==4 and bar%2: put(mus,tri(),t,.03,.4)
            m=me[n%48];rnd2=n//48
            if m:
                if rnd2%2==0: put(mus,cla(m+tr-(12 if i%3==2 else 0),.42),t,.30,.2)
                else: put(mus,cel(m+tr),t,.34,.25)
        n+=1
    if i+1<NS: [put(mus,piz(q+tr),b+.03*j,.4) for j,q in enumerate(ch[0])]
[put(mus,piz(q),D-w,.6) for q,w in((48,2.9),(55,2.8),(60,2.7),(64,2.6))];[put(mus,cel(q),D-w,.4) for q,w in((72,2.4),(76,2.3),(79,2.2),(84,2.1))]
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25);x=_x[0] if _x else 0
    if q=='wall':  # a heavy wooden wall slides in, one deep museum gong, slides away
        put(fx,F(nz(.32),120,1300)*env(int(.32*SR),.2,.1),t,.20);k=tt(.9);put(fx,(np.sin(2*np.pi*98*k)+.5*np.sin(2*np.pi*147*k)+.3*np.sin(2*np.pi*262*k))*np.exp(-k*5.5)*env(len(k),.004,.2),t+.3,.20);put(fx,F(nz(.34),200,1800)*env(int(.34*SR),.12,.2),t+.78,.12)
    elif q=='dial':  # weight lands on the scale, spring wobbles; heavy = deeper
        f=190-1.3*x;k=tt(.35);put(fx,(np.sin(2*np.pi*f*k)*np.exp(-k*16)+.35*F(nz(.35),200,1800)*np.exp(-k*45)),t,.22+.0022*x);k=tt(.9);put(fx,np.sin(2*np.pi*(620+120*np.sin(2*np.pi*3*k)*np.exp(-k*3))*k)*np.exp(-k*4.5)*env(len(k),.01,.2),t+.04,.035)
        if x>=60: k=tt(.8);put(fx,np.sin(2*np.pi*(62-14*k)*k)*np.exp(-k*6)*env(len(k),.005,.3),t,.42)
    elif q=='tile':k=tt(.07);put(fx,(np.sin(2*np.pi*880*k)*np.exp(-k*70)+.5*F(nz(.07),900,5000)*np.exp(-k*80)),t+.05,.11,p)
    elif q=='label':k=tt(.2);put(fx,(np.sin(2*np.pi*240*k)*np.exp(-k*32)+.5*F(nz(.2),400,3800)*np.exp(-k*55)),t+.05,.24,-.2);[put(fx,cel(z),t+.12+.07*j,.05,.2) for j,z in enumerate((79,84,88))]
    elif q=='note':put(fx,F(nz(.16),1500,7500)*np.exp(-tt(.16)*32),t,.2,.2);put(fx,np.sin(2*np.pi*(700+900*tt(.09)/.09)*tt(.09))*env(int(.09*SR),.01,.05),t+.04,.07,.2)
    elif q=='whoosh':put(fx,F(nz(.6),250,3600)*env(int(.6*SR),.25,.3),t,.16)
    elif q=='sign':put(fx,F(nz(.09),500,4200)*np.exp(-tt(.09)*60),t+.05,.24,p);put(fx,np.sin(2*np.pi*310*tt(.09))*np.exp(-tt(.09)*45),t+.05,.10,p)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n-1<len(T['lines']) else D-.4
    m=min(len(y),int((nx-q['end']+.3)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-24.5/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
