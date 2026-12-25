# film sound: voice + "fireside waltz" (pub scenes get a tired pub piano, church scenes an organ) + paper sounds, whistle, dog, bells, laughs.  python3 sound.py [music dB vs voice]
import json,sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
K='/home/user/alfie-video-kit/';sys.path.insert(0,K+'tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);rng=np.random.default_rng(5);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -25
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load(sys.argv[2] if len(sys.argv)>2 else 'voice.wav')[:N];mix=np.zeros((N,2));mix[:len(vo)]+=vo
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
tt=lambda d:np.arange(int(d*SR))/SR
def edge(y,a=.004,r=.03):
    n=int(a*SR);m=int(r*SR);y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
@memo
def piano(n,d=.9): # slightly out of tune, like in a pub
    t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*x*h*t+h)/h**1.25*np.exp(-t*(2.6+1.5*h)) for h in range(1,8) for x in(1,1.0042))*.5))
@memo
def pluck(n,d=.6):
    t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.3*np.exp(-t*(5+2.4*h)) for h in range(1,8))))
@memo
def bass(n,d=.7):
    t=tt(d);return st(edge(sum(np.sin(2*np.pi*hz(n)*h*t)/h**1.9*np.exp(-t*(3.4+2*h)) for h in range(1,5)),.008))
@memo
def reed(n,d): # concertina
    t=tt(d);v=1+.10*np.sin(2*np.pi*5.2*t);return st(edge(sum(np.sin(2*np.pi*hz(n)*x*h*t)/h for h in range(1,9) for x in(1,1.0025))*.35*v,.05,.09))
@memo
def organ(n,d):
    t=tt(d);return st(edge(sum(a*np.sin(2*np.pi*hz(n)*h*t+h) for h,a in((.5,.5),(1,1),(2,.6),(3,.25),(4,.3))),.12,.25))
@memo
def whis(n,d):
    t=tt(d);v=.006*np.sin(2*np.pi*5.5*t)*np.clip(t/.15,0,1);return st(edge(np.sin(2*np.pi*hz(n)*(t+v*.05))+.12*np.sin(4*np.pi*hz(n)*t),.03,.06))
@memo
def brush(k):
    n=np.random.default_rng(k).normal(size=int(.09*SR))*np.exp(-tt(.09)*42);return st(sosfilt(butter(2,[2500/(SR/2),9000/(SR/2)],'band',output='sos'),n))
@memo
def cel(n,d): # music box
    t=tt(d+.5);return st(edge(sum(a*np.sin(2*np.pi*hz(n)*h*t)*np.exp(-t*k) for h,a,k in((1,1,3.2),(4,.28,7),(9.2,.07,16)))))
@memo
def sleigh(k):
    n=np.random.default_rng(k).normal(size=int(.16*SR));t=tt(.16);y=sosfilt(butter(2,[5200/(SR/2),11000/(SR/2)],'band',output='sos'),n);return st(edge(y*(np.exp(-t*30)+.6*np.exp(-np.abs(t-.055)*70)),.002,.03))
def bell(f=520,d=3.2): t=tt(d);return st(edge(sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((.5,.5,.9),(1,1,1.3),(1.19,.6,1.7),(1.5,.4,2),(2,.5,2.4),(2.74,.25,4)))))
# original tune, G major waltz: 16 bars, 3 beats each. None = rest, '-' = hold
CH=[[55,59,62],[55,59,62],[60,64,67],[55,59,62],[52,55,59],[57,60,64],[50,54,57],[50,54,60],[55,59,62],[55,59,62],[60,64,67],[59,62,67],[60,64,67],[55,59,62],[50,54,60],[55,59,62]]
M='74 79 78|79 - 74|76 72 76|74 - -|71 74 79|76 - 72|69 74 72|71 69 -|74 79 78|79 - 83|84 83 81|83 79 -|76 81 79|78 74 71|72 69 66|67 - -'
M=[b.split() for b in M.split('|')]
# old carols, free for everybody: 'We Wish You a Merry Christmas' and 'Silent Night' (1818). a,b = two half beats
TUNES={'tune':(M,CH,112),'soft':(M,CH,112),'minor':(M,CH,112),
'wish':([b.split() for b in '79 79,81 79,78|76 76 76|81 81,83 81,79|78 74 74|83 83,84 83,81|79 76 74,74|76 81 78|79 - 74|79 79 79|78 - 78|79 78 76|74 - 81|83 81,81 79,79|86 74 74,74|76 81 78|79 - 74'.split('|')],[[55,59,62],[60,64,67],[57,61,64],[50,54,57],[59,63,66],[52,55,59],[50,54,60],[55,59,62],[55,59,62],[50,54,57],[57,60,64],[50,54,57],[55,59,62],[55,59,62],[50,54,60],[55,59,62]],138),
'silent':([b.split() for b in '74 -,76 74|71 - -|74 -,76 74|71 - -|81 - 81|78 - -|79 - 79|74 - -|76 - 76|79 -,78 76|74 -,76 74|71 - -|76 - 76|79 -,78 76|74 -,76 74|71 - -|81 - 81|84 -,81 78|79 - -|83 - -|79 74 71|74 -,72 69|67 - -|67 - -'.split('|')],[[55,59,62]]*4+[[50,54,57]]*2+[[55,59,62]]*2+[[60,64,67]]*2+[[55,59,62]]*2+[[60,64,67]]*2+[[55,59,62]]*2+[[50,54,60]]*2+[[55,59,62]]*3+[[50,54,60]]+[[55,59,62]]*2,84)}
MI=[[52,55,59],[52,55,59],[57,60,64],[52,55,59],[48,52,55],[57,60,64],[47,51,54],[47,51,57]] # e minor, for the serious pages
L=T['lines'];sc={}
for l in L: sc.setdefault(l['scene'],[l['start'],0]);sc[l['scene']][1]=l['end']
P='bass pluck';STY={0:('tune',P+' reed brush'),1:('soft',P),2:('tune',P+' whis'),3:('tune','bass piano brush reed'),4:('tune','bass piano brush'),5:('soft','organ pluck'),6:('minor',P),7:('tune',P+' reed'),8:('tune','bass piano brush'),9:('soft','bass piano pluck'),10:('tune','bass piano brush reed'),11:('tune',P+' whis'),12:('soft','organ pluck'),13:('tune',P+' whis'),14:('soft','organ pluck'),15:('tune',P+' reed brush'),16:('soft','organ pluck bass'),17:('minor',P+' reed'),18:('tune','organ pluck bass'),19:('tune','bass piano pluck'),20:('minor','organ pluck'),21:('tune','bass piano brush reed whis')}
import os
if os.path.exists('style.json'): STY={int(k):v for k,v in json.load(open('style.json')).items()}
m=np.zeros((N,2));ks=[int(k[1:]) for k in sc]
for j,k in enumerate(ks):
    a=sc[f's{k}'][0]-(.9 if j else .1);b=sc[f's{ks[j+1]}'][0]-1.0 if j+1<len(ks) else D-.4;sty,la=STY[k];M,CH,bpm=TUNES[sty];bt=60/bpm;la=la.split();bar=0;tr=[0,0,2,0,-2,0,0,3][k%8] if sty!='minor' else 0
    while a+bar*3*bt<b-.6:
        t=a+bar*3*bt;c=[n+tr for n in(MI[bar%8] if sty=='minor' else CH[bar%len(CH)])];hu=lambda:rng.uniform(0,.008);nb=min(3,(b-t)/bt)
        if 'bass' in la: put(m,bass((c[0] if bar%2==0 else c[2]-12)-12 if c[0]>50 else c[0]-12+12*(bar%2==0)),t+hu(),.55)
        inst=piano if 'piano' in la else pluck
        if 'piano' in la or 'pluck' in la:
            for q in(1,2):
                if q<nb: [put(m,inst(n),t+q*bt+hu()+.006*i,.13,(-.25,.1,.3)[i]) for i,n in enumerate(c)]
        if 'organ' in la: [put(m,organ(n,3*bt+.2),t,.06) for n in c]
        if 'brush' in la: [put(m,brush(q+bar%3),t+q*bt,.05 if q else .025,.15) for q in range(3)]
        if 'sleigh' in la: [put(m,sleigh(q+bar%4),t+q*bt+h*bt/2,(.10 if q+h==0 else .05),.2) for q in range(3) for h in(0,1) if q<nb]
        if sty=='tune' and (bar//16)%2==0 or (sty=='soft' and bar%8>=4) or sty in('wish','silent'):
            ev=[];[ev.append([q+h/2,x]) for q,b in enumerate(M[bar%len(M)]) for h,x in enumerate(b.split(','))]
            ev=[e for e in ev if e[1]!='-']
            for e,(q,x) in enumerate(ev):
                d=(ev[e+1][0] if e+1<len(ev) else 3)-q;n=int(x)+tr
                if q<nb:
                    if 'cel' in la: put(m,cel(n+12,d*bt),t+q*bt+hu(),.15,.1)
                    if 'whis' in la: put(m,whis(n+12,d*bt*.95),t+q*bt,.055,-.15)
                    elif 'reed' in la: put(m,reed(n,d*bt*.95),t+q*bt,.045,.2)
                    elif 'cel' not in la: put(m,inst(n+(12 if inst is pluck else 0),.9),t+q*bt+hu(),.17)
        bar+=1
rms=lambda x:np.sqrt((x**2).mean());vr=rms(vo[np.abs(vo).max(1)>.02]);m*=vr/rms(m)*10**(MUS/20)
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.35*np.clip(np.interp(np.arange(N),np.arange(len(e))*480,e)/.12,0,1);fo=np.ones(N);fo[-int(2.5*SR):]=np.linspace(1,0,int(2.5*SR));mix+=m*(dk*fo)[:,None]
S={n:load(K+f'projects/studio_kit/sound/{n}.wav') for n in('whoosh','pop','paper-tap')}
nm=lambda x:x/np.sqrt((x**2).mean())
def noise(d,lo,hi,seed): return sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),np.random.default_rng(seed).normal(size=(int(d*SR),2)),axis=0)
def turn(k): # a big paper page: rustle, sweep, soft landing
    d=1.0;x=noise(d,700,7500,k);t=tt(d);e=np.clip(t/.25,0,1)*np.exp(-np.clip(t-.45,0,9)*7)*(.55+.45*np.interp(t,np.linspace(0,1,26),np.random.default_rng(k+9).random(26)));y=x*e[:,None];y=y/np.abs(y).max();th=np.sin(2*np.pi*92*tt(.18))*np.exp(-tt(.18)*26);i=int(.80*SR);y[i:i+len(th)]+=st(th)[:len(y)-i]*.5;return y
for k,t in enumerate(Q['page']):
    if t>1: put(mix,turn(k),t-.02,vr*1.05)
last=-9
for t,x,h,n in sorted(Q['item']):
    if t<0 or t-last<.12: continue
    put(mix,S['paper-tap'],t+.2,.10+.02*h/4,max(-.4,min(.4,x/9)));last=t
for t,x in Q['print']: put(mix,S['whoosh'],t-.05,.085);put(mix,S['paper-tap'],t+.36,.2)
for t in Q['card']: put(mix,S['pop'],t,.12)
def whistle(d=.55): t=tt(d);f=2350+90*np.sign(np.sin(2*np.pi*34*t));return st(edge(np.sin(2*np.pi*np.cumsum(f)/SR)*(.7+.3*np.sin(2*np.pi*34*t)),.01,.08))
for t in Q['stop']+Q['yellow']: put(mix,whistle(),t-.62,vr*.34)
for t,k in Q['goal']:
    if k=='C': put(mix,bell(),t+.1,vr*.32)
    else:
        for i,(a,f) in enumerate(((0,2300),(.05,2950),(.5,2500))): put(mix,st(edge(sum(np.sin(2*np.pi*f*r*tt(.6))*np.exp(-tt(.6)*k2) for r,k2 in((1,9),(2.3,16),(3.1,22))))),t+.1+a,vr*.13)
def bark(p=1.,k=0): # small dog
    d=.17;t=tt(d);f=(430+520*np.exp(-t*22)*np.clip(t/.02,0,1))*p;ph=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(h*ph)/h**.8 for h in range(1,12))+.6*noise(d,500,4000,k)[:,0]*3;return st(edge(sosfilt(butter(2,[380/(SR/2),3200/(SR/2)],'band',output='sos'),y)*np.exp(-t*9),.006,.03))
for t,a,n,x in Q['act']:
    if a=='bite':
        put(mix,nm(bark(1,1)),t-.02,vr*.45);put(mix,nm(bark(1.12,2)),t+.26,vr*.4)
    if a=='hit':
        kn=lambda:st(edge(sum(np.sin(2*np.pi*f*tt(.16))*np.exp(-tt(.16)*k3) for f,k3 in((210,30),(480,45),(1130,70)))))
        for i in range(3): put(mix,kn(),t+.15+1.1*i,vr*.8)
    if a=='fall': put(mix,S['paper-tap'],t+.5,.3)
    if a=='cheer':
        c=noise(1.6,350,2200,int(t));c*=(np.clip(tt(1.6)/.3,0,1)*np.exp(-np.clip(tt(1.6)-.6,0,9)*2.4)*(.8+.2*np.sin(2*np.pi*7*tt(1.6))))[:,None];put(mix,nm(c),t,vr*.055)
for t,d,n,k in Q['mv']:
    if k=='loco':
        for i in range(9): put(mix,nm(noise(.13,300,2600,i)*np.exp(-tt(.13)*22)[:,None]),t+.05+i*.21,vr*.12*(1-i*.05))
        w=tt(.9);put(mix,st(edge(sum(np.sin(2*np.pi*f*w) for f in(554,659,831)),.05,.25)),t+.1,vr*.10)
    if n=='kn':
        for i in range(8): put(mix,st(edge(np.sin(2*np.pi*(190 if i%2 else 240)*tt(.07))*np.exp(-tt(.07)*60))),t+i*.2,vr*.5)
for k,(f,a,b) in enumerate(Q['fx']):
    if f=='confetti': put(mix,S['pop'],a,.2)
    if f=='snow' or f=='leaves':
        d=min(b-a,12);x=noise(d,250,900,k);t=tt(d)[:len(x)];x*=(np.minimum(np.clip(t/1.2,0,1),np.clip((d-t)/1.2,0,1))*(.6+.4*np.sin(t*1.1)))[:,None];put(mix,nm(x),a,vr*.03)
J=[i for i,l in enumerate(L) if l['joke']]
for k,i in enumerate(J):
    nx=L[i+1]['start'] if i+1<len(L) else D;d=min(1.9 if k%3 else 2.2,nx-L[i]['end']-.05)
    x=make_laugh(d,k+21);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);put(mix,st(nm(x)),L[i]['end']+.08,vr*10**(-13.5/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');sf.write('music.wav',m.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'laughs',len(J),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
