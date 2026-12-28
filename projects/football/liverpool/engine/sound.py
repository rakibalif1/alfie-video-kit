# sound for the kitchen: voice + own quiet swing (double bass, guitar, clarinet, spoons) + tape, pans, kicks. A laugh after every joke. run in full/ (cbvenv)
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
tap=lambda:(np.sin(2*np.pi*1450*tt(.06))+.6*np.sin(2*np.pi*3170*tt(.06)))*np.exp(-tt(.06)*90)
met=lambda fs,d,k:sum(g*np.sin(2*np.pi*f*tt(d)) for f,g in fs)*np.exp(-tt(d)*k)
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
def cla(m,d=.42):  # clarinet: odd overtones, soft start
    t=tt(d);f=hz(m)*(1+.004*np.sin(2*np.pi*5*t)*np.clip(t*4,0,1));p=2*np.pi*np.cumsum(f)/SR;return .5*(np.sin(p)+.42*np.sin(3*p)+.2*np.sin(5*p)+.08*np.sin(7*p))*env(len(t),.025,.14)
spoon=lambda:(np.sin(2*np.pi*2350*tt(.05))+.7*np.sin(2*np.pi*4100*tt(.05)))*np.exp(-tt(.05)*110)
# four small swing tunes. chords (bass + three notes), eight swung eighth notes a bar, four bars
CH=dict(a=[(41,57,60,64),(50,57,60,65),(43,58,62,65),(48,58,64,67)],b=[(46,58,62,65),(43,58,62,67),(48,58,63,67),(41,57,63,65)],c=[(50,57,60,65),(43,58,62,65),(45,57,61,67),(50,57,62,65)],d=[(48,60,64,69),(45,60,64,67),(50,60,65,69),(43,59,65,67)])
ME=dict(a=[69,_,72,74,_,72,_,69,65,_,_,69,_,_,_,_,70,_,74,_,77,_,74,_,72,_,_,70,_,67,_,_],b=[74,_,_,77,_,74,70,_,67,_,70,_,_,_,_,_,75,_,74,_,72,_,_,70,69,_,_,72,_,_,_,_],c=[74,_,77,_,76,_,74,_,70,_,_,_,_,_,67,69,73,_,_,76,_,73,_,_,74,_,_,_,_,_,_,_],d=[76,_,_,72,_,_,69,_,72,_,76,_,79,_,_,_,77,_,74,_,_,72,_,69,71,_,_,_,74,_,_,_])
PL=[('s1','a',132,0),('s2','d',126,0),('s3','b',134,0),('s4','c',124,0),('s5','d',136,2),('s6','a',140,2),('s7','c',128,-2),('s8','b',130,0),('s9','a',122,0)]
QUIET=[(at('s4.4')-.2,end('s4',4)+.3),(at('s7.1')-.3,end('s7',1)+.5),(at('s8.7')-.2,end('s8',7)+.3)]
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-3.0;B=60/bpm/2;n=0
    while a+n*B<b:
        t=a+n*B+(n%2)*B*.3;c=[q+tr for q in CH[k][n//8%4]]
        if not any(x<=t<y for x,y in QUIET):
            if n%2==0: put(mus,bass(c[0]+(0,7,12,10)[n//2%4],.42),t,.5 if n%8==0 else .36)
            if n%4==2: [put(mus,pia(q,.6),t+.004*j,.26,-.25) for j,q in enumerate(c[1:])]
            m=ME[k][n%32]
            if m and n//32%3!=2: put(mus,cla(m+tr),t,.3,.25)
            if n%8 in(2,6): put(mus,spoon(),t,.13,.35)
            if n%4 in(0,3): put(mus,shk(),t,.12,-.3)
        n+=1
[put(mus,vib(q,2.8),D-w,.45) for q,w in((41,2.9),(57,2.8),(60,2.7),(64,2.6),(69,2.4))]

for q,t,*_x in Q:
    p=rg.uniform(-.25,.25)
    if q=='sign':put(fx,F(nz(.13),1200,8000)*env(int(.13*SR),.09,.02),t-.05,.11,p);put(fx,F(nz(.05),250,1800)*np.exp(-tt(.05)*80),t+.08,.2,p)  # tape is pulled and pressed on
    elif q=='mark':put(fx,F(nz(.3),1500,6000)*env(int(.3*SR),.08,.12),t,.12,.3)
    elif q=='page':put(fx,F(nz(.42),500,5200)*env(int(.42*SR),.14,.24),t,.2,.3)             # a page turns
    elif q=='tick':put(fx,F(nz(.03),900,6000)*np.exp(-tt(.03)*160),t,.16,.3)
    elif q=='hit':put(fx,np.sin(2*np.pi*72*tt(.5))*np.exp(-tt(.5)*8),t,.42);put(fx,F(nz(.08),300,2600)*np.exp(-tt(.08)*50),t,.22)
    elif q=='pan':put(fx,met([(310,.5),(742,.45),(1290,.35),(1985,.25)],.8,6),t,.24,p)
    elif q=='kick':put(fx,np.sin(2*np.pi*(150-400*tt(.12))*tt(.12))*np.exp(-tt(.12)*28),t,.5);put(fx,F(nz(.03),800,5000)*np.exp(-tt(.03)*150),t,.15)
    elif q=='splat':put(fx,F(nz(.35),180,1500)*np.exp(-tt(.35)*13),t,.4)
    elif q=='clock':put(fx,spoon(),t,.2);put(fx,spoon()*.6,t+.25,.2)
    elif q=='pen':put(fx,F(nz(.2),1500,6000)*env(int(.2*SR),.05,.1),t,.12,p)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n<=len(T['lines']) else D
    m=min(len(y),int((nx-q['end']+.3)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-26/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
