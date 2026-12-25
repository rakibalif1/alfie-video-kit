# sound for The Lost Property Office: voice + own tune ("Sneaky shelf": pizzicato, marimba, clarinet, brushes; every story gets its own colours) + cardboard, stamp, bell, gavel, rain, crowd, laughs.  python3 sound.py [music dB vs voice]
import json,sys,os,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
K='/home/user/alfie-video-kit/';sys.path.insert(0,K+'tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);rng=np.random.default_rng(9);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -27
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load(sys.argv[2] if len(sys.argv)>2 else 'voice.wav')[:N];mix=np.zeros((N,2));mix[:len(vo)]+=vo
def put(b,x,t,g,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)]
    if len(x): b[i:i+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
st=lambda y:np.stack([y,y],1);hz=lambda n:440*2**((n-69)/12);C={};tt=lambda d:np.arange(int(d*SR))/SR
def memo(f):
    def g(*a):
        k=(f.__name__,)+a
        if k not in C:C[k]=f(*a)
        return C[k]
    return g
def edge(y,a=.004,r=.03):
    n=int(a*SR);m=int(r*SR);y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
def band(y,lo,hi): return sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),y,axis=0)
@memo
def pizz(n,d=.45): t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t+h)/h**1.5*np.exp(-t*(9+3*h)) for h in range(1,8)),.002))
@memo
def mar(n,d=.7): t=tt(d);return st(edge(sum(a*np.sin(2*np.pi*hz(n)*r*t)*np.exp(-t*k) for r,a,k in((1,1,6),(3.93,.35,16),(9.3,.12,30))),.002))
@memo
def vib(n,d=1.6): t=tt(d);return st(edge(sum(a*np.sin(2*np.pi*hz(n)*r*t)*np.exp(-t*k) for r,a,k in((1,1,2.2),(4,.22,5),(10,.05,12)))*(1+.25*np.sin(2*np.pi*4.6*t))))
@memo
def bass(n,d=.6): t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.7*np.exp(-t*(4.5+2*h)) for h in range(1,6)),.006))
@memo
def clar(n,d): # odd harmonics, breath
    t=tt(d);v=1+.06*np.sin(2*np.pi*4.8*t)*np.clip(t/.3,0,1);ph=2*np.pi*hz(n)*(t+.0004*np.sin(2*np.pi*4.8*t)*np.clip(t/.3,0,1));return st(edge(sum(np.sin(h*ph)/h**1.35*(1 if h%2 else .18) for h in range(1,10))*v,.045,.08))
@memo
def tuba(n,d): t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.15*np.exp(-t*h*.6) for h in range(1,8)),.03,.09))
@memo
def acc(n,d): t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*x*h*t)/h for h in range(1,9) for x in(1,1.004))*.4,.04,.08))
@memo
def gtr(n,d=.5): t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.1*np.exp(-t*(6+1.6*h)) for h in range(1,10)),.002))
@memo
def tick(k): return st(np.random.default_rng(k).normal(size=int(.07*SR))*np.exp(-tt(.07)*60))
tick_=[st(band(np.random.default_rng(k).normal(size=int(.07*SR)),4500,11000)*np.exp(-tt(.07)*55)) for k in range(5)]
# original tune, D minor, 4/4 with swing: 16 bars of two halves. '-' holds, '.' rests; eighths
CH=[[50,53,57]]*2+[[55,58,62],[50,53,57],[46,50,53],[53,57,60],[52,55,58],[57,61,64]]+[[50,53,57]]*2+[[55,58,62],[53,57,60],[46,50,53],[52,55,58],[57,61,64],[50,53,57]]
M='''74 . 77 76 74 . 69 .|74 . 77 76 74 - . .|70 . 74 72 70 . 67 .|69 - - . 65 67 69 .|70 . 70 69 65 . 62 .|69 . 69 67 65 . 60 .|67 . 70 69 67 . 64 .|69 - 73 - 76 - . .
81 . 79 77 76 . 74 .|77 . 76 74 69 - . .|79 . 77 76 74 . 70 .|72 - 69 - 65 - . .|74 72 70 . 69 67 65 .|67 . 64 . 70 . 67 .|69 73 76 . 73 . 69 .|74 - - . . . 74 .'''.replace('\n','|').split('|');M=[b.split() for b in M]
MAJ=lambda n,on: n+(1 if on and (n%12 in(5,0,10)) else 0)   # same tune in a bright key for warm pages
# colours of the thirteen scenes: lead, second, speed, bright?, semitones
STY=[('mar','pizz',112,0,0),('clar','pizz',100,0,0),('acc','pizz',116,1,2),('tuba','mar',104,0,-2),('vib','pizz',118,0,3),('gtr','gtr',112,1,0),('clar','pizz',96,0,-3),('acc','mar',118,1,3),('mar','pizz',120,0,2),('clar','vib',100,1,0),('vib','pizz',106,1,2),('acc','pizz',114,1,0),('vib','pizz',98,1,-2)]
I=dict(mar=mar,pizz=pizz,vib=vib,gtr=gtr);L=T['lines'];sc={}
for l in L: sc.setdefault(l['scene'],[l['start'],0]);sc[l['scene']][1]=l['end']
m=np.zeros((N,2));ks=[int(k[1:]) for k in sc]
for j,k in enumerate(ks):
    a=sc[f's{k}'][0]-(.8 if j else -.1);b=sc[f's{ks[j+1]}'][0]-.9 if j+1<len(ks) else D-.3;le,se,bpm,mj,tr=STY[k];bt=60/bpm;bar=0;e8=lambda q:(q//2)*bt+(q%2)*bt*.62
    while a+bar*4*bt<b-.5:
        t=a+bar*4*bt;c=[MAJ(n,mj)+tr for n in CH[bar%16]];nb=(b-t)/bt;hu=lambda:rng.uniform(0,.009)
        for q,n in((0,c[0]-12),(2,c[2]-12 if c[2]-12<46 else c[2]-24)):
            if q<nb: put(m,bass(n),t+q*bt+hu(),.55)
        for q in(1,3):
            if q<nb: [put(m,I[se](n+12 if se!='gtr' else n),t+q*bt+hu()+.005*i,.15,(-.3,.1,.35)[i]) for i,n in enumerate(c)]
        for q in range(8):
            if e8(q)/bt<nb: put(m,tick_[(q+bar)%5],t+e8(q),.045 if q%4==2 else .018,.2)
        rest=(bar//8)%3==2   # the tune takes a break every third part
        if not rest:
            ev=[(q,x) for q,x in enumerate(M[bar%16])];i=0
            while i<8:
                x=ev[i][1]
                if x not in '.-':
                    h=i+1
                    while h<8 and ev[h][1]=='-':h+=1
                    d=e8(h)-e8(i) if h<8 else 4*bt-e8(i);n=MAJ(int(x),mj)+tr;w=t+e8(i)+hu()
                    if e8(i)/bt<nb:
                        if le=='clar': put(m,clar(n-12 if n>79 else n,round(d*.95,3)),w,.085,.1)
                        elif le=='acc': put(m,acc(n,round(d*.9,3)),w,.06,-.1)
                        elif le=='tuba': put(m,tuba(n-24,round(d*.9,3)),w,.16);put(m,mar(n),w,.08,.2)
                        else: put(m,I[le](n if le!='vib' else n),w,.2,.1)
                i+=1
        bar+=1
rms=lambda x:np.sqrt((x**2).mean());vr=rms(vo[np.abs(vo).max(1)>.02]);m*=vr/rms(m)*10**(MUS/20)
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.35*np.clip(np.interp(np.arange(N),np.arange(len(e))*480,e)/.12,0,1);fo=np.ones(N);fo[-int(2.2*SR):]=np.linspace(1,0,int(2.2*SR));mix+=m*(dk*fo)[:,None]
nm=lambda x:x/np.sqrt((x**2).mean());S={n:load(K+f'projects/studio_kit/sound/{n}.wav') for n in('whoosh','pop','paper-tap')}
def noise(d,lo,hi,s): return band(np.random.default_rng(int(s)).normal(size=(int(d*SR),2)),lo,hi)
def card(k): # a cardboard lid slides over: scrape + flap
    d=.62;t=tt(d);x=noise(d,300,3800,k)*(np.clip(t/.12,0,1)*np.exp(-np.clip(t-.3,0,9)*9)*(.6+.4*np.interp(t,np.linspace(0,d,40),np.random.default_rng(k).random(40))))[:,None];x/=np.abs(x).max();f=st(np.sin(2*np.pi*120*tt(.16))*np.exp(-tt(.16)*30));i=int(.4*SR);x[i:i+len(f)]+=f*.7;return x
def thud(k,f=150): t=tt(.14);return st(edge(np.sin(2*np.pi*f*(1+.02*(k%4))*t*np.exp(-t*2))*np.exp(-t*34)))+noise(.14,500,2500,k)*.25*np.exp(-t*60)[:,None]
def ding(f=2093,d=1.6): t=tt(d);return st(edge(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((1,1,3),(2.01,.4,5),(3.9,.2,9))),.002))
last=-9
for t,s in Q['place']:
    if t>1: put(mix,card(int(t*7)),t-.24,vr*.55)
for t in Q['obj']: put(mix,ding(),t,vr*.16);put(mix,thud(3),t+.9,vr*.5)
for t,x,n,w in sorted(Q['item']):
    if t<0 or t-last<.1: continue
    put(mix,thud(int(t*10),170) if w=='drop' else S['pop'],t+(.3 if w=='drop' else .05),vr*.45 if w=='drop' else .07,max(-.4,min(.4,x/9)));last=t
for t in Q['photo']: put(mix,S['paper-tap'],t+.08,.22)
for t in Q['card']: put(mix,S['pop'],t,.11)
for t in Q['conf']: put(mix,S['pop'],t,.2)
for t in Q['fly']:
    for i in range(6): put(mix,nm(noise(.16,200,1300,i)*np.sin(np.pi*tt(.16)/.16)[:,None]),t+.2+i*.27,vr*.12)
def crowd(d,k,lo=350,hi=2300): x=noise(d,lo,hi,k);t=tt(d);return nm(x*(np.clip(t/.3,0,1)*np.exp(-np.clip(t-d*.4,0,9)*2.6)*(.8+.2*np.sin(2*np.pi*7*t)))[:,None])
for t,a,d,n in Q['act']:
    if a=='cheer': put(mix,crowd(min(2.2,max(1.2,d)),int(t)),t,vr*.06)
    if a=='hit':
        for i in range(2): put(mix,thud(i,230),t+.32+i*.62,vr*1.0)
    if a=='sad': put(mix,crowd(1.2,int(t),180,700),t,vr*.045)
    if a=='shake':
        for i in range(5): put(mix,nm(noise(.2,1200,5000,i)*np.sin(np.pi*tt(.2)/.2)[:,None]),t+i*.42,vr*.05)
for t,d,n in Q['walk']:
    if n=='train':
        for i in range(12): put(mix,thud(i,300 if i%2 else 260),t+.1+i*.17+(i//2)*.13,vr*.16)
    elif n=='bus': x=noise(d,60,260,3);put(mix,nm(x*(np.sin(np.pi*tt(d)/d))[:len(x),None]),t,vr*.10)
    elif n in('person','team'):
        for i in range(int(d/.27)): put(mix,thud(i,210),t+i*.27,vr*.12)
for i,(a,b,w) in enumerate(Q['mood']):
    if not w: continue
    d=b-a;x=noise(d,*{'rain':(1400,9000),'snow':(220,800),'fog':(120,500)}[w],i);t=tt(d)[:len(x)];x=x*(np.minimum(np.clip(t/.6,0,1),np.clip((d-t)/.6,0,1))*(1 if w=='rain' else .6+.4*np.sin(t*1.1)))[:,None];put(mix,nm(x),a,vr*(.035 if w=='rain' else .03))
J=[i for i,l in enumerate(L) if l['joke']]
for k,i in enumerate(J):
    nx=L[i+1]['start'] if i+1<len(L) else D;d=min(1.9 if k%3 else 2.2,nx-L[i]['end']-.05)
    if d<.5: print('no room for laugh',i,round(d,2));continue
    x=make_laugh(d,k+51);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);put(mix,st(nm(x)),L[i]['end']+.08,vr*10**(-13.5/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');sf.write('music.wav',m.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'laughs',len(J),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
