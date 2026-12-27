# sound for the returns desk: voice + soft shop lift music (own bossa nova tunes: guitar, bass, shaker, vibraphone) + bell, coins, scanner beep, till. A laugh after every joke. run in full/ (cbvenv)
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
# five little shop tunes: chords (bass + three notes) and a melody, eight eighth notes a bar, four bars
CH=dict(a=[(48,64,67,71),(45,60,64,67),(50,60,65,69),(43,59,65,69)],b=[(53,64,69,72),(52,62,67,71),(50,60,65,69),(48,62,64,67)],c=[(45,60,64,67),(50,60,66,69),(43,59,62,66),(48,59,64,67)],d=[(50,65,69,72),(43,59,65,71),(48,64,67,71),(45,61,64,67)],e=[(48,64,67,71),(49,64,67,70),(50,65,69,72),(43,59,65,69)])
ME=dict(a=[_,_,76,_,74,_,72,_,_,71,_,72,_,_,67,_,_,_,69,_,72,_,76,_,_,74,_,71,_,_,_,_],b=[76,_,_,72,_,_,69,_,74,_,_,71,_,_,67,_,72,_,_,69,_,_,65,_,67,_,_,_,64,_,_,_],c=[_,72,_,71,_,69,_,_,_,69,_,66,_,69,_,_,_,71,_,69,_,66,_,_,_,67,_,_,_,_,_,_],d=[77,_,_,_,76,_,74,_,_,_,71,_,_,_,_,_,76,_,_,_,74,_,72,_,_,_,69,_,_,_,_,_],e=[67,_,72,_,_,76,_,_,75,_,70,_,_,67,_,_,74,_,69,_,_,72,_,_,71,_,_,69,_,_,67,_])
KY='abceadbecabdaebcadebcad';TR=[0,2,0,-2,3,0,-3,2,0,-2,3,0,2,-3,0,2,-2,0,3,-3,-2,0,0]
PL=[(f's{i}',KY[i],132,TR[i]) for i in range(23)]
QUIET=[(end('s11',2)-.1,S0('s12')-.7),(at('s21.0')-.3,at('s21.0:Manchester')+.2),(at('s21.2:where')-.2,end('s21',2)+.4)]
GT=(0,3,6,10,12)  # bossa rhythm in sixteenths of two bars -> here eighth notes of two bars
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-3.0;B=60/bpm/2*1.0;n=0
    while a+n*B<b:
        t=a+n*B;c=[q+tr for q in CH[k][n//8%4]]
        if not any(x<=t<y for x,y in QUIET):
            if n%8 in(0,3,4,7): put(mus,bass(c[0]-(12 if c[0]>50 else 0)+(7 if n%8==3 else 0),.4),t,.5 if n%8 in(0,4) else .3)
            if n%16 in GT: [put(mus,pia(q,.6),t+.004*j,.3,-.25) for j,q in enumerate(c[1:])]
            m=ME[k][n%32]
            if m and n//32%3!=2: put(mus,vib(m+tr),t,.42,.25)
            put(mus,shk(),t,.10 if n%4==2 else .05,.3)
        n+=1
    c=CH[k][0]
    if i+1<len(PL): [put(mus,vib(q+tr,1.4),b+.03*j,.25) for j,q in enumerate(c[1:])]
[put(mus,vib(q,2.8),D-w,.5) for q,w in((60,2.9),(64,2.8),(67,2.7),(71,2.6),(76,2.4))]
def din(f,d,dec): t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*dec)+.25*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*dec*2))*np.exp(-t*dec)
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25);x=_x[0] if _x else 0
    if q=='bell':put(fx,din(1180,.9,5),t,.12);put(fx,din(940,1.1,4.5),t+.2,.12)
    elif q=='coins':
        n=int(max(2,min(26,round(x*.35))));[put(fx,din(rg.uniform(2700,4600),.12,34),t+j*1.1*x/89/n+j*.012,.07,rg.uniform(-.3,.3)) for j in range(n)]
    elif q=='beep':put(fx,np.sign(np.sin(2*np.pi*1560*tt(.08)))*env(int(.08*SR),.004,.01),t,.035,.35)
    elif q=='ching':put(fx,F(nz(.07),900,6000)*np.exp(-tt(.07)*60),t,.2,.35);put(fx,din(2350,.8,6.5),t+.07,.13,.35);put(fx,din(3140,.7,7),t+.1,.09,.35)
    elif q=='sign':put(fx,F(nz(.08),600,4800)*np.exp(-tt(.08)*70),t+.03,.2,p);put(fx,np.sin(2*np.pi*240*tt(.08))*np.exp(-tt(.08)*50),t+.03,.1,p)
    elif q=='print':
        for j in range(9):put(fx,F(nz(.035),1500,6500)*env(int(.035*SR),.003,.012),t+j*.048,.075,.35)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n<=len(T['lines']) else D
    m=min(len(y),int((nx-q['end']+.3)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-26/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
