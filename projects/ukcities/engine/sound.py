# full film sound: voice + a new little orchestra (changes in every chapter) + coins, photo swishes, card pops, weather, sea, 3 soft laughs
import json,sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
sys.path.insert(0,'/home/user/alfie-video-kit/tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);K='/home/user/alfie-video-kit/';rng=np.random.default_rng(3)
MUS=float(sys.argv[1]) if len(sys.argv)>1 else -24
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load('voice.wav')[:N];mix=np.zeros((N,2));mix[:len(vo)]+=vo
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
def mar(n,d=.55):
    t=np.arange(int(d*SR))/SR;y=(np.sin(2*np.pi*hz(n)*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*hz(n)*3.93*t)*np.exp(-t*22));y[:60]*=np.linspace(0,1,60);return st(y)
@memo
def piz(n,d=.5):
    t=np.arange(int(d*SR))/SR;y=sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.5*np.exp(-t*(6+3*h)) for h in range(1,7));y[:80]*=np.linspace(0,1,80);return st(y)
@memo
def bell(n,d=1.4):
    t=np.arange(int(d*SR))/SR;y=np.sin(2*np.pi*hz(n)*t)*np.exp(-t*3.2)+.4*np.sin(2*np.pi*hz(n)*2.76*t)*np.exp(-t*7);y[:50]*=np.linspace(0,1,50);return st(y)
@memo
def pad(n,d):
    t=np.arange(int(d*SR))/SR;y=sum(np.sin(2*np.pi*hz(n)*(1+x)*t+p)+.3*np.sin(4*np.pi*hz(n)*(1+x)*t) for x,p in((-.0022,0),(.0,1),(.0025,2)));a=int(.35*SR);y[:a]*=np.linspace(0,1,a);y[-a:]*=np.linspace(1,0,a);return st(y)
@memo
def kick():
    t=np.arange(int(.22*SR))/SR;return st(np.sin(2*np.pi*(52*t+22*(1-np.exp(-t*28))/28*4))*np.exp(-t*16))
hp=butter(2,5200/(SR/2),'high',output='sos')
@memo
def shk(k):
    n=np.random.default_rng(k).normal(size=int(.05*SR))*np.exp(-np.arange(int(.05*SR))/SR*90);return st(sosfilt(hp,n))
A=[[53,57,60,64],[50,53,57,60],[58,62,65,69],[48,55,58,64]];B=[[50,53,57,60],[46,53,58,62],[53,57,60,65],[48,52,55,60]]
Mi=[[50,53,57,60],[43,50,55,58],[46,50,53,58],[45,49,52,57]];G=[[55,59,62,66],[52,55,59,62],[48,52,55,59],[50,54,57,60]]
mA=[72,None,76,77,None,81,79,None,77,None,74,None,76,72,None,None,74,None,77,81,None,84,82,None,79,None,76,None,77,None,None,None]
mB=[74,None,None,77,76,None,74,None,70,None,74,None,77,None,None,None,77,None,81,None,79,77,None,76,72,None,76,None,79,None,None,None]
mG=[74,None,79,None,78,None,74,71,None,None,76,None,79,78,None,None,76,None,79,None,83,None,81,79,None,None,78,None,74,None,None,None]
s=[l['start'] for l in T['lines']]
# chapter: start, chords, tune, layers (p pizz, a arpeggio, m tune, b bells, d drum, s shaker, o pad), key change
CH=[(0,A,mA,'pams',0),(s[11],B,mB,'pao',0),(s[15],B,mB,'pms',0),(s[22],Mi,None,'opa',0),(s[26],A,mB,'pamo',2),(s[30],G,mG,'pamds',0),(s[36],A,mA,'pads',0),(s[39],A,mA,'pamds',0),(s[42],A,mA,'pamdsb',2),(s[45],A,mA,'pamdsb',4),(s[48],G,None,'o',0),(s[49],G,mG,'pamdsbo',0),(s[51],Mi,None,'o',0),(s[52],Mi,None,'op',0),(s[55],B,mB,'pams',0),(s[57],Mi,None,'opa',2),(s[60],A,mA,'pas',0),(s[65],A,None,'ob',0),(s[66],A,mA,'pamdsbo',0),(D,)]
bt=60/104;h=bt/2;m=np.zeros((N,2))
for (t0,c4,me,la,tr),nx in zip(CH,CH[1:]):
    t0=round(t0/h)*h;q=0
    while t0+q*h<nx[0]-.05:
        t=t0+q*h;c=[x+tr for x in c4[(q//8)%4]];v=.86+.14*(q%8==0)
        if 'p' in la:
            if q%4==0: put(m,piz(c[0]-12,.8),t,.5*v)
            if q%4==2: [put(m,piz(z),t+.004*i,.15,(-.3,.3,.1,-.1)[i]) for i,z in enumerate(c[1:])]
        if 'a' in la: put(m,mar(c[(q*3)%4]+12),t+rng.uniform(0,.006),.12*v,.35 if q%2 else -.35)
        if 'm' in la and me and me[q%32]: put(m,mar(me[q%32]+tr,.8),t,.23)
        if 'b' in la and q%16 in(0,6,11): put(m,bell(c[(q//3)%3+1]+24),t,.07,.2)
        if 'd' in la and q%4==0: put(m,kick(),t,.5)
        if 's' in la and q%2: put(m,shk(q%5),t,.05,.15)
        if 'o' in la and q%8==0: [put(m,pad(z,8*h+.5),t,.055) for z in c]
        q+=1
rms=lambda x:np.sqrt((x**2).mean());vr=rms(vo[np.abs(vo).max(1)>.02]);m*=vr/rms(m)*10**(MUS/20)
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.35*np.clip(np.interp(np.arange(N),np.arange(len(e))*480,e)/.12,0,1)
fo=np.ones(N);fo[-int(2.5*SR):]=np.linspace(1,0,int(2.5*SR));mix+=m*(dk*fo)[:,None]
co=[load(K+'vendor/sfx_cc0_oga/rpg_sound_pack/'+p) for p in sorted(subprocess.run(['find','.','-name','coin*.wav'],cwd=K+'vendor/sfx_cc0_oga/rpg_sound_pack',capture_output=True,text=True).stdout.splitlines())]
S={n:load(K+f'projects/studio_kit/sound/{n}.wav') for n in('whoosh','pop','riser','paper-tap')};w=T['cue'];L=s
def coins(t,n,d,g):
    for i in range(n): put(mix,co[i%len(co)],t+d*i/n,g*(.7+.3*rng.random()),rng.uniform(-.3,.3))
coins(.05,9,1.1,.09);coins(w['tax'],6,1.0,.10);coins(w['rent'],9,1.1,.10);coins(L[6]-.3,7,.9,.09);coins(w['dtax'],4,.6,.09);coins(w['drent'],4,.6,.09);coins(L[8],5,.7,.08);coins(L[10]+.4,12,1.5,.06)
put(mix,S['whoosh'],L[5]-.15,.2);put(mix,S['whoosh'],L[9]-.05,.17)
for i in range(5): put(mix,S['pop'],w['famous']-.05+i*.24,.18)
last=-9
for q in Q['sh']:
    if q['a']<T['open']: continue
    for k in('tax','rent'):
        if q[k] and q['a']-1<q[k]<q['b']: coins(q[k],5,.7,.075)
    if q['cmp']: coins(q['cmp'],6,.6,.07)
    if q['a']-last>2.2: put(mix,S['whoosh'],q['a']-.12,.075);last=q['a']
for p in Q['ph']: put(mix,S['paper-tap'],p['a'],.16)
for o in Q['ov']: put(mix,S['pop'],o['a'],.13)
put(mix,S['riser'],s[48]-.3,.1)
# weather and sea
def noise(d,lo,hi,seed):
    x=np.random.default_rng(seed).normal(size=(int(d*SR),2));x=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),x,axis=0);f=min(int(.7*SR),len(x)//2);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None];return x/np.sqrt((x**2).mean())
for i,q in enumerate(Q['sh']):
    d=q['b']-q['a'];a=q['a']
    if a<T['open'] or d<.8: continue
    if q['wx']=='rain': put(mix,noise(d+.5,900,7000,i),a,vr*.045)
    elif q['wx']: x=noise(d+.5,180,700,i);x*=(.7+.3*np.sin(np.arange(len(x))/SR*1.3))[:,None];put(mix,x,a,vr*.05)
    elif q['birds']:
        x=noise(d+.5,250,1500,i);x*=(.55+.45*np.sin(np.arange(len(x))/SR*.9))[:,None];put(mix,x,a,vr*.03)
# laughs, right after the three jokes
J=[i for i in(17,40,44)]
for k,i in enumerate(J):
    x=make_laugh(min(1.7,T['lines'][i+1]['start']-T['lines'][i]['end']-.08),k+11);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);x=x/np.sqrt((x**2).mean());put(mix,st(x),T['lines'][i]['end']+.1,vr*10**(-14/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
