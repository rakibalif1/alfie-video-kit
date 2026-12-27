# sound for the postman film: voice + a light postman tune (glockenspiel, recorder, ukulele, claps; own melody) + bicycle bell, parcels, paper flicks, postmarks. A laugh after every joke. run in full/ (cbvenv)
import json,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));SR=48000;D=T['dur'];N=int(D*SR);v,sr=sf.read('voice.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR,sr)[:N];v=np.pad(v,(0,N-len(v)));rg=np.random.default_rng(5)
def at(r):
    m=re.match(r'(s\d+)\.(\d+)(?::(\w+)(?:/(\d))?)?([+-][\d.]+)?$',r);l=[q for q in T['lines'] if q['scene']==m[1]][int(m[2])];t=l['start']
    if m[3]:
        cw=lambda w:re.sub('[^a-z0-9]','',w[1].lower());ex=[w[0] for w in l['words'] if cw(w)==m[3].lower()];ws=ex if ex and not m[4] else [w[0] for w in l['words'] if cw(w).startswith(m[3].lower())]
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
@memo
def rec(m,d):  # school recorder: soft, a little breath
    t=tt(d);f=hz(m)*(1+.0035*np.sin(2*np.pi*5.2*t)*np.clip(t*4-.6,0,1));p=2*np.pi*np.cumsum(f)/SR;r=np.random.default_rng(m)
    return (np.sin(p)+.10*np.sin(2*p)+.14*np.sin(3*p)+.03*np.sin(5*p)+.05*F(r.normal(size=len(t)),hz(m)*.8,min(hz(m)*2.6,18000)))*env(len(t),.03,.07)*.6
@memo
def uke(m):t=tt(.42);f=hz(m);return sum(g*np.sin(2*np.pi*f*h*t)*np.exp(-t*(8+h*3)) for h,g in((1,1),(2,.5),(3,.34),(4,.16),(6,.08)))*env(len(t),.002,.08)
@memo
def bas(m):t=tt(.5);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*4.2)*env(len(t),.006,.1)
clap=lambda:sum(np.pad(F(nz(.05),900,4200)*np.exp(-tt(.05)*70),(int(o*SR),int((.03-o)*SR)))[:int(.079*SR)] for o in(0,.011,.024))
# the postman's round: a light bicycle waltz-march in 4/4, own melody. chord = (bass, three notes); melody = 8 eighths a bar, 8 bars
W=dict(a=([(43,59,62,67),(40,59,64,67),(45,60,64,69),(38,57,62,66),(43,59,62,67),(36,60,64,67),(38,57,60,66),(43,59,62,67)],
 [74,_,71,74,79,_,78,_, 76,_,71,_,67,_,_,_, 72,_,69,72,76,_,74,_, 74,_,_,72,69,_,_,_, 74,_,71,74,79,_,81,_, 79,_,76,_,72,_,76,_, 74,_,72,_,69,_,66,_, 67,_,_,_,_,_,_,_]),
 b=([(40,59,64,67),(47,59,62,66),(36,60,64,67),(43,59,62,67),(45,60,64,69),(40,59,64,67),(45,61,64,69),(38,57,62,66)],
 [83,_,_,79,76,_,79,_, 78,_,_,74,71,_,_,_, 76,_,79,_,84,_,83,_, 79,_,_,_,74,_,_,_, 81,_,_,76,72,_,76,_, 79,_,_,76,71,_,_,_, 73,_,76,_,81,_,79,_, 78,_,_,_,74,_,72,_]),
 c=([(36,60,64,67),(38,57,62,66),(43,59,62,67),(40,59,64,67),(36,60,64,67),(38,57,60,66),(43,59,62,67),(43,59,62,67)],
 [84,_,83,84,79,_,_,_, 81,_,79,81,78,_,_,_, 79,_,78,79,74,_,71,_, 76,_,_,_,79,_,_,_, 84,_,83,84,79,_,76,_, 78,_,81,_,84,_,78,_, 79,_,74,_,71,_,74,_, 79,_,_,_,_,_,_,_]))
KY=['a','b','a','c','a','b','c','a','b','a','b','c','a','b','c','b','c','a'];TR=[0,0,2,-2,0,3,0,-2,2,0,-3,0,2,0,-2,0,2,0]
NS=len({l['scene'] for l in T['lines']})
QUIET=[(at('s10.0:Which')-.1,end('s10',0)+3.4),(at('s17.1')-.2,end('s17',1)+.2)]
for i in range(NS):
    s=f's{i}';a=.1 if i==0 else S0(s)-.4;b=(S0(f's{i+1}')-.8) if i+1<NS else D-3.0;tr=TR[i];ch,me=W[KY[i]];B=60/112/2;n=0
    while a+n*B<b:
        t=a+n*B+(.03 if n%2 else 0);c=[x+tr for x in ch[(n//8)%8]];p8=n%8
        if not any(x<=t<y for x,y in QUIET):
            if p8 in(0,4): put(mus,bas(c[0]+(7 if p8==4 else 0)),t,.6)
            if p8 in(2,3,6,7): [put(mus,uke(q),t+.008*j*(1 if p8%2==0 else -1)+.016,.2,-.3) for j,q in enumerate(c[1:])]
            if p8 in(2,6) and i>=11: put(mus,clap(),t,.05,.35)
            m=me[n%64];r2=n//64
            if m:
                if r2%2==1: put(mus,rec(m+tr-(12 if m+tr>84 else 0),.34),t,.30,.2)
                else: put(mus,cel(m+tr),t,.30,.25)
        n+=1
    if i+1<NS: [put(mus,uke(q+tr),b+.03*j,.4) for j,q in enumerate(ch[0][1:])]
[put(mus,uke(q),D-w,.6) for q,w in((48,2.9),(55,2.8),(60,2.7),(64,2.6))];[put(mus,cel(q),D-w,.4) for q,w in((72,2.4),(76,2.3),(79,2.2),(84,2.1))]
def bell(d):k=tt(d);am=.5+.5*np.sign(np.sin(2*np.pi*19*k));return sum(g*np.sin(2*np.pi*f*k) for f,g in((2090,1),(3310,.6),(4720,.35),(6150,.2)))*F(am,None,900,'low')*env(len(k),.01,.12)
scr=lambda d:F(nz(d),1800,7000)*(.4+.6*np.abs(np.sin(2*np.pi*11*tt(d))))*env(int(d*SR),.02,.06)
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25);x=_x[0] if _x else 0
    if q=='wall':  # a parcel lands, the postmark comes down, one ring of the bicycle bell
        k=tt(.3);thud=lambda f:np.sin(2*np.pi*(f-60*k)*k)*np.exp(-k*17)+.4*F(nz(.3),150,1500)*np.exp(-k*30);put(fx,thud(105),t+.05,.30);put(fx,thud(150),t+.42,.26,.2)
        for j,o in enumerate((.56,.66)):k=tt(.7);put(fx,sum(g*np.sin(2*np.pi*f*k)*np.exp(-k*d) for f,g,d in((2350,1,6),(4980,.5,9),(7600,.25,14))),t+o,.05,.3)
    elif q=='reg':  # letters dropped on a pile: paper flicks, x = how many
        n=int(min(46,12+x/6));L=1.0+x/250
        for j in range(n):k=tt(.03);put(fx,F(nz(.03),1800,7500)*np.exp(-k*120),t+j*L/n,.075,(j/n-.5)*.8)
        put(fx,cel(74+min(12,int(x/20))),t+L+.08,.10)
    elif q=='circle':put(fx,scr(.38),t,.10,.4)
    elif q=='stamp':k=tt(.28);put(fx,(np.sin(2*np.pi*(120-90*k)*k)*np.exp(-k*20)+.6*F(nz(.28),250,2600)*np.exp(-k*42)),t+.06,.34,p)
    elif q=='tick5':[put(fx,(np.sin(2*np.pi*(1100 if j%2 else 860)*tt(.06))*np.exp(-tt(.06)*70)),t+j*.62,.16) for j in range(5)];[put(fx,cel(m),t+3.1+.07*j,.16) for j,m in enumerate((74,79,83))]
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
