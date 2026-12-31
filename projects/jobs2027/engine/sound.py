# voice + own upbeat music (bass, claps, plucks, organ stabs; key and pattern change with every block of ten) + whooshes, slaps, clicks, pops, hammer, sheep-free laughs
import json,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
sys.path.insert(0,'/home/user/alfie-video-kit/tools')
from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));E=[l for l in json.load(open('episode.json'))['lines'] if l['text'][0]!='='];D=T['dur'];SR=48000;N=int(D*SR);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -17;LAU=float(sys.argv[3]) if len(sys.argv)>3 else -5;FXG=float(sys.argv[2]) if len(sys.argv)>2 else 1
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
def pluck(n,d=.7):   # marimba
    t=tt(d);y=np.sin(2*np.pi*hz(n)*t)*np.exp(-t*7)+.32*np.sin(2*np.pi*hz(n)*3.93*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*hz(n)*9.2*t)*np.exp(-t*50);y[:40]*=np.linspace(0,1,40);return st(y)
@memo
def bass(n,d=.42):   # upright bass
    t=tt(d);y=sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.6*np.exp(-t*(3+1.6*h)) for h in range(1,7));y*=np.minimum(1,(d-t)/.05);y[:90]*=np.linspace(0,1,90);return st(np.tanh(1.2*y))
@memo
def stab(ns,d=.34):   # muted brass
    t=tt(d);a=np.minimum(1,t/.025);y=sum(sum(np.sin(2*np.pi*hz(n)*h*t+.02*np.sin(2*np.pi*5.5*t))/h**(1.1+1.2*np.exp(-t*16)) for h in range(1,8)) for n in ns)/len(ns);return st(y*a*np.exp(-t*6))
@memo
def kick():
    t=tt(.26);return st(np.sin(2*np.pi*(52*t+7*(1-np.exp(-t*40))/2))*np.exp(-t*15))
@memo
def clap(k):   # hammer on a pipe
    t=tt(.4);r=np.random.default_rng(k);f=[1490,1720,2050][k%3];return st((np.sin(2*np.pi*f*t)*np.exp(-t*17)+.5*np.sin(2*np.pi*f*2.71*t)*np.exp(-t*30))*.42+flt(r.normal(size=len(t)),1200,7000)*np.exp(-t*90)*.5)
@memo
def hat(k):   # shaker
    t=tt(.09);return st(flt(np.random.default_rng(k).normal(size=len(t)),4500,11000)*np.sin(np.pi*np.minimum(1,t/.09))**1.5)*.8
def lowcut(x): return x
BPM=106;B=60/BPM;m=np.zeros((N,2));s=[l['start'] for l in T['lines']]
# blocks: start, root, minor?, layers
BL=[(0,43,1,'bh'),(s[4],43,1,'bchp'),(s[5],48,0,'bchps'),(s[10],50,1,'bp'),(s[12],46,0,'bchps'),(s[17],48,0,'bchs'),(s[20],45,1,'bh'),(s[21],50,0,'bchps'),(s[24],46,0,'bcps'),(s[30],48,1,'bp'),(s[34],52,0,'bchps'),(s[36],47,1,'bchs'),(s[41],45,1,'bh'),(s[43],50,0,'bchps'),(s[48],46,1,'bchp'),(s[52],43,1,'b'),(s[53],48,0,'bchps'),(s[55],52,0,'bchps'),(s[58],45,1,'bh'),(s[62],50,0,'bps'),(s[65],48,0,'bchps'),(D,)]
MAJ=[(0,4,7),(9,12,16),(5,9,12),(7,11,14)];MIN=[(0,3,7),(8,12,15),(3,7,10),(10,14,17)]
RIF=[0,None,1,None,2,None,1,2,None,0,None,2,1,None,0,None]
for bi,(a,root,mi,ly) in enumerate(BL[:-1]):
    b=BL[bi+1][0];k=int(np.ceil(a/(B/4)));j=0
    while k*B/4<b-.05:
        t=(k+(.33 if k%2 else 0))*B/4;bar=(j//16)%4;q=j%16;ch=(MIN if mi else MAJ)[bar];r=root+ch[0]
        if 'b' in ly and q in(0,3,6,10,12): put(m,bass(r-12 if r>50 else r-0),t,.5 if q else .62)
        if 'c' in ly and q in(4,12): put(m,clap(q),t,.42)
        if 'c' in ly and q in(0,8,10): put(m,kick(),t,.75)
        if 'h' in ly and q%2==0: put(m,hat(q),t,.28 if q%4 else .16,.3)
        if 'p' in ly and RIF[(q+bi*3)%16] is not None: put(m,pluck(root+24+ch[RIF[(q+bi*3)%16]]+(12 if (j//32)%2 and q in(6,14) else 0)),t,.26,.35*(-1)**q)
        if 's' in ly and q in(2,7,14): put(m,stab(tuple(root+12+c for c in ch)),t,.15,-.2)
        k+=1;j+=1
m=sosfilt(butter(2,55,'high',fs=SR,output='sos'),m,axis=0)
# effects from the page
def whoosh(d,up=1,lo=300,hi=5200):
    t=tt(d+.16);p=np.clip(t/(d+.16),0,1);y=rng.normal(size=(len(t),2));e=np.sin(np.pi*p)**2.2;a=flt(y,lo,900);b=flt(y,1200,hi);w=p[:,None] if up else 1-p[:,None];return (a*(1-w)*1.6+b*w*.9)*e[:,None]*.5
def slap():
    t=tt(.24);y=rng.normal(size=len(t));return st(flt(y,500,3600)*np.exp(-t*48)*.9+np.sin(2*np.pi*(120*t))*np.exp(-t*30)*.7)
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
W=lambda l,w:next((a for a,x in T['lines'][l]['words'] if x.lower().strip('.,?!:')==w),T['lines'][l]['start'])
exec(open('sfx.py').read())
if FXG>1: pass
# real recorded audience laughs (CC0) after every joke, never under words; 5 dB under the voice
K='/home/user/alfie-video-kit/projects/studio_kit/sound/';lb=np.zeros((N,2))
for t,k in T['laughs']:
    y,_=sf.read(K+f'real_laugh_{k}.wav');y=y*vr*10**(LAU/20)/np.sqrt((y[:int(1.2*SR)]**2).mean());w=int(.011*SR);put(lb,np.stack([y,np.concatenate([np.zeros(w),y])[:len(y)]*.95],1),t)
# levels: music MUS dB under the voice (plain average), light duck, short dips
e=np.abs(vo).max(1);w=int(.08*SR);env=np.sqrt(np.convolve(e**2,np.ones(w)/w,'same'));sp=np.clip(env/(vr*.5),0,1);k=int(.25*SR);sp=np.convolve(sp,np.ones(k)/k,'same');g=1-.38*sp;m*=g[:,None]
for a in(s[31],s[32]): pass
m*=vr*10**(MUS/20)/np.sqrt((m**2).mean());f=np.ones(N);f[-int(1.6*SR):]=np.linspace(1,0,int(1.6*SR));m*=f[:,None]
mix=vo+m+lb+fx*vr*2.1*FXG;pk=np.abs(mix).max();mix=np.tanh(mix*.9/max(pk,.9)*1.05);sf.write('mix.wav',mix.astype('float32'),SR)
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voice',round(20*np.log10(vr),1),'music all',round(db(m),1),'fx',round(db(fx*vr*2.1),1),'laughs',round(db(lb[np.abs(lb).max(1)>.002]),1),'music 300-5000',round(db(flt(m,300,5000)),1),'peak',round(pk,2),'dur',round(D,1))
