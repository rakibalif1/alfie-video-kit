# sound for the pixel game: voice + own chip music (two pulse voices, triangle bass, noise drums; every chapter has its own key, speed and colour) + game sounds + laughs.  python3 sound.py [music dB vs voice]
import json,sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
K='/home/user/alfie-video-kit/';sys.path.insert(0,K+'tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);rng=np.random.default_rng(5);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -27
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
vo=load(sys.argv[2] if len(sys.argv)>2 else 'voice.wav')[:N];mix=np.zeros((N,2));mix[:len(vo)]+=vo
def put(b,x,t,g,pan=0):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)]
    if x.ndim==1:x=np.stack([x,x],1)
    if len(x): b[i:i+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
hz=lambda n:440*2**((n-69)/12);tt=lambda d:np.arange(int(d*SR))/SR;C={}
def memo(f):
    def g(*a):
        k=(f.__name__,)+a
        if k not in C:C[k]=f(*a)
        return C[k]
    return g
def edge(y,a=.003,r=.012):
    n=int(a*SR);m=min(int(r*SR),len(y)//2);y=y.copy();y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
def lp(y,f): return sosfilt(butter(2,f/(SR/2),'low',output='sos'),y)
def band(y,lo,hi): return sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),y,axis=0)
def wave(f,d,duty,decay=0,vib=0):  # soft pulse wave (band limited by adding harmonics)
    t=tt(d);ph=t+(vib*.0006*np.sin(2*np.pi*5.5*t)*np.clip(t/.2,0,1) if vib else 0);y=sum(np.sin(np.pi*h*duty)/h*np.cos(2*np.pi*f*h*ph) for h in range(1,min(18,int(7000/f))+1));return y*np.exp(-t*decay)
@memo
def lead(n,d,du): return edge(wave(hz(n),d,du,2.2,1))
@memo
def arp(n,d): return edge(wave(hz(n),d,.25,9))
@memo
def bass(n,d): t=tt(d);x=2*np.abs(2*((t*hz(n))%1)-1)-1;return edge(lp(x,1800)*np.exp(-t*2))
@memo
def hat(k): return band(np.random.default_rng(k).normal(size=int(.045*SR)),6000,14000)*np.exp(-tt(.045)*90)
@memo
def snare(k): return band(np.random.default_rng(k+9).normal(size=int(.13*SR)),900,6500)*np.exp(-tt(.13)*32)
@memo
def kick(): t=tt(.16);return edge(np.sin(2*np.pi*(48*t+14*(1-np.exp(-t*38))/1.0))*np.exp(-t*17))
# own tunes: semitone steps over the key, eighth notes, '-' hold '.' rest; A cheerful, B thoughtful, C heroic
TU={'A':('0 5 7 5|0 9 5 7','12 . 16 12 19 - 16 .|17 16 14 12 14 - . .|11 . 14 11 19 - 17 .|16 14 12 14 12 - . .|12 . 16 19 21 - 19 .|17 . 21 19 17 16 14 .|14 16 17 . 19 . 23 .|24 - . 19 12 - . .'),
    'B':('9 5 0 7|9 2 4 4','21 - . 19 16 - . .|17 - 16 14 12 - . .|16 - . 14 12 . 7 .|14 - - . . . . .|21 - . 24 23 - 19 .|17 - 21 . 14 - . .|16 . 20 . 23 . 20 .|16 - - . . . . .'),
    'C':('0 7 9 5|0 7 5 7','24 . 19 . 16 . 19 .|23 - 19 . 14 - . .|21 . 24 . 28 - 24 .|21 - 19 17 16 - . .|24 . 24 26 28 - 26 24|26 - 23 . 19 - . .|21 . 17 . 21 . 24 .|26 - - . 19 . 23 .')}
MIN={9,2,4}
STY=[('A',148,0,.25),('A',140,5,.5),('B',116,0,.25),('A',152,2,.25),('A',160,7,.5),('B',108,-2,.5),('C',144,-3,.25),('C',156,4,.25),('B',96,-4,.5),('C',138,0,.25)]
L=T['lines'];sc={}
for l in L: sc.setdefault(l['scene'],[l['start'],0]);sc[l['scene']][1]=l['end']
m=np.zeros((N,2));ks=sorted(int(k[1:]) for k in sc)
hush=[(a,b) for a,b,k,*_ in Q['shots'] if k=='over']   # black screen: no music
for j,k in enumerate(ks):
    a=sc[f's{k}'][0]-(.5 if j else .2);b=sc[f's{ks[j+1]}'][0]-.7 if j+1<len(ks) else D-.4;tu,bpm,tr,du=STY[k];ch=[int(x) for x in TU[tu][0].replace('|',' ').split()];ME=[x.split() for x in TU[tu][1].split('|')];e=30/bpm;bar=0;R=60+tr
    while a+bar*8*e<b-.3:
        t=a+bar*8*e;c=ch[bar%8];tri=[0,3 if c in MIN and not(c==4 and tu=='B') else 4,7,12];nb=(b-t)/e;brk=(bar//8)%3==2
        for q in range(8):
            if q>=nb:break
            w=t+q*e
            if q in(0,3,6) or (q==4 and tu!='B'): put(m,bass(R-24+(c-12 if c>7 else c),round(e*1.4,3)),w,.5)
            put(m,arp(R+(c-12 if c>6 else c)+tri[(q*(1 if tu!='C' else 3))%4],round(e*.9,3)),w,.13,.45)
            if q in(0,4): put(m,kick(),w,.6)
            if q in(2,6) and tu!='B': put(m,snare(q),w,.13)
            put(m,hat((q+bar)%5),w,.05 if q%2 else .028,-.3)
        if not brk:
            i=0;M=ME[bar%8]
            while i<8:
                if M[i] not in '.-':
                    h=i+1
                    while h<8 and M[h]=='-':h+=1
                    if i<nb: put(m,lead(R+int(M[i]),round((h-i)*e*.92,3),du),t+i*e,.2,-.15)
                i+=1
        bar+=1
rms=lambda x:np.sqrt((x**2).mean());vr=rms(vo[np.abs(vo).max(1)>.02]);m=sosfilt(butter(1,6500/(SR/2),'low',output='sos'),m,axis=0);m*=vr/rms(m)*10**(MUS/20)
ev=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.35*np.clip(np.interp(np.arange(N),np.arange(len(ev))*480,ev)/.12,0,1);fo=np.ones(N);fo[-int(2*SR):]=np.linspace(1,0,int(2*SR))
for a,b in hush: i,k=int(a*SR),int(b*SR);n=int(.12*SR);fo[i:k]=0;fo[max(0,i-n):i]*=np.linspace(1,0,min(n,i)) if i>n else 1
mix+=m*(dk*fo)[:,None]
# ---------- game sounds
def seq(ns,d,du=.5,dec=5): return np.concatenate([edge(wave(hz(n),d,du,dec)) for n in ns])
def sweep(f0,f1,d,du=.5): t=tt(d);f=f0*(f1/f0)**(t/d);p=np.cumsum(f)/SR;return edge(lp(np.where(p%1<du,1.,-1.),5000)*np.exp(-t*1.5),.003,.05)
SF=dict(coin=np.concatenate([edge(wave(hz(83),.07,.5)),edge(wave(hz(88),.38,.5,7))]),fall=sweep(720,90,.42),up=seq([67,71,74,79,83,86],.055,.25,3),pop=sweep(420,840,.07,.25),card=seq([79,84],.05,.25,6),photo=seq([72,76,79],.035,.25,8),kick=np.concatenate([sweep(300,70,.09)*.8]),over=seq([64,60,57,52],.17,.5,3),jump=sweep(260,620,.13,.25),ttl=seq([60,64,67,72],.075,.25,3))
SF={k:v/np.sqrt((v**2).mean()) for k,v in SF.items()};G=lambda db:vr*10**(db/20)
def play(n,ts,db,gap=.15,pan=0):
    last=-9
    for t in sorted(ts):
        if t-last>gap: put(mix,SF[n],max(0,t),G(db),pan);last=t
play('fall',Q['fall'],-15,.3);play('up',Q['rise'],-17,.3);play('photo',[t for t in Q['photo']],-21);play('ttl',[t+.3 for t,_ in Q['ttl']],-17);play('card',[c[0] for c in Q['card']],-20);play('pop',Q['pop'],-20);play('kick',Q['kick']+Q['drop'],-14);play('jump',Q['jump'],-19)
for t in Q['coin']: put(mix,SF['coin'],t+.45,G(-11));put(mix,SF['up'],t+1.0,G(-15))
play('over',[a+.15 for a,b,k,*_ in Q['shots'] if k=='over'][:1]+[sc['s2'][1]-4],-15)
nm=lambda x:x/np.sqrt((x**2).mean())
def crowd(d,k,lo=350,hi=2300): x=band(np.random.default_rng(int(k)).normal(size=(int(d*SR),2)),lo,hi);t=tt(d);return nm(x*(np.clip(t/.3,0,1)*np.exp(-np.clip(t-d*.4,0,9)*2.6)*(.8+.2*np.sin(2*np.pi*7*t)))[:,None])
last=-9
for t in sorted(Q['cheer']):
    if t-last>1.5: put(mix,crowd(1.7,t),t,vr*.055);last=t
last=-9
for t in sorted(Q['sad']):
    if t-last>1.5: put(mix,crowd(1.1,t,180,700),t,vr*.045);last=t
for a,b in Q['sea']:
    d=b-a;x=band(np.random.default_rng(int(a)).normal(size=(int(d*SR),2)),220,1400);t=tt(d)[:len(x)];put(mix,nm(x*((.55+.45*np.sin(t*1.7))*np.clip(t/.3,0,1)*np.clip((d-t)/.3,0,1))[:,None]),a,vr*.05)
J=[i for i,l in enumerate(L) if l['joke']]
for k,i in enumerate(J):
    nx=L[i+1]['start'] if i+1<len(L) else D;d=min(1.9 if k%3 else 2.2,nx-L[i]['end']-.05)
    if d<.5: print('no room for laugh',i,round(d,2));continue
    x=make_laugh(d,k+83);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);put(mix,nm(x),L[i]['end']+.08,vr*10**(-13.5/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');sf.write('music.wav',m.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'laughs',len(J),'falls',len(Q['fall']),'ups',len(Q['rise']),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
