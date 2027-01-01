# sound for the chalk look: voice + quiet guitar bed + real small sounds (chalk, kick, net, crowd, plane, mower). No laugh track. run in full/
import json,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,lfilter,resample_poly
T=json.load(open('tl.json'));D=T['dur'];SR=48000;N=int(D*SR);v,sr=sf.read('voice.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR,sr)[:N];v=np.pad(v,(0,N-len(v)))
def at(r):
    m=re.match(r'(s\d+)\.(\d+)(?::(\w+))?([+-][\d.]+)?$',r);l=[q for q in T['lines'] if q['scene']==m[1]][int(m[2])];t=l['start']
    if m[3]:t=next(w[0] for w in l['words'] if re.sub('[^a-z0-9]','',w[1].lower()).startswith(m[3].lower()))
    return t+float(m[4] or 0)
mus=np.zeros((N,2));fx=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR;rg=np.random.default_rng(4)
def put(b,x,t,g,pan=0.):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
F=lambda y,a,b,k='band',o=2:sosfilt(butter(o,[a/(SR/2),b/(SR/2)] if k=='band' else (a or b)/(SR/2),k,output='sos'),y)
nz=lambda d:rg.normal(size=int(d*SR))
def env(n,a,r):e=np.ones(n);a=int(a*SR);r=min(int(r*SR),n);e[:a]=np.linspace(0,1,a);e[-r:]*=np.linspace(1,0,r);return e
def scratch(d,k=9):  # chalk on stone: grainy noise with strokes
    y=F(nz(d),1900,7500)+.5*F(nz(d),700,1600);t=tt(d);y*=(.35+.65*np.abs(np.sin(2*np.pi*k/2*t+rg.uniform(0,3))))*(.7+.3*np.repeat(rg.random(len(t)//400+1),400)[:len(t)]);return y*env(len(y),.02,.08)
def pluck(m,d=2.4,b=.45):
    f=440*2**((m-69)/12);p=int(SR/f);x=np.zeros(int(d*SR));n=rg.uniform(-1,1,p);n=np.convolve(np.tile(n,3),np.ones(9)/9,'same')[p:2*p];x[:p]=n;a=.4978;den=np.zeros(p+2);den[0]=1;den[p]=-a;den[p+1]=-a;y=lfilter([1],den,x);return F(y,0,4200,'low')*env(len(y),.002,.5)
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
kick=lambda:(np.sin(2*np.pi*(70*tt(.22)+60*(1-np.exp(-tt(.22)*30))/30))*np.exp(-tt(.22)*22)+.35*F(nz(.22),900,5000)*np.exp(-tt(.22)*90))
# music: slow guitar in D, one chord per 2.6 s, lighter under speech, stops before the shot
CH=[(50,57,62,66,69),(47,54,59,62,66),(43,50,59,62,67),(45,52,57,61,64)];t=.0;i=0;stop=at('s3.0:drops');go=at('s4.0:brought+1.6')
while t<D-1:
    c=CH[i%4]
    if not(stop-.2<t<go):
        for j,q in enumerate((0,2,3,4,3,2)): put(mus,pluck(c[q]),t+j*.4333+rg.uniform(0,.012),.5 if j else .8,(-.25,.25)[j%2])
    t+=2.6;i+=1
put(mus,pluck(50,4),D-3.2,1);put(mus,pluck(57,4),D-3.1,.8);put(mus,pluck(66,4),D-3.0,.8)
def ch(r,d,g=.05,k=9,p=0): put(fx,scratch(d,k),at(r),g,p)
ch('s0.0:knocked-.1',1.0,.05,11,-.2);ch('s0.1:most',.3);ch('s2.0:Ayresome',.7);ch('s2.0:home',.6,.035);ch('s2.0:Italy-.1',.5);ch('s2.0:twice',.5);ch('s2.0:champions',.5);ch('s2.0:play',.5,.05,9,.3);ch('s2.0:never',.6,.045,9,.3);ch('s2.1+.45',.4,.09,5)
for q in(0,.22,.44): put(fx,kick(),at('s0.1:bin')+q,.12)
a=at('s1.0:chalk-.25');b=at('s2.0')-.8;x=a
while x<b: d=rg.uniform(.45,.9);put(fx,scratch(min(d,b-x+.1),rg.uniform(5,10)),x,.075,rg.uniform(-.5,.5));x+=d+.06
K=at('s3.0:hits');put(fx,crowd(K-at('s3.0')+.3,1.5,.25),at('s3.0')-.2,.05);put(fx,kick(),at('s3.0:drops'),.3);put(fx,kick(),K,1.0);put(fx,F(nz(.5),1200,6500)*env(int(.5*SR),.02,.4),K+.42,.09,.5);put(fx,crowd(4.6,.25,3.4),K+.42,.2)
p=at('s4.0:when');d=3.6;y=F(nz(d),90,700)*np.linspace(.4,1,int(d*SR))*env(int(d*SR),.5,.9);put(fx,y,p,.12);put(fx,crowd(2.4,.5,.6),at('s4.0:fans'),.09)
for q in(0,.12,.27): put(fx,F(nz(.13),150,1600)*np.exp(-tt(.13)*32),at('s4.0:tomatoes')+q,.32,rg.uniform(-.4,.4))
for q in range(6): put(fx,F(nz(.2),500,2600)*env(int(.2*SR),.05,.1),at('s5.0:long-.1')+q*.183,.10,(-.4,.4)[q%2])
ch('s5.0:artist-.3',.9);put(fx,F(nz(.8),300,1800)*env(int(.8*SR),.3,.4),at('s5.0:laid-.45'),.07);ch('s5.0:exact',.45,.09,6);ch('s6.0:front-.2',.5);ch('s6.0:marks-.3',.9,.06)
m=at('s6.1')-.1;d=D-m-.4;t=tt(d);y=(np.sin(2*np.pi*46*t+1.5*np.sin(2*np.pi*23*t))+.6*F(nz(d),200,1800)*(.6+.4*np.sin(2*np.pi*23*t)))*env(len(t),.8,1.4);put(fx,y,m,.03)
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2)) if (np.abs(y)>.004).any() else 1e-9
V=rms(v);mus*=V*10**(-25/20)/rms(mus);e=np.abs(v);k=int(.12*SR);e=np.convolve(e,np.ones(k)/k,'same');duck=1-.35*np.clip(e/(V*.6),0,1);mus*=duck[:,None]
fx*=V/.12*.8;mx=np.stack([v,v],1)+mus+fx;mx*=min(1,.9/np.abs(mx).max());sf.write('mix.wav',mx,SR);print('voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(rms(mus)/V),1),'peak',round(np.abs(mx).max(),2),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
