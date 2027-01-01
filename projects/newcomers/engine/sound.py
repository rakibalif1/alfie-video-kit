# newcomers film: voice + its own score (modal strings, harp, low drum; a different old scale for each age) + sea, wind, rain, fire, crowd hush + soft laughs after 4 jokes
import json,sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
sys.path.insert(0,'/home/user/alfie-video-kit/tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);K='/home/user/alfie-video-kit/';rng=np.random.default_rng(5);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -23
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load('voice.wav')[:N];mix=np.zeros((N,2));mix[:len(vo)]+=vo;vr=np.sqrt((vo[np.abs(vo).max(1)>.02]**2).mean())
def put(b,x,t,g,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)]
    if len(x): b[i:i+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
st=lambda y:np.stack([y,y],1);hz=lambda n:440*2**((n-69)/12);C={}
def memo(f):
    def g(*a):
        k=(f.__name__,)+a
        if k not in C:C[k]=f(*a)
        return C[k]
    return g
@memo
def harp(n,d=2.2):
    t=np.arange(int(d*SR))/SR;y=sum(np.sin(2*np.pi*hz(n)*h*(1+.0004*h*h)*t)/h**1.7*np.exp(-t*(1.6+1.5*h)) for h in range(1,8));y[:90]*=np.linspace(0,1,90);return st(y)
@memo
def stri(n,d):
    t=np.arange(int(d*SR))/SR;o=[]
    for s in (0,1):
        y=0
        for j,x in enumerate((-.0031,.0012,.0036)):
            v=1+.0022*np.sin(2*np.pi*(4.7+.3*j)*t+j+s);ph=2*np.pi*hz(n)*(1+x*(1 if s else -1))*np.cumsum(v)/SR;y=y+sum(np.sin(h*ph+j*h)/h**1.9 for h in range(1,7))
        o.append(y)
    y=np.stack(o,1);a=min(int(.9*SR),len(t)//3);e=np.ones(len(t));e[:a]=np.sin(np.linspace(0,np.pi/2,a))**2;e[-a:]=np.cos(np.linspace(0,np.pi/2,a))**2;return y*e[:,None]
@memo
def drum(f=62):
    t=np.arange(int(.9*SR))/SR;n=np.random.default_rng(3).normal(size=len(t));return st(np.sin(2*np.pi*(f*t+f*.35*(1-np.exp(-t*18))/18*4))*np.exp(-t*5.5)+.05*n*np.exp(-t*45))
@memo
def bell(n,d=4.5):
    t=np.arange(int(d*SR))/SR;y=sum(a*np.sin(2*np.pi*hz(n)*r*t)*np.exp(-t*k) for r,a,k in((1,1,1),(2.01,.5,1.6),(2.76,.35,2.4),(5.4,.15,4)));y[:60]*=np.linspace(0,1,60);return st(y)
# scale root + mode for each age; chord degrees
DOR=[0,2,3,5,7,9,10];AEO=[0,2,3,5,7,8,10];MIX=[0,2,4,5,7,9,10];LYD=[0,2,4,6,7,9,11];PHR=[0,1,4,5,7,8,10];MAJ=[0,2,4,5,7,9,11]
s=[l['start'] for l in T['lines']]
CH=[(0,50,AEO,'sd'),(s[5],50,DOR,'sh'),(s[8],45,AEO,'s'),(s[11],50,DOR,'sh'),(s[16],50,MIX,'shm'),(s[18],50,DOR,'sh'),(s[22],52,DOR,'shm'),(s[26],48,AEO,'shd'),(s[29],46,PHR,'sh'),(s[35],48,MIX,'shd'),(s[37],50,AEO,'s'),(s[38],50,DOR,'shm'),(s[42],50,MIX,'sh'),(s[44],50,DOR,'shd'),(s[46],45,AEO,'sd'),(s[48],50,MIX,'shmd'),(s[52],48,DOR,'shd'),(s[58],45,AEO,'s'),(s[61],50,AEO,'sh'),(s[65],50,DOR,'shm'),(s[70],45,AEO,'s'),(s[72],50,PHR,'sh'),(s[74],50,MIX,'shm'),(s[77],48,DOR,'shd'),(s[78],50,MIX,'shm'),(s[80],50,AEO,'sh'),(s[82],50,DOR,'sh'),(s[84],50,MAJ,'shm'),(s[87],50,MAJ,'shmd'),(D,)]
PRG=[0,5,3,4];MEL=[4,None,5,4,2,None,1,2,None,4,6,None,5,4,None,None,2,None,3,4,1,None,0,None,1,2,None,0,None,None,None,None]
beat=60/72;m=np.zeros((N,2));deg=lambda r,M,d:r+12*(d//7)+M[d%7]
for (t0,root,M,la),nx in zip(CH,CH[1:]):
    q=0;t0=max(0,t0-.15)
    while t0+q*beat/2<nx[0]-.1:
        t=t0+q*beat/2;d=PRG[(q//16)%4]
        if q%16==0:
            L=min(8*beat+1.2,nx[0]-t+1.1)
            if L>1.5:
                L=round(L,1)
                for k,g,p in((0,.10,0),(4,.075,-.25),(9,.06,.25)): put(m,stri(deg(root,M,d+k),L),t,g,p)
                put(m,stri(deg(root-12,M,d),L),t,.09)
        if 'h' in la and q%2==0: put(m,harp(deg(root+12,M,d+[0,2,4,7,4,2,9,4][(q//2)%8])),t+rng.uniform(0,.012),.105,.35 if q%4 else -.35)
        if 'm' in la and MEL[q%32] is not None: put(m,harp(deg(root+24,M,MEL[q%32]),1.8),t,.10,.1)
        if 'd' in la and q%8 in(0,5): put(m,drum(),t,.42 if q%8==0 else .22)
        q+=1
rms=lambda x:np.sqrt((x**2).mean());m*=vr/rms(m)*10**(MUS/20)
W=T['word_t'] if 'word_t' in T else Q['wd']
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.38*np.clip(np.interp(np.arange(N),np.arange(len(e))*480,e)/.12,0,1);fo=np.ones(N);fo[-int(3*SR):]=np.linspace(1,0,int(3*SR))
mix+=m*(dk*fo)[:,None]
S={n:load(K+f'projects/studio_kit/sound/{n}.wav') for n in('whoosh','pop','riser','paper-tap')}
for t in W: # each found word: bell chord + drum, then a soft tick when it lands in the sentence
    for n,g in((62,.06),(66,.045),(69,.045),(74,.04)): put(mix,bell(n),t+.02,g*vr*8)
    put(mix,drum(48),t,vr*1.6);put(mix,bell(86,1.6),t+2.75,vr*.35)
def noise(d,lo,hi,seed,f=.9):
    x=np.random.default_rng(seed).normal(size=(int(d*SR),2));x=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),x,axis=0);k=min(int(f*SR),len(x)//2);x[:k]*=np.linspace(0,1,k)[:,None];x[-k:]*=np.linspace(1,0,k)[:,None];return x/np.sqrt((x**2).mean())
SEA='lindispri waveblue emigr wight aivaz darkwater stormcoast ferriby roerich pillement doverwhite dovercliff lindis girtin wight turnerslave2 calmsea windrush guerande bayships edmund9 crossing larochelle'.split();last=-9
for i,q in enumerate(Q['sh']):
    a=q['a'];d=min(q['b'],D)-a
    if d<.6: continue
    if q['w']=='rain': put(mix,noise(d+.6,900,7000,i),a,vr*.05)
    if q['i'] in SEA: x=noise(d+.8,140,900,i+300);x*=(.55+.45*np.sin(np.arange(len(x))/SR*1.05+i))[:,None];put(mix,x,a,vr*.085)
    elif q['w'] in('snow','gulls') or q.get('mist'): x=noise(d+.6,180,600,i+600);x*=(.7+.3*np.sin(np.arange(len(x))/SR*1.3))[:,None];put(mix,x,a,vr*.05)
    if q['w']=='ember':
        x=np.zeros(int(d*SR));p=rng.integers(0,len(x)-900,int(d*16))
        for z in p: x[z:z+800]+=rng.normal(size=800)*np.exp(-np.arange(800)/110)*rng.random()
        put(mix,st(x),a,vr*.22)
    if q['g'] and a-last>1.5: put(mix,S['whoosh'],a-.15,.07);last=a
for o in Q['ov']:
    if o['k']=='lab': put(mix,S['paper-tap'],o['a'],.12)
    elif o['k'].startswith('num'): put(mix,drum(55),o['a'],vr*1.1)
for t in Q['wx']: put(mix,S['pop'],t,.10)
J=[28,49,56,74]
for k,i in enumerate(J):
    x=make_laugh(min(1.7,T['lines'][i+1]['start']-T['lines'][i]['end']-.08),k+31);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);x=x/np.sqrt((x**2).mean());put(mix,st(x),T['lines'][i]['end']+.1,vr*10**(-14/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
