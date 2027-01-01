# voice + own upbeat music (bass, claps, plucks, organ stabs; key and pattern change with every block of ten) + whooshes, slaps, clicks, pops, hammer, sheep-free laughs
import json,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
sys.path.insert(0,'/home/user/alfie-video-kit/tools')
from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));E=[l for l in json.load(open('episode.json'))['lines'] if l['text'][0]!='='];D=T['dur'];SR=48000;N=int(D*SR);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -16;FXG=float(sys.argv[2]) if len(sys.argv)>2 else 1;LAU=float(sys.argv[3]) if len(sys.argv)>3 else -3.5
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load('voice.wav')[:N];vo=np.pad(vo,((0,N-len(vo)),(0,0)));vr=np.sqrt((vo[np.abs(vo).max(1)>.02]**2).mean());rng=np.random.default_rng(3);st=lambda y:np.stack([y,y],1);hz=lambda n:440*2**((n-69)/12)
def flt(y,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),y,axis=0)
def put(b,x,t,g=1,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)]
    if len(x): b[i:i+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
tt=lambda d:np.arange(int(d*SR))/SR
C={}
def memo(f):
    def g(*a):
        if (f.__name__,a) not in C: C[f.__name__,a]=f(*a)
        return C[f.__name__,a]
    return g
@memo
def pluck(n,d=.55):
    t=tt(d);y=sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.3*np.exp(-t*(5+3.2*h)) for h in range(1,9));y[:60]*=np.linspace(0,1,60);return st(y)
@memo
def bass(n,d=.4):
    t=tt(d);y=np.sin(2*np.pi*hz(n)*t)+.45*np.sin(4*np.pi*hz(n)*t)+.18*np.sin(6*np.pi*hz(n)*t);y*=np.exp(-t*3.2)*np.minimum(1,(d-t)/.04);y[:120]*=np.linspace(0,1,120);return st(np.tanh(1.3*y))
@memo
def stab(ns,d=.28):
    t=tt(d);y=sum(sum(np.sin(2*np.pi*hz(n)*h*(1+s*.002)*t)/h for h in(1,2,3,4,6)) for n in ns for s in(-1,1))/len(ns)/2;return st(y*np.exp(-t*9)*np.minimum(1,t/.004))
@memo
def kick():
    t=tt(.3);return st(np.sin(2*np.pi*(46*t+9*(1-np.exp(-t*34))/2))*np.exp(-t*13))
@memo
def clap(k):
    t=tt(.22);r=np.random.default_rng(k);y=r.normal(size=len(t));e=sum(np.exp(-np.maximum(0,t-o)*(140 if o<.02 else 26))*(t>=o) for o in(0,.011,.024));return st(flt(y*e,900,5200)*.6)
@memo
def hat(k):
    t=tt(.07);return st(np.random.default_rng(k).normal(size=len(t))*np.exp(-t*85))*.35
def lowcut(x): return x
BPM=100;B=60/BPM;m=np.zeros((N,2));s=[l['start'] for l in T['lines']]
# blocks: start, root, minor?, layers. Own tune: slow funk with a lazy swing (car park at night)
BL=[(0,45,1,'bc'),(s[3],40,1,'bcph'),(s[7],43,0,'bcps'),(s[11],45,1,'bch'),(s[14],40,1,'bps'),(s[17],43,0,'bcphs'),(s[21],45,1,'bcph'),(s[25],47,1,'bph'),(s[30],43,0,'bcps'),(s[33],45,1,'bch'),(s[35],48,0,'bcphs'),(s[37],40,1,'bps'),(s[41],42,1,'bch'),(s[44],45,1,'bp'),(s[47],43,1,'bh'),(s[51],47,1,'bcph'),(s[55],40,1,'bc'),(s[59],40,1,'p'),(s[61],48,0,'bcphs'),(D,)]
MAJ=[(0,4,9),(5,9,12),(2,5,9),(7,10,14)];MIN=[(0,3,7),(5,8,12),(3,7,10),(7,10,13)]
RIF=[0,None,None,2,None,1,2,None,None,0,None,2,1,None,None,1]
for bi,(a,root,mi,ly) in enumerate(BL[:-1]):
    b=BL[bi+1][0];k=int(np.ceil(a/(B/4)));j=0
    while k*B/4<b-.05:
        t=k*B/4+(B/4*.3 if k%2 else 0);bar=(j//16)%4;q=j%16;ch=(MIN if mi else MAJ)[bar];r=root+ch[0]
        if 'b' in ly and q in(0,3,7,8,11,14): put(m,bass((r-12 if r>50 else r)+(12 if q in(7,14) else 0)),t,.36 if q in(0,8) else .25)
        if 'c' in ly and q in(4,12): put(m,clap(q),t,.36)
        if 'c' in ly and q in(0,6,8): put(m,kick(),t,.38)
        if 'h' in ly: put(m,hat(q),t,.22 if q%4==2 else .1,.3)
        if 'p' in ly and RIF[(q+bi*5)%16] is not None: put(m,pluck(root+24+ch[RIF[(q+bi*5)%16]]),t,.5,.35*(-1)**q)
        if 's' in ly and q in(4,10): put(m,stab(tuple(root+12+c for c in ch)),t,.24,-.2)
        k+=1;j+=1
m=sosfilt(butter(2,55,'high',fs=SR,output='sos'),m,axis=0)
# effects from the page
def whoosh(d,up=1,lo=300,hi=5200):
    t=tt(d+.16);p=np.clip(t/(d+.16),0,1);y=rng.normal(size=(len(t),2));e=np.sin(np.pi*p)**2.2;a=flt(y,lo,900);b=flt(y,1200,hi);w=p[:,None] if up else 1-p[:,None];return (a*(1-w)*1.6+b*w*.9)*e[:,None]*.5
def slap():
    # ticket printer: short motor ticks, then the paper is torn off
    t=tt(.62);y=rng.normal(size=len(t));mo=flt(y,1400,4200)*(np.sin(2*np.pi*31*t)>.2)*np.minimum(1,(.42-t).clip(0)/.03)*.5;te=flt(rng.normal(size=len(t)),2500,9000)*np.exp(-np.maximum(0,t-.44)*22)*(t>=.44)*.9
    return st(mo+te+np.sin(2*np.pi*110*t)*np.exp(-t*30)*.5)
def click():
    t=tt(.07);return st(flt(rng.normal(size=len(t)),1500,8000)*np.exp(-t*110))
def pop():
    t=tt(.13);return st(np.sin(2*np.pi*(320*t+900*t*t))*np.exp(-t*26)*.6)
def flash():
    t=tt(.5);return st(flt(rng.normal(size=len(t)),700,7000)*np.exp(-t*11)*.35+np.sin(2*np.pi*70*t)*np.exp(-t*9)*.55)
def glitch():
    y=np.zeros((int(.26*SR),2))
    for i in range(7):
        a=int(rng.uniform(0,.2)*SR);n=int(rng.uniform(.01,.035)*SR);f=rng.uniform(300,2600);y[a:a+n]+=st(np.sign(np.sin(2*np.pi*f*np.arange(n)/SR)))[:len(y)-a]*.16
    return y
def ding(n=88):
    t=tt(1.1);return st(sum(a*np.sin(2*np.pi*hz(n)*r*t)*np.exp(-t*k) for r,a,k in((1,1,4),(2.76,.4,7),(5.4,.2,12)))*.4)
def anvil():
    t=tt(1.3);return st(sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((1260,1,5),(2690,.7,6),(4310,.5,9),(6100,.3,13)))*.4+flt(rng.normal(size=len(t)),1500,9000)*np.exp(-t*120)*.5)
fx=np.zeros((N,2));n=0
for t,k in Q:
    x={'cut':click,'click':click,'slap':slap,'pop':pop,'flash':flash,'glitch':glitch,'wipe':lambda:whoosh(.36,1),'strips':lambda:whoosh(.38,0),'circle':lambda:whoosh(.36,1,200,3200),'spin':lambda:whoosh(.34,0),'zoom':lambda:whoosh(.34,1,200,6500)}.get(k,lambda:whoosh(.3,n%2));put(fx,x(),t,{'slap':.5,'click':.22,'pop':.3,'flash':.34,'glitch':.3}.get(k,.42),.35*(-1)**n);n+=1
W=lambda l,w:next((a for a,x in T['lines'][l]['words'] if ''.join(c for c in x.lower() if c.isalnum())==w),T['lines'][l]['start'])
for l,w in((2,'24500'),(39,'431'),(42,'440'),(55,'24500'),(60,None)): put(fx,ding(88),W(l,w or 'nothing')+.05,.3)
# real recorded audience laughs (CC0) after every joke, never under words; 5 dB under the voice
K='/home/user/alfie-video-kit/projects/studio_kit/sound/';lb=np.zeros((N,2))
for t,k in T['laughs']:
    y,_=sf.read(K+f'real_laugh_{k}.wav');y=y*vr*10**(LAU/20)/np.sqrt((y[:int(1.2*SR)]**2).mean());w=int(.011*SR);put(lb,np.stack([y,np.concatenate([np.zeros(w),y])[:len(y)]*.95],1),t)
# levels: music MUS dB under the voice (plain average), light duck, short dips
e=np.abs(vo).max(1);w=int(.08*SR);env=np.sqrt(np.convolve(e**2,np.ones(w)/w,'same'));sp=np.clip(env/(vr*.5),0,1);k=int(.25*SR);sp=np.convolve(sp,np.ones(k)/k,'same');g=1-.38*sp;m*=g[:,None]
m*=vr*10**(MUS/20)/np.sqrt((m**2).mean());f=np.ones(N);f[-int(1.6*SR):]=np.linspace(1,0,int(1.6*SR));m*=f[:,None]
mix=vo+m+lb+fx*vr*2.1*FXG;pk=np.abs(mix).max();mix=np.tanh(mix*.9/max(pk,.9)*1.05);sf.write('mix.wav',mix.astype('float32'),SR)
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voice',round(20*np.log10(vr),1),'music all',round(db(m),1),'fx',round(db(fx*vr*2.1),1),'laughs',round(db(lb[np.abs(lb).max(1)>.002]),1),'music 300-5000 Hz',round(db(flt(m,300,5000)),1),'peak',round(pk,2),'dur',round(D,1))
