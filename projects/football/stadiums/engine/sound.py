# sound for the lost stadiums: voice + own music (plucked strings, whistle, bass, brushes, street organ; every ground has its own key, speed and colour) + small sounds + laughs.  python3 sound.py [music dB vs voice] [voice.wav]
import json,sys,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt,lfilter
K='/home/user/alfie-video-kit/';sys.path.insert(0,K+'tools');from laugh_track import make_laugh
T=json.load(open('tl.json'));Q=json.load(open('cues.json'));D=T['dur'];SR=48000;N=int(D*SR);MUS=float(sys.argv[1]) if len(sys.argv)>1 else -27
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
def edge(y,a=.004,r=.03):
    n=int(a*SR);m=min(int(r*SR),len(y)//2);y=y.copy();y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
def lo(y,f): return sosfilt(butter(2,f/(SR/2),'low',output='sos'),y,axis=0)
def band(y,a,b): return sosfilt(butter(2,[a/(SR/2),b/(SR/2)],'band',output='sos'),y,axis=0)
noise=lambda d,k,ch=0:np.random.default_rng(int(k)).normal(size=(int(d*SR),2) if ch else int(d*SR))
@memo
def pluck(n,d,br=.5):  # a string: a burst of noise that runs round and round
    p=int(SR/hz(n));x=np.zeros(int(d*SR));b=np.random.default_rng(n).uniform(-1,1,p);b=lo(np.tile(b,3),1200+3800*br)[p:2*p];x[:p]=b;a=.4985 if n<60 else .4965;den=np.zeros(p+2);den[0]=1;den[p]=-a;den[p+1]=-a;return edge(lfilter([1],den,x),.001,.05)
@memo
def bass(n,d): t=tt(d);return edge((np.sin(2*np.pi*hz(n)*t)+.35*np.sin(4*np.pi*hz(n)*t)*np.exp(-t*7))*np.exp(-t*3.2),.004,.06)
@memo
def whistle(n,d):
    t=tt(d);v=.004*np.sin(2*np.pi*5.4*t)*np.clip((t-.12)/.2,0,1);f=hz(n)*(1+v-.03*np.exp(-t*38));y=np.sin(2*np.pi*np.cumsum(f)/SR);return edge(y*(.9+.1*np.sin(2*np.pi*5.4*t))+.05*band(noise(d,n),hz(n)*.8,min(hz(n)*1.6,20000))*3,.035,.06)
@memo
def organ(n,d): t=tt(d);f=hz(n);return edge(sum(a*np.sin(2*np.pi*f*h*t+.6*h+.08*np.sin(2*np.pi*6*t)) for h,a in((1,1),(2,.55),(3,.3),(4,.35),(6,.12))),.02,.05)
@memo
def accord(n,d): t=tt(d);f=hz(n);return edge(sum(np.sin(2*np.pi*f*(1+q)*h*t)/h**1.15 for h in range(1,9) for q in(0,.0045)),.05,.08)*.5
@memo
def choir(n,d): t=tt(d);f=hz(n);y=sum(np.sin(2*np.pi*f*(1+q)*h*t+q*900+.5*np.sin(2*np.pi*(4.6+q*90)*t))/h**1.6 for h in range(1,7) for q in(-.006,.002,.007));return edge(y*.4,.25,.35)
@memo
def brush(k,d=.12): return band(noise(d,k),2500,9000)*np.exp(-tt(d)*26)
@memo
def shake(k): return band(noise(.07,k+50),6000,14000)*np.sin(np.pi*tt(.07)/.07)
@memo
def thump(): t=tt(.22);return edge(np.sin(2*np.pi*(52*t+7*(1-np.exp(-t*30))/1.0))*np.exp(-t*13))
@memo
def drum(f,k): t=tt(.2);return edge(np.sin(2*np.pi*f*t*(1+.15*np.exp(-t*40)))*np.exp(-t*17)+.25*band(noise(.2,k),700,3500)*np.exp(-t*45))
# own tunes: 8 bars, chord root per bar (semitones over the key), melody in eighth notes ('-' hold, '.' rest). w = waltz with 6 eighths
MIN={2,4,9}
TU={'A':('0 0 5 5|7 7 0 7','12 . 16 . 19 - 16 .|14 16 12 - - . . .|17 . 21 . 24 - 21 .|19 21 17 - - . . .|19 . 23 . 26 - 23 .|21 . 19 . 17 - 14 .|16 - . 12 14 . 16 .|14 - - . . . 7 .'),
 'B':('9 5 0 7|2 5 7 0','21 - - . 16 - . .|17 - . 16 14 - . .|16 - - . 12 - . .|14 - - - . . . .|17 - - . 21 - . .|24 - . 21 17 - . .|19 - . 17 14 - 11 .|12 - - - . . . .'),
 'W':('0 7 7 0 5 0 7 0','19 - 16 . 12 .|14 - 17 . 23 .|23 - 19 . 17 .|16 - - - . .|21 - 17 . 21 .|19 - 16 . 24 .|23 - 21 . 14 .|12 - - . . .'),
 'T':('9 9 2 2|4 4 9 4','21 . 16 21 24 - 23 .|21 - . 16 . . 16 .|26 . 21 26 29 - 28 .|26 - . 21 . . 21 .|28 . 23 . 20 . 23 .|26 - 24 . 23 - 20 .|21 - . 24 . 21 . .|20 - - . . . 16 .')}
STY=[('A',112,0,'pl'),('A',118,3,'pl'),('B',104,-2,'pl'),('A',122,5,'org'),('A',108,2,'pl'),('B',92,-3,'pl'),('W',164,0,'org'),('B',98,1,'ch'),('A',116,-1,'pl'),('T',112,-1,'acc'),('T',96,2,'acc'),('A',110,0,'pl')]
L=T['lines'];sc={}
for l in L: sc.setdefault(l['scene'],[l['start'],0]);sc[l['scene']][1]=l['end']
m=np.zeros((N,2));ks=sorted(int(k[1:]) for k in sc)
for j,k in enumerate(ks):
    a=sc[f's{k}'][0]-(.4 if j else .2);b=sc[f's{ks[j+1]}'][0]-.6 if j+1<len(ks) else D-.3;tu,bpm,tr,col=STY[k%len(STY)];ch=[int(x) for x in TU[tu][0].replace('|',' ').split()];ME=[x.split() for x in TU[tu][1].split('|')];e=30/bpm;bar=0;R=60+tr;E8=len(ME[0])
    while a+bar*E8*e<b-.4:
        t=a+bar*E8*e;c=ch[bar%8];rt=c-12 if c>6 else c;tri=[0,3 if c in MIN and not(c==4 and tu=='T') else 4,7,12];nb=(b-t)/e;rest=(bar//8)%3==2
        if col=='ch': [put(m,choir(R+rt+x,round(E8*e*1.02,3)),t,.05) for x in tri[:3]]
        for q in range(E8):
            if q>=nb:break
            w=t+q*e
            if tu=='W':
                if q==0: put(m,bass(R-24+rt,round(e*2.4,3)),w,.6)
                if q in(2,4): [put(m,organ(R+rt+x,round(e*.8,3)),w,.07,.3) for x in tri[:3]]
            elif tu=='T':
                if q in(0,3,4,6): put(m,bass(R-24+rt+(7 if q==4 else 0),round(e*1.3,3)),w,.5)
                if q in(0,3,6): put(m,drum(170,q),w,.22,-.3)
                if q in(2,5,7): put(m,drum(250,q),w,.13,.3)
                if q%2==0: [put(m,pluck(R+rt+x,.5,.7),w+.012*i,.13,.35) for i,x in enumerate(tri[:3])]
            else:
                if q in(0,4) or (q==6 and tu=='A'): put(m,bass(R-24+rt+(7 if q==4 else 0),round(e*1.8,3)),w,.6)
                put(m,pluck(R+rt+tri[[0,2,1,3,2,1,3,2][q]],round(e*2.6,3),.6),w,.2,.4)
                if q in(2,6): put(m,brush(q),w,.1)
                if q==0: put(m,thump(),w,.35)
                put(m,shake(q),w,.03 if q%2 else .016,-.35)
        if not rest:
            i=0;M=ME[bar%8]
            while i<E8:
                if M[i] not in '.-':
                    h=i+1
                    while h<E8 and M[h]=='-':h+=1
                    d=round((h-i)*e*.95,3);n=R+int(M[i])
                    if i<nb: put(m,{'pl':whistle,'ch':whistle,'org':organ,'acc':accord}[col](n+(0 if col!='org' else 0),d),t+i*e,{'pl':.16,'ch':.12,'org':.1,'acc':.13}[col],-.15)
                i+=1
        bar+=1
rms=lambda x:np.sqrt((x**2).mean());vr=rms(vo[np.abs(vo).max(1)>.02]);m=sosfilt(butter(1,8000/(SR/2),'low',output='sos'),m,axis=0);dl=int(.031*SR);m[dl:]+=.16*m[:-dl,::-1];m*=vr/rms(m)*10**(MUS/20)
ev=np.convolve(np.abs(vo).max(1)[::480],np.ones(40)/40,'same');dk=1-.35*np.clip(np.interp(np.arange(N),np.arange(len(ev))*480,ev)/.12,0,1);fo=np.ones(N);fo[-int(2*SR):]=np.linspace(1,0,int(2*SR));mix+=m*(dk*fo)[:,None]
# ---------- small sounds
nm=lambda x:x/max(1e-9,np.sqrt((x**2).mean()));G=lambda db:vr*10**(db/20)
def swish(d,k,a=700,b=5200): return edge(band(noise(d,k),a,b)*np.sin(np.pi*np.clip(tt(d)/d,0,1))**1.5)
def tone(f0,f1,d,dec=14): t=tt(d);f=f0*(f1/f0)**(t/d);return edge(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*dec),.002,.02)
def coo(k): return np.concatenate([edge(np.sin(2*np.pi*np.cumsum(f*(1+.05*np.sin(np.pi*tt(d)/d)))/SR)*np.sin(np.pi*tt(d)/d)**.6*(1+.35*np.sin(2*np.pi*27*tt(d))),.02,.03) for f,d in((330+k*9,.16),(415+k*9,.34),(350+k*9,.2))])
def steps(d): x=np.zeros(int(d*SR));[x.__setitem__(slice(i,i+2400),x[i:i+2400]+band(noise(.05,i),300,1800)[:len(x[i:i+2400])]*np.exp(-tt(.05)*70)[:len(x[i:i+2400])]) for i in range(0,len(x),int(.23*SR))];return x
def roll(d,k): t=tt(d);x=band(noise(d,k),180,900)*(.7+.3*np.sin(2*np.pi*7*t))+.35*band(noise(d,k+1),2500,7000)*(.5+.5*np.sin(2*np.pi*11*t)**2);return edge(x,.1,.2)
SF=dict(pop=tone(420,880,.09,22),thud=thump(),card=np.concatenate([tone(900,900,.03,40),tone(1300,1300,.09,30)]),photo=np.concatenate([band(noise(.025,3),1500,7000),np.zeros(int(.05*SR)),band(noise(.05,4),900,5000)*np.exp(-tt(.05)*60)]),kick=drum(120,5),wipe=swish(.5,8))
SF={k:nm(v) for k,v in SF.items()}
def play(n,ts,db,gap=.12):
    last=-9
    for t in sorted(ts):
        if t-last>gap: put(mix,SF[n],max(0,t),G(db));last=t
play('wipe',[t-.3 for t in Q['wipe']],-23);play('photo',Q['photo'],-20);play('card',Q['card'],-22);play('pop',[i[0] for i in Q['item'] if i[3]!='drop'],-23,.14);play('thud',[i[0]+.24 for i in Q['item'] if i[3]=='drop'],-16,.14);play('kick',[a[0]+.18 for a in Q['act'] if a[1]=='kick'],-12)
for i,(t,d) in enumerate(Q['line']): put(mix,nm(roll(d,i)),t,G(-27))
for t,d,n in Q['mv']:
    if n in('boat','coracle','plane'): put(mix,nm(edge(band(noise(min(d,4),t),200,900)*(1+.6*np.sin(2*np.pi*1.3*tt(min(d,4)))),.4,.6)),t,G(-30))
    if n=='horse':
        for i in range(int(d/.17)): put(mix,nm(drum(300+90*(i%2),i)),t+i*.17,G(-22))
def crowd(d,k,a=350,b=2300): x=band(noise(d,k,1),a,b);t=tt(d);return nm(x*(np.clip(t/.3,0,1)*np.exp(-np.clip(t-d*.4,0,9)*2.6)*(.8+.2*np.sin(2*np.pi*7*t)))[:,None])
last=-9
for a in sorted(Q['act']):
    if a[1] in('cheer','fans') and a[0]-last>1.5: put(mix,crowd(2.0,a[0]*9),a[0],vr*.05);last=a[0]
    if a[1]=='dig': [put(mix,nm(band(noise(.14,i),500,3000)*np.exp(-tt(.14)*22)),a[0]+.3+i*.78,G(-24)) for i in range(int(min(a[2],3)/.78))]
    if a[1]=='sink' and a[3]!='turf': put(mix,nm(edge(lo(noise(1.3,7),300),.2,.4)),a[0],G(-20))
last=-99
for i,l in enumerate(L):
    if l['who']=='M' and l['start']-last>20: put(mix,nm(coo(i%3)),l['start']-.62,G(-19));last=l['start']
J=[i for i,l in enumerate(L) if l['joke']]
for k,i in enumerate(J):
    nx=L[i+1]['start'] if i+1<len(L) else D;d=min(1.9 if k%3 else 2.2,nx-L[i]['end']-.05)
    if d<.5: print('no room for laugh',i,round(d,2));continue
    x=make_laugh(d,k+211);x=np.interp(np.arange(int(len(x)*2))/2,np.arange(len(x)),x);put(mix,nm(x),L[i]['end']+.08,vr*10**(-13.5/20))
sf.write('mix.wav',mix.astype(np.float32),SR,subtype='FLOAT');sf.write('music.wav',m.astype(np.float32),SR,subtype='FLOAT');print('music vs voice dB',round(20*np.log10(rms(m)/vr),1),'laughs',len(J),'lines',len(Q['line']),'length',round(len(mix)/SR,2),'peak',round(float(np.abs(mix).max()),2))
