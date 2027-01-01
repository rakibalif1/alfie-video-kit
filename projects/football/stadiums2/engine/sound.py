# sound for the chalk look: voice + quiet guitar bed + real small sounds (chalk, kick, net, crowd, plane, mower). No laugh track. run in full/
import json,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,lfilter,resample_poly
T=json.load(open('tl.json'));D=T['dur'];SR=48000;N=int(D*SR);v,sr=sf.read('voice.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR,sr)[:N];v=np.pad(v,(0,N-len(v)))
def at(r):
    m=re.match(r'(s\d+)\.(\d+)(?::(\w+)(?:/(\d))?)?([+-][\d.]+)?$',r);l=[q for q in T['lines'] if q['scene']==m[1]][int(m[2])];t=l['start']
    if m[3]:
        ws=[w[0] for w in l['words'] if re.sub('[^a-z0-9]','',w[1].lower()).startswith(m[3].lower())]
        if not ws: print('MISSING',r); return t
        t=ws[min(int(m[4] or 1),len(ws))-1]
    return t+float(m[5] or 0)
mus=np.zeros((N,2));fx=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR;rg=np.random.default_rng(4)
def put(b,x,t,g,pan=0.):
    i=int(max(0,t)*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
F=lambda y,a,b,k='band',o=2:sosfilt(butter(o,[a/(SR/2),b/(SR/2)] if k=='band' else (a or b)/(SR/2),k,output='sos'),y)
nz=lambda d:rg.normal(size=int(d*SR))
def env(n,a,r):e=np.ones(n);a=min(int(a*SR),n);r=min(int(r*SR),n);e[:a]=np.linspace(0,1,a);e[-r:]*=np.linspace(1,0,r);return e
def scratch(d,k=9):  # chalk on stone: grainy noise with strokes
    y=F(nz(d),1900,7500)+.5*F(nz(d),700,1600);t=tt(d);y*=(.35+.65*np.abs(np.sin(2*np.pi*k/2*t+rg.uniform(0,3))))*(.7+.3*np.repeat(rg.random(len(t)//400+1),400)[:len(t)]);return y*env(len(y),.02,.08)
def pluck(m,d=2.4,b=.45):
    f=440*2**((m-69)/12);p=int(SR/f);x=np.zeros(int(d*SR));n=rg.uniform(-1,1,p);n=np.convolve(np.tile(n,3),np.ones(9)/9,'same')[p:2*p];x[:p]=n;a=.4978;den=np.zeros(p+2);den[0]=1;den[p]=-a;den[p+1]=-a;y=lfilter([1],den,x);return F(y,0,4200,'low')*env(len(y),.002,.5)
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
kick=lambda:(np.sin(2*np.pi*(70*tt(.22)+60*(1-np.exp(-tt(.22)*30))/30))*np.exp(-tt(.22)*22)+.35*F(nz(.22),900,5000)*np.exp(-tt(.22)*90))
S0=lambda s:next(l['start'] for l in T['lines'] if l['scene']==s)
S1=lambda s:[l['end'] for l in T['lines'] if l['scene']==s][-1]
# ---- music: an own small theme on guitar + soft bass. Each stadium has its own key and pattern; silence around the goals and the sad turns
Dm=[(50,57,62,66,69),(47,54,59,62,66),(43,50,59,62,67),(45,52,57,61,64)]            # D  Bm G A
G_=[(43,50,59,62,67),(40,47,55,59,64),(48,55,60,64,67),(50,57,62,66,69)]             # G Em C D
Am=[(45,52,57,60,64),(41,48,57,60,65),(48,55,60,64,67),(43,50,59,62,67)]             # Am F C G
Em=[(40,47,55,59,64),(48,55,60,64,67),(43,50,59,62,67),(50,57,62,66,69)]             # Em C G D
PAT=dict(roll=(0,2,3,4,3,2),walk=(0,3,2,4,1,3),slow=(0,3,4),wal=(0,3,4,0,2,4))
PLAN=[('s0',Dm,'roll',2.6),('s1',G_,'walk',2.8),('s2',Dm,'roll',2.4),('s3',G_,'wal',2.5),('s4',Am,'walk',2.6),('s5',Am,'slow',3.2),('s6',G_,'walk',2.4),('s7',Dm,'wal',2.4),('s8',Em,'roll',2.6),('s9',Am,'slow',3.0),('s10',Em,'walk',2.8),('s11',Dm,'roll',2.6)]
QUIET=[(at('s2.2:turned'),at('s2.3')+1.2),(at('s5.2:one'),at('s5.3')+1),(at('s8.3:ball'),at('s8.4:brought')+1.6),(at('s10.1:nineteen/2'),at('s10.2')+1.5),(at('s10.5:stop')-.3,at('s10.5:here')+1.5)]
scs=[p[0] for p in PLAN]
for k,(s,CH,pt,bar) in enumerate(PLAN):
    a=.2 if s=='s0' else S0(s)-.5; b=(S0(scs[k+1])-.9) if k+1<len(PLAN) else D-3.4; t=a;i=0;P=PAT[pt];st=bar/len(P)
    while t<b-.6:
        c=CH[i%4]
        for j,q in enumerate(P):
            u=t+j*st
            if u>b or any(x<u<y for x,y in QUIET): continue
            put(mus,pluck(c[q]),u+rg.uniform(0,.012),.8 if j==0 else .5,(-.25,.25)[j%2])
        if not any(x<t<y for x,y in QUIET): put(mus,np.sin(2*np.pi*440*2**((c[0]-12-69)/12)*tt(bar*.9))*env(int(bar*.9*SR),.05,bar*.5),t,.10)
        t+=bar;i+=1
    if s!='s11': put(mus,pluck(CH[0][0],3),b,.7);put(mus,pluck(CH[0][3],3),b+.08,.45)
for q,w in((50,3.2),(57,3.1),(62,3.0),(66,2.9)): put(mus,pluck(q,4),D-w,.85)
# ---- sounds
def ch(r,d=.5,g=.05,k=9,p=0): put(fx,scratch(d,k),at(r),g,p)
def goal(r,run): t=at(r); put(fx,crowd(t-at(run)+.35,1.2,.25),at(run)-.1,.05);put(fx,kick(),t+.3,1.0);put(fx,F(nz(.5),1200,6500)*env(int(.5*SR),.02,.4),t+.77,.09,.4);put(fx,crowd(4.4,.25,3.2),t+.77,.2)
thud=lambda r,g=.3,p=0: put(fx,F(nz(.13),150,1600)*np.exp(-tt(.13)*32),at(r),g,p)
def whoosh(r,g=.07,d=.6): put(fx,F(nz(d),300,1800)*env(int(d*SR),d*.35,d*.5),at(r),g)
def splash(r,g=.16): put(fx,F(nz(.9),500,5200)*np.exp(-tt(.9)*5),at(r),g);put(fx,F(nz(.3),90,500)*np.exp(-tt(.3)*14),at(r),g*1.6)
def water(a,b,g=.03): d=b-a;y=F(nz(d),300,1500)*(.6+.4*np.sin(2*np.pi*.45*tt(d))*np.sin(2*np.pi*.13*tt(d)+1));put(fx,y*env(len(y),.6,.8),a,g)
def wipe(r): 
    for q in range(6): put(fx,F(nz(.2),500,2600)*env(int(.2*SR),.05,.1),at(r)+q*.165,.09,(-.4,.4)[q%2])
ch('s0.0:knocked-.2',1.0,.05,11,-.2)
for q in(0,.22,.44): put(fx,kick(),at('s0.1:bin')+q,.12)
a=at('s0.2:chalk-.25');b=at('s0.3')-.9;x=a
while x<b: d=rg.uniform(.45,.9);put(fx,scratch(min(d,b-x+.1),rg.uniform(5,10)),x,.075,rg.uniform(-.5,.5));x+=d+.06
ch('s0.3:ten',.5);[ch(r,.4,.045) for r in('s0.3:car-.3','s0.3:vegetable-.3','s0.3:supermarket-.3')]
for i in range(9): thud(f"s0.3:walk{-1+i*.2:+.2f}",.1,(-.2,.2)[i%2])
for n,w in(('s1','ten'),('s2','nine'),('s3','eight'),('s4','seven'),('s5','six'),('s6','five'),('s7','four'),('s8','three'),('s9','two'),('s10','one')): ch(f'{n}.0:{w}-.15',.55,.06,7,-.4)
ch('s1.0:ninety',.8);ch('s1.1:two',.4);[thud('s1.1:three'+q,.16) for q in('-.1','+.2','+.5')];ch('s1.2:walls-.2',1.2);ch('s1.2:beds-.25',.4);ch('s1.2:kitchens-.2',.4)
a=at('s1.2:place');b=at('s1.3')-.1;y=F(nz(b-a),1500,9000);put(fx,y*env(len(y),.4,.4),a,.03);thud('s1.2:rain-.4',.15)
whoosh('s1.3:fell-.1',.1,.8);thud('s1.3:fell+.55',.3);[ch(f"s1.3:dug{q:+.1f}",.25,.07,4) for q in(-.2,.5,1.2)];thud('s1.3:two-.3',.2);put(fx,np.sin(2*np.pi*1760*tt(.9))*np.exp(-tt(.9)*6),at('s1.3:two-.3'),.03);put(fx,np.sin(2*np.pi*2090*tt(.9))*np.exp(-tt(.9)*6),at('s1.3:old/3-.15'),.03)
ch('s2.0:triangle-.5',1.0,.07);ch('s2.1',1.0,.05);goal('s2.2:hit-.05','s2.2:ball');ch('s2.3-.05',.4,.08,5);thud('s2.3:Le-.1',.3)
ch('s3.0:houses-.4',1.0,.05);[thud(f's3.0:{w}-.1',.28) for w in('Goalmouth','Midfield','Turnstile')];[ch(f"s3.1:dug{q:+.1f}",.3,.08,4) for q in(-.2,.4)];whoosh('s3.1:planted-.6');thud('s3.1:planted',.3);thud('s3.2:Promotion-.1',.3);thud('s3.2:Relegation-.1',.3);ch('s3.2:sorry-.1',.4,.09,5)
water(at('s4.0:right-.15'),at('s4.1')-.1);put(fx,kick(),at('s4.1:kicks+.15'),.8);whoosh('s4.1:kicks+.2',.06,1.0);splash('s4.2+.55');water(at('s4.2')+.6,at('s4.3')-.1);[splash(f"s4.2:paddled{q:+.1f}",.05) for q in(-.3,.5,1.2)];[splash(f"s4.2:brought{q:+.1f}",.05) for q in(-.2,.6,1.3)];ch('s4.3:flats-.2',.9);water(at('s4.3:quieter-1.3'),S1('s4')+.4,.02)
for q in(0,.24):  # the duck
    d=.17;t_=tt(d);y=lfilter([1],[1,-.6],np.sign(np.sin(2*np.pi*(330-300*t_)*t_)))*env(len(t_),.01,.08);put(fx,F(y,500,2600),at('s4.3:since')+q,.05,.3)
ch('s5.0:car-.2',1.0);thud('s5.1:sold-.05',.5);whoosh('s5.1:sinking-.2',.07,1.6);goal('s5.2:scored-.35','s5.2:Robbie');[ch(f's5.3:{w}',.35,.05) for w in('same','three-.2','stayed')];whoosh('s5.3:two',.05,1.2);put(fx,crowd(2.4,.4,1.5),at('s5.3:Premier-.1'),.12)
put(fx,crowd(3.2,.4,1.2),at('s6.0:Eye-.1' if any('Eye' in w[1] for l in T['lines'] for w in l['words']) else 's6.0:Ajax-.1'),.06);wipe('s6.0:Now-.35');ch('s6.1:stadiums-.3',1.1,.06);whoosh('s6.1:Anfield-.4',.05);thud('s6.1:Wembley-.1',.28);thud('s6.2:Madrid-.1',.28);ch('s6.2:four',.35);ch('s6.3',.8);water(at('s6.3'),S1('s6')+.3,.02)
thud('s7.1:gates-.1',.2);thud('s7.1:gates+.75',.6);[thud(f"s7.2:Nobody{q:+.2f}",.12,(-.3,.3)[i%2]) for i,q in enumerate(np.arange(0,2.6,.18))];ch('s7.3:called',.4);[thud(f"s7.3:vegetables{q:+.2f}",.07) for q in np.arange(-1.4,2.2,.22)]
ch('s8.0:Ayresome',.7);ch('s8.1:Italy-.1',.5);ch('s8.1:twice',.5);ch('s8.1:champions-.1',.5);ch('s8.1:team',.5,.05,9,.3);ch('s8.2:guess',.4,.08,5)
K_=at('s8.3:hits');put(fx,crowd(K_-at('s8.3')+.3,1.5,.25),at('s8.3')-.2,.05);put(fx,kick(),at('s8.3:drops'),.3);put(fx,kick(),K_,1.0);put(fx,F(nz(.5),1200,6500)*env(int(.5*SR),.02,.4),K_+.42,.09,.5);put(fx,crowd(4.6,.25,3.4),K_+.42,.2)
p=at('s8.4:when');d=3.6;y=F(nz(d),90,700)*np.linspace(.4,1,int(d*SR))*env(int(d*SR),.5,.9);put(fx,y,p,.12);put(fx,crowd(2.4,.5,.6),at('s8.4:fans'),.09)
for q in(0,.12,.27): put(fx,F(nz(.13),150,1600)*np.exp(-tt(.13)*32),at('s8.4:tomatoes')+q,.32,rg.uniform(-.4,.4))
wipe('s8.5:gone-.4');ch('s8.5:artist-.3',.9);whoosh('s8.5:laid-.45',.07,.8);[thud(f"s8.5:places{q:+.2f}",.2) for q in(-.2,.05,.3)];ch('s8.6:pair-.3',.8);ch('s8.6:marks-.3',.9,.06)
m=at('s8.7')-.1;d=S0('s9')-.4-m;t=tt(d);y=(np.sin(2*np.pi*46*t+1.5*np.sin(2*np.pi*23*t))+.6*F(nz(d),200,1800)*(.6+.4*np.sin(2*np.pi*23*t)))*env(len(t),.8,1.2);put(fx,y,m,.03)
put(fx,crowd(5,.8,2),at('s9.0:called-.2'),.06);thud('s9.1:sell-.1',.4);[thud(f"s9.1:stands{q:+.2f}",.3,rg.uniform(-.5,.5)) for q in(.7,.95,1.2,1.4)];put(fx,crowd(at('s9.3:twenty')-at('s9.3')+.2,.8,.8),at('s9.3')-.1,.1);[ch(f's9.3:{w}-.1',.4,.07,6) for w in('Fifty','zero')]
a=at('s9.4:one-.3');b=at('s9.4:last');[put(fx,F(nz(.05),900,5000)*np.exp(-tt(.05)*90),a+(b-a)*q,.07,rg.uniform(-.6,.6)) for q in np.linspace(0,1,60)];thud('s9.4:last',.35);put(fx,crowd(2.6,.3,1.8),at('s9.4:last'),.09);ch('s9.5:build-.6',1.4)
put(fx,crowd(at('s10.1:nineteen/2')-at('s10.0:But')+0,.8,.8),at('s10.0:But'),.05);goal('s10.1:hits-.05','s10.1:nineteen/2');[thud(f"s10.3:grew{q:+.2f}",.12,rg.uniform(-.6,.6)) for q in np.arange(-.2,2.4,.16)];[thud(f's10.4:{w}-.2',.15) for w in('plans','photographs')];whoosh('s10.4:laid-.4',.07,.8)
a=at('s10.5');b=at('s10.5:stop');[put(fx,F(nz(.09),200,1800)*np.exp(-tt(.09)*40),q,.1,.1) for q in np.arange(a,b,.45)];ch('s10.5:here',.35,.1,5);ch('s10.6:corner-1.2',1.1,.03)
a=at('s11.0:But');b=a+1.8;x=a
while x<b: d=rg.uniform(.35,.6);put(fx,scratch(d,rg.uniform(6,10)),x,.055,rg.uniform(-.5,.5));x+=d+.05
ch('s11.1',.5);ch('s11.1:old',.7);ch('s11.1:comments',.5);thud('s11.2',.4);ch('s11.2:share',.6);put(fx,crowd(3,.5,1.6),at('s11.2:misses-.2'),.08)
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2)) if (np.abs(y)>.004).any() else 1e-9
V=rms(v);mus*=V*10**(-25/20)/rms(mus);e=np.abs(v);k=int(.12*SR);e=np.convolve(e,np.ones(k)/k,'same');duck=1-.35*np.clip(e/(V*.6),0,1);mus*=duck[:,None]
fx*=V/.12*.8;mx=np.stack([v,v],1)+mus+fx;mx*=min(1,.9/np.abs(mx).max());sf.write('mix.wav',mx,SR);print('dur',D,'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(rms(mus)/V),1),'peak',round(np.abs(mx).max(),2),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
