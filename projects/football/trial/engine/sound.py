# sound for the football court: voice + sneaky pizzicato strings and a bassoon (own tunes) + gavel, stamps, typewriter, a murmuring crowd. A laugh after every joke. run in full/ (cbvenv)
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
# five travelling tunes (vibraphone, upright bass, brushes that sound like a slow train)
CH=dict(a=[(45,60,64,69),(40,59,64,68),(45,60,64,69),(38,57,62,65)],b=[(38,57,62,65),(45,57,60,64),(40,56,59,64),(45,57,60,64)],c=[(41,57,60,65),(43,59,62,67),(40,59,64,68),(45,60,64,69)],d=[(45,57,60,64),(41,57,60,65),(38,57,62,65),(40,56,59,62)],e=[(36,55,60,64),(43,55,59,65),(45,57,60,64),(40,56,59,64)])
ME=dict(a=[69,_,72,_,76,_,72,_,68,_,71,_,76,_,_,_,69,_,72,_,77,76,75,76,74,_,_,_,69,_,_,_],b=[74,_,_,77,_,_,81,_,76,_,_,72,_,_,69,_,71,_,68,_,71,_,76,_,72,_,_,_,69,_,_,_],c=[72,71,72,_,77,_,_,_,74,73,74,_,79,_,_,_,71,70,71,_,76,_,80,_,81,_,76,_,69,_,_,_],
 d=[76,_,_,_,_,_,72,_,69,_,_,_,_,_,_,_,74,_,_,_,77,_,_,_,76,_,_,_,68,_,_,_],e=[79,_,76,_,72,_,76,_,77,_,74,_,71,_,_,_,72,_,76,_,81,_,_,_,80,_,76,_,71,_,_,_])
KY='abceabcdabecbacebacdbae';TR=[0,2,0,-2,3,0,-3,2,0,-2,3,0,2,-3,0,2,-2,0,3,-3,-2,0,0]
PL=[(f's{i}',KY[i],96 if KY[i]!='d' else 84,TR[i]) for i in range(23)]
QUIET=[(at('s20.5'),end('s20',5)+.3),(at('s21.0')-.3,end('s21',0)+.4),(at('s0.1:hates'),end('s0',1)+.9)]
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-3.0;B=60/bpm/2;n=0;slow=k in 'de'
    while a+n*B<b:
        t=a+n*B;c=[q+tr for q in CH[k][n//8%4]];sw=t+(.05 if n%2 and not slow else 0)
        if not any(x<=t<y for x,y in QUIET):
            if n%4==0: put(mus,pia(c[0],1),t,.7,-.2);put(mus,pia(c[0]+12,.8),t,.3,-.2);put(mus,bas(c[0]-(0 if c[0]<41 else 12),.5),t,.35)
            if n%4==2: [put(mus,pia(q,.5,.75),t,.26,-.1) for q in c[1:]]
            m=ME[k][n%32]
            if m and not(n//32%3==2 and not slow): put(mus,pia(m+tr,.7),sw,.5,.25);put(mus,pia(m+12+tr,.5,.7),sw,.15,.25)
            if not slow: put(mus,brush(),sw,.15 if n%4==2 else .06)
        n+=1
    c=CH[k][0]
    if i+1<len(PL): [put(mus,pia(q+tr,1.6),b+.02*j,.4) for j,q in enumerate((c[0],c[2],c[3]))]
[put(mus,pia(q,2.8),D-w,.7) for q,w in((41,2.9),(53,2.9),(57,2.8),(60,2.7),(65,2.6))]
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25)
    x=_x[0] if _x else 0
    if q=='type':
        for j in range(int(x)): u=t+j*.042;put(fx,F(nz(.03),900,5200)*np.exp(-tt(.03)*150),u,rg.uniform(.10,.17),rg.uniform(-.1,.1))
        put(fx,np.sin(2*np.pi*2300*tt(.7))*np.exp(-tt(.7)*7),t+x*.042+.08,.05)
    elif q=='thud':put(fx,np.sin(2*np.pi*(52+40*np.exp(-tt(.5)*22))*tt(.5))*np.exp(-tt(.5)*8),t,.32)
    elif q in('gavel','stamp'):
        g=.42 if q=='gavel' else .3;k=tt(.28);put(fx,(np.sin(2*np.pi*205*k)*np.exp(-k*32)+.6*np.sin(2*np.pi*520*k)*np.exp(-k*55)+.7*F(nz(.28),250,3200)*np.exp(-k*70)),t,g)
    elif q=='crowd':put(fx,crowd(2.0,.35,1.0),t-.1,.03+.0028*x)
    elif q=='sign':put(fx,F(nz(.09),500,4200)*np.exp(-tt(.09)*60),t+.05,.24,p);put(fx,np.sin(2*np.pi*310*tt(.09))*np.exp(-tt(.09)*45),t+.05,.10,p)
    elif q=='print':put(fx,F(nz(.3),700,6500)*env(int(.3*SR),.1,.15),t-.05,.13,p)
    elif q=='pen':put(fx,F(nz(.38),1800,6500)*env(int(.38*SR),.04,.1)*(.6+.4*np.sin(tt(.38)*70)),t,.10,.2)
J=[i+2 for i,l in enumerate(json.load(open('episode.json'))['lines']) if l['joke']]
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start'] if n<=len(T['lines']) else D
    m=min(len(y),int((nx-q['end']+.3)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-26/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
