# sound for the board game: voice + own quiet, sneaky swing (walking bass, brushes, vibraphone, clarinet) + dice, cards, notes, coins. A laugh after every joke. run in full/ (cbvenv)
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
def man(m,d):  # mandolin: the same string again and again, quick (tremolo)
    out=np.zeros(int((d+.5)*SR));k=0;g=np.random.default_rng(m)
    while k*.085<d:
        x=pia(m)[:int(.4*SR)];a=int((k*.085+g.uniform(0,.008))*SR);x=x[:len(out)-a];out[a:a+len(x)]+=x*(.62+.38*(k%2==0))*(.75+.25*np.sin(np.pi*min(1,k*.085/d)));k+=1
    return out*env(len(out),.004,.25)
# a sneaky swing, 4/4: chord = root + three notes; bass walks; melody = (note or 0 = rest, length in beats)
CH=dict(a=[(45,60,64,67),(45,60,64,67),(38,60,65,69),(38,60,65,69),(45,60,64,67),(41,60,63,69),(40,59,62,68),(45,60,64,67)],
 b=[(48,59,64,67),(45,61,64,67),(50,60,65,69),(43,59,65,69),(48,59,64,67),(45,61,64,67),(50,60,65,69),(43,59,62,65)],
 c=[(38,60,65,69),(43,59,65,69),(48,59,64,67),(41,60,64,69),(47,57,62,65),(40,59,62,68),(45,60,64,67),(45,60,64,67)])
ME=dict(a=[(69,1),(0,.5),(72,.5),(75,.5),(76,1.5),(0,2),(72,.5),(69,1.5),(74,1),(0,.5),(77,.5),(80,.5),(81,1.5),(0,4),(76,.5),(75,.5),(76,.5),(72,.5),(69,2),(72,1),(71,.5),(69,1.5),(0,1),(68,.5),(71,.5),(74,1),(0,1),(76,1),(69,3),(0,1)],
 b=[(76,1.5),(79,.5),(76,1),(74,1),(73,1.5),(76,.5),(73,2),(77,1.5),(81,.5),(77,1),(74,1),(71,1),(74,1),(77,2),(79,1),(76,.5),(72,1.5),(0,1),(73,1),(76,1),(79,2),(77,1),(74,1),(69,2),(71,1),(72,1),(74,2)],
 c=[(81,1.5),(77,.5),(74,2),(79,1.5),(77,.5),(74,2),(76,1.5),(79,.5),(83,2),(81,3),(0,1),(74,1),(77,1),(81,2),(80,1),(76,1),(74,2),(72,1),(71,1),(69,2),(0,4)])
PL=[('s1','a',126,0),('s2','b',132,0),('s3','c',116,0),('s4','a',128,2),('s5','b',142,0),('s6','c',124,2),('s7','b',146,2),('s8','a',122,-2),('s9','b',126,0)]
QUIET=[(at('s3.2')-.1,end('s3',2)+.4),(at('s6.2:He')-.2,end('s6',2)+.2),(at('s8.2:The/2')-.2,end('s8',2)+.3),(at('s9.2')-.2,end('s9',2)+.3)]
snap=lambda:F(nz(.05),1800,5200)*np.exp(-tt(.05)*95)
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.1;b=(S0(PL[i+1][0])-.7) if i+1<len(PL) else D-3.2;B=60/bpm;n=0;M=[];q=0.
    for m,l in ME[k]:M.append((q,m,l));q+=l
    sw=lambda x:(x//1)+(.64 if x%1 else 0)
    ok=lambda t:a<=t<b and not any(x<=t<y for x,y in QUIET)
    while a+n*B<b:
        t=a+n*B;c=CH[k][n//4%8];r=c[0]+tr;nx=CH[k][(n//4+1)%8][0]+tr
        if ok(t):
            put(mus,bass([r,r+7,r+10,nx+(1 if nx<=r else -1)][n%4],.42),t,.5)
            put(mus,brush(),t,.09,.2)
            if n%2: put(mus,snap(),t,.13,-.3);put(mus,brush(),t+.64*B,.05,.2)
            if n%4==1: [put(mus,vib(q+tr,.5),t+.004*j,.1,-.25) for j,q in enumerate(c[1:])]
        n+=1
    rep=0
    while a+rep*32*B<b:
        for q0,m,l in M:
            t=a+(rep*32+sw(q0))*B
            if m and ok(t): put(mus,cla(m+tr-12,min(l*B*.8,1.2)) if rep%2 else vib(m+tr,min(1.3,l*B+.35)),t,.3 if rep%2 else .34,.25)
        rep+=1
[put(mus,vib(q,2.8),D-w,.4) for q,w in((45,2.9),(60,2.8),(64,2.7),(67,2.6),(71,2.4))]
coin=lambda:met([(2637,.6),(3951,.45),(5270,.25)],.35,14)
die=lambda:F(nz(.03),900,4200)*np.exp(-tt(.03)*170)+.5*np.sin(2*np.pi*620*tt(.03))*np.exp(-tt(.03)*150)

def wh(d,a,b): y=nz(d);k=np.linspace(0,1,len(y));return (F(y,a,a*3)*(1-k)+F(y,b,b*2.4)*k)*np.sin(np.pi*k)**2
WH=[wh(.26,400,1800),wh(.22,900,2600),wh(.3,300,1200)];lastcut=-1
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25)
    if q=='cut':
        if t-lastcut>.6:put(fx,WH[int(_x[0])%3],t-.08,.08,p);lastcut=t
    elif q=='sign':put(fx,F(nz(.13),1200,8000)*env(int(.13*SR),.09,.02),t-.05,.07,p);put(fx,F(nz(.05),250,1800)*np.exp(-tt(.05)*80),t+.06,.22,p)  # a card is put on the table
    elif q=='card':d=.45;put(fx,F(nz(d),700,6500)*np.sin(np.pi*tt(d)/d)**2,t,.17);put(fx,F(nz(.06),200,1500)*np.exp(-tt(.06)*70),t+.36,.24)
    elif q=='dice':[put(fx,die(),t+w,.26*g,-.3+.1*j) for j,(w,g) in enumerate(((0,1),(.09,.8),(.15,.65),(.24,.7),(.29,.4),(.35,.3)))]
    elif q=='note':[put(fx,F(nz(.07),1400,7000)*env(int(.07*SR),.02,.04),t+.07*j,.1,rg.uniform(-.4,.4)) for j in range(8)]
    elif q=='coin':put(fx,coin(),t,.16);put(fx,coin()*.7,t+.11,.12)
    elif q=='curtain':d=1.15;put(fx,F(nz(d),250,2600)*np.sin(np.pi*tt(d)/d)**1.5,t-.1,.17);[put(fx,met([(2100,.5),(3300,.4)],.12,40),t+.1*j,.07,.4-.1*j) for j in range(8)]
    elif q=='seats':[put(fx,F(nz(.04),300,1500)*np.exp(-tt(.04)*110),t+.045*j,.2,rg.uniform(-.6,.6)) for j in range(26)]
    elif q=='phone':[put(fx,(np.sin(2*np.pi*950*tt(.4))+np.sin(2*np.pi*1210*tt(.4)))*(.6+.4*np.sign(np.sin(2*np.pi*22*tt(.4))))*env(int(.4*SR),.01,.08),t+.55*j,.09,.3) for j in(0,1)]
    elif q=='rain':d=2.8;put(fx,F(nz(d),900,8000)*env(int(d*SR),.5,1.2),t,.1)
    elif q=='clap':d=2.2;y=np.zeros(int(d*SR));[y.__setitem__(slice(a,a+len(e)),y[a:a+len(e)]+e*rg.uniform(.3,1)) for a in rg.integers(0,int((d-.1)*SR),700) for e in [F(nz(.02),900,4200)*np.exp(-tt(.02)*190)]];put(fx,y*env(len(y),.15,1.3),t,.2)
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
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/real_laugh_{k%8+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n<=len(T['lines']) else D
    m=min(len(y),int((nx-q['end']-.1)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-21.8/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-5/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
