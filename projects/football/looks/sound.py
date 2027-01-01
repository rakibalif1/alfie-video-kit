# sound.py LOOK : own music for each look + small sounds from cues.json -> LOOK/mix.wav (cbvenv)
import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,lfilter
k=sys.argv[1];R='/home/user/looks/'+k+'/';T=json.load(open(R+'tl.json'));Q=json.load(open(R+'cues.json'));SR=48000;v,sr=sf.read(R+'voice.wav');v=resample_poly(v,SR,sr);N=len(v);D=N/SR;rg=np.random.default_rng(5)
mus=np.zeros((N,2));fx=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR;nz=lambda d:rg.normal(size=int(d*SR));hz=lambda m:440*2**((m-69)/12)
F=lambda y,a,b,kd='band':sosfilt(butter(2,[a/(SR/2),b/(SR/2)] if kd=='band' else (a or b)/(SR/2),kd,output='sos'),y)
def env(n,a,r):e=np.ones(n);a=max(1,int(a*SR));r=min(int(r*SR),n);e[:a]=np.linspace(0,1,a);e[-r:]*=np.linspace(1,0,r);return e
def put(b,x,t,g,p=0.):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
def mar(m,d=.9):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*6)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*env(len(t),.002,.05)
def pia(m,d=1.2,b=1.,det=.0):
    t=tt(d);f=hz(m);y=0
    for q in(1-det,1+det):
        for h in range(1,9):y=y+np.sin(2*np.pi*f*q*h*np.sqrt(1+.0004*h*h)*t+h)*np.exp(-t*(1.6+.9*h)*(1+f/900))*b**(h-1)/h**1.15
    return (y+.25*F(nz(d),400,2500)*np.exp(-t*90))*env(len(t),.003,.08)
def rho(m,d=2.4):t=tt(d);f=hz(m);return np.sin(2*np.pi*f*t+1.1*np.exp(-t*3)*np.sin(2*np.pi*f*2*t))*np.exp(-t*1.3)*env(len(t),.006,.4)
def bas(m,d=.5,g=0):t=tt(d);f=hz(m);y=np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.2*np.sin(6*np.pi*f*t);y=np.tanh(y*(1+g*4))/(1+g*.6);return y*np.exp(-t*(3 if not g else 1.6))*env(len(t),.004,.05)
kick=lambda:(np.sin(2*np.pi*(48*tt(.3)+(90/32)*(1-np.exp(-tt(.3)*32))))*np.exp(-tt(.3)*11));hat=lambda d=.05:F(nz(d),7000,15000)*np.exp(-tt(d)*70);brush=lambda:F(nz(.16),1800,8000)*np.exp(-tt(.16)*18);snap=lambda:F(nz(.12),1100,3600)*np.exp(-tt(.12)*45)
stop=T['lines'][3]['words'][-7][0]-.15   # music stops for the punchline "The club that had moved away"
back=T['lines'][3]['end']+.05
def loop(beat,bars,fn):
    n=0
    while n*beat<D:
        fn(n,n*beat);n+=1
if k=='album':
    B=60/112/2;C=[(60,64,67,72),(57,60,64,69),(65,69,72,77),(67,71,74,79)];P=[0,2,1,3,2,1,3,2]
    def f(n,t):
        c=C[n//16%4];put(mus,mar(c[P[n%8]]+(12 if n%16 in(3,11) else 0)),t,.5 if n%2 else .75,(-.3,.3)[n%2])
        if n%4==0:put(mus,bas(c[0]-24,.45),t,.6)
        if n%4==2:put(mus,snap(),t,.35,.2)
        put(mus,hat(),t,.10 if n%2 else .05,-.2)
    loop(B,0,f)
elif k=='paper':
    B=60/108/2;C=[(41,57,60,65),(38,57,60,66),(43,58,62,65),(36,58,60,64)];ME=[72,None,69,72,None,69,74,72,69,None,66,69,None,72,74,None,70,None,67,70,None,74,77,74,72,70,67,None,64,None,67,None]
    def f(n,t):
        c=C[n//8%4];sw=t+(.05 if n%2 else 0)
        if n%4==0:put(mus,pia(c[0],1,.8,.0012),t,.8,-.2);put(mus,pia(c[0]+12,.8,.8,.0012),t,.35,-.2)
        if n%4==2:[put(mus,pia(q,.5,.75,.0012),t,.28,-.1) for q in c[1:]]
        m=ME[n%32]
        if m:put(mus,pia(m,.7,.8,.0014),sw,.55,.25);put(mus,pia(m+12,.5,.7,.0014),sw,.18,.25)
        put(mus,brush(),sw,.16 if n%4==2 else .07)
    loop(B,0,f)
elif k=='slides':
    B=60/74/2;C=[(45,57,60,64,71),(41,57,60,64,67),(48,55,59,64,67),(43,55,59,62,69)]
    def f(n,t):
        c=C[n//8%4]
        if n%8==0:put(mus,rho(c[0]-0,3),t,.6);[put(mus,rho(q,3),t+.02*i,.3,(-.3,.3)[i%2]) for i,q in enumerate(c[1:])]
        if n%8 in(3,5,6):put(mus,rho(c[(n%8)%4+1]+12,1.6),t,.3,.3)
    loop(B,0,f)
else:
    B=60/104/4;RF=[40,None,None,40,None,None,43,None,40,None,None,38,None,None,35,38]
    def f(n,t):
        q=n%16;m=RF[q]
        if m:put(mus,bas(m,.32,1),t,.55)
        if q in(0,6,8,14)[:3]:put(mus,kick(),t,1.)
        if q in(4,12):put(mus,F(nz(.2),900,6000)*np.exp(-tt(.2)*22),t,.5)
        put(mus,hat(),t,.22 if q%4==2 else .10,.15)
        if n%64>=32 and q in(0,3,6):put(mus,pia(64+(0,3,7)[q//3],.35,.85,.002),t,.25,.3)
    loop(B,0,f)
i=int(stop*SR);j=int(back*SR);g=np.ones(N);r=int(.12*SR);g[i-r:i]=np.linspace(1,0,r);g[i:j]=0;g[j:min(N,j+r)]=np.linspace(0,1,r)[:max(0,min(N,j+r)-j)];mus*=g[:,None]
for q,t in Q:
    p=rg.uniform(-.25,.25)
    if q=='slap':put(fx,F(nz(.14),250,3800)*np.exp(-tt(.14)*42),t,.55,p);put(fx,kick()[:int(.14*SR)],t,.25)
    elif q=='slapbig':put(fx,F(nz(.2),200,5000)*np.exp(-tt(.2)*30),t,.7,p);put(fx,kick(),t,.45);[put(fx,mar(96+z,.6),t+.05*z/4,.05) for z in(0,4,7,12)]
    elif q=='paper':put(fx,F(nz(.45),700,6500)*env(int(.45*SR),.2,.2)*(.5+.5*np.abs(np.sin(tt(.45)*60))),t-.4,.22,p);put(fx,F(nz(.18),150,1800)*np.exp(-tt(.18)*28),t,.5)
    elif q=='pen':put(fx,F(nz(.38),1800,6500)*env(int(.38*SR),.04,.1)*(.6+.4*np.sin(tt(.38)*70)),t,.13,.2)
    elif q=='write':put(fx,F(nz(.4),2500,8000)*env(int(.4*SR),.05,.12)*(.5+.5*np.abs(np.sin(tt(.4)*38))),t,.07,.1)
    elif q=='whoosh':put(fx,F(nz(.55),200,1500)*env(int(.55*SR),.3,.25),t-.05,.13)
    elif q=='clunk':
        for d,a in((-.06,.45),(.05,.8)):put(fx,F(nz(.09),300,2600)*np.exp(-tt(.09)*70),t+d,a);put(fx,np.sin(2*np.pi*150*tt(.09))*np.exp(-tt(.09)*50),t+d,a*.5)
    elif q=='hit':put(fx,kick(),t,.5);put(fx,F(nz(.12),900,7000)*np.exp(-tt(.12)*40),t,.22)
if k=='slides':h=F(nz(D),90,420);put(fx,h,0,.012);w=np.zeros(N)
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-21/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.6
mx=np.stack([v,v],1)+mus+fx;mx*=min(1,.9/np.abs(mx).max());mx[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None];sf.write(R+'mix.wav',mx,SR);print(k,'music',round(20*np.log10(rms(mus)/V),1),'fx peak/voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
