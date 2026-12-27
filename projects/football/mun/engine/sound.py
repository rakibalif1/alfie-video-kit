# sound: voice + small ragtime band with sleigh bells (own tunes) + paper, pen, stamp, ball. A laugh after every joke. run in full/ (cbvenv)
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
def pia(m,d=1.2,b=.8,det=.0012):
    if (m,d,b) in PC: return PC[m,d,b]
    t=tt(d);f=hz(m);y=0
    for q in(1-det,1+det):
        for h in range(1,9): y=y+np.sin(2*np.pi*f*q*h*np.sqrt(1+.0004*h*h)*t+h)*np.exp(-t*(1.6+.9*h)*(1+f/900))*b**(h-1)/h**1.15
    PC[m,d,b]=(y+.25*F(nz(d),400,2500)*np.exp(-t*90))*env(len(t),.003,.08);return PC[m,d,b]
def bas(m,d=.5): t=tt(d);f=hz(m);y=np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t);return y*np.exp(-t*3)*env(len(t),.004,.05)
brush=lambda:F(nz(.16),1800,8000)*np.exp(-tt(.16)*18)
kick=lambda:(np.sin(2*np.pi*(70*tt(.22)+60*(1-np.exp(-tt(.22)*30))/30))*np.exp(-tt(.22)*22)+.35*F(nz(.22),900,5000)*np.exp(-tt(.22)*90))
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
_=None
# chords (bass, three notes) and 32-step tunes. floor 2 = happy rag, floor 3 = stubborn, floor 4 = minor and slow, end = warm
CH=dict(a=[(41,57,60,65),(38,57,60,66),(43,58,62,65),(36,58,60,64)],b=[(36,55,60,64),(45,57,60,64),(41,57,60,65),(43,55,59,65)],c=[(38,57,62,65),(43,58,62,67),(45,57,61,64),(38,57,62,65)],d=[(45,57,60,64),(41,57,60,65),(38,57,62,65),(40,56,59,64)],e=[(40,55,59,64),(36,55,60,64),(45,57,60,64),(47,57,63,66)],f=[(41,57,60,65),(46,58,62,65),(48,58,60,64),(41,57,60,65)])
ME=dict(a=[72,_,69,72,_,69,74,72,69,_,66,69,_,72,74,_,70,_,67,70,_,74,77,74,72,70,67,_,64,_,67,_],b=[76,_,72,_,67,72,_,76,_,74,72,_,69,_,72,_,77,_,76,74,_,72,69,_,71,_,74,_,79,_,77,_],c=[74,_,_,69,_,74,_,77,_,_,74,_,70,_,67,_,69,_,73,_,76,_,73,_,74,_,_,_,69,_,_,_],
 d=[76,_,_,_,72,_,_,_,77,_,76,_,72,_,_,_,74,_,_,_,69,_,_,_,71,_,_,_,68,_,_,_],e=[71,_,_,67,_,_,64,_,72,_,_,_,67,_,_,_,72,_,_,69,_,_,64,_,66,_,_,_,71,_,_,_],f=[69,_,72,_,77,_,_,72,74,_,_,70,_,_,65,_,67,_,70,_,72,_,76,_,77,_,_,_,72,_,_,_])
PL=[('s1','c',104,1),('s2','f',98,2),('s3','a',104,2),('s4','d',86,1),('s5','b',108,-1),('s6','c',106,3),('s7','a',110,4),('s8','b',112,0),('s9','f',104,1),('s10','c',108,-1),('s11','e',90,0),('s12','a',110,4)]
QUIET=[(end('s3',10)+.1,end('s3',11)+.9),(at('s4.5'),end('s4',5)+.3),(at('s5.4'),end('s5',4)+.2)]
bell=lambda:(np.sin(2*np.pi*4200*tt(.12))+.7*np.sin(2*np.pi*5630*tt(.12))+.5*F(nz(.12),5000,11000))*np.exp(-tt(.12)*45)*.5
for i,(s,k,bpm,tr) in enumerate(PL):
    a=.1 if i==0 else S0(s)-.45;b=(S0(PL[i+1][0])-.75) if i+1<len(PL) else D-3.0;B=60/bpm/2;n=0;slow=k in 'de'
    while a+n*B<b:
        t=a+n*B;c=[q+tr for q in CH[k][n//8%4]];sw=t+(.05 if n%2 and not slow else 0)
        if not any(x<=t<y for x,y in QUIET):
            if n%4==0: put(mus,pia(c[0],1),t,.7,-.2);put(mus,pia(c[0]+12,.8),t,.3,-.2);put(mus,bas(c[0]-(0 if c[0]<41 else 12),.5),t,.35)
            if n%4==2: [put(mus,pia(q,.5,.75),t,.26,-.1) for q in c[1:]]
            m=ME[k][n%32]
            if m and not(n//32%3==2 and not slow): put(mus,pia(m+tr,.7),sw,.5,.25);put(mus,pia(m+12+tr,.5,.7),sw,.15,.25)
            if not slow: put(mus,brush(),sw,.12 if n%4==2 else .05)
            if n%2==0: put(mus,bell(),t,.05,.3)
        n+=1
    c=CH[k][0]
    if i+1<len(PL): [put(mus,pia(q+tr,1.6),b+.02*j,.4) for j,q in enumerate((c[0],c[2],c[3]))]
[put(mus,pia(q,2.8),D-w,.7) for q,w in((41,2.9),(53,2.9),(57,2.8),(60,2.7),(65,2.6))]
for q,t,*_x in Q:
    p=rg.uniform(-.25,.25)
    if q=='stamp':put(fx,F(nz(.16),220,4200)*np.exp(-tt(.16)*38),t+.12,.55,p);put(fx,kick(),t+.12,.28)
    elif q=='paper':put(fx,F(nz(.45),700,6500)*env(int(.45*SR),.2,.2)*(.5+.5*np.abs(np.sin(tt(.45)*60))),t-.4,.2,p);put(fx,F(nz(.18),150,1800)*np.exp(-tt(.18)*28),t,.42)
    elif q=='pen':put(fx,F(nz(.38),1800,6500)*env(int(.38*SR),.04,.1)*(.6+.4*np.sin(tt(.38)*70)),t,.10,.2)
    elif q=='whoosh':put(fx,F(nz(.55),200,1500)*env(int(.55*SR),.3,.25),t,.12)
    elif q=='tick':put(fx,F(nz(.07),900,5000)*np.exp(-tt(.07)*80),t,.22,p);put(fx,np.sin(2*np.pi*240*tt(.07))*np.exp(-tt(.07)*60),t,.12)
    elif q=='kick':put(fx,kick(),t,.8)
    elif q=='cheer':put(fx,crowd(3.8,.25,2.8),t+.1,.17)
    elif q=='burn':d=2.6;y=F(nz(d),200,2200)*env(int(d*SR),.5,1.2);c=np.zeros(len(y));[c.__setitem__(slice(j,j+200),rg.normal(size=len(c[j:j+200]))*rg.uniform(.3,1)) for j in rg.integers(0,len(c)-300,70)];put(fx,y,t,.06);put(fx,F(c,1500,9000),t,.3)
J=[i+2 for i,l in enumerate(l for l in open('/home/user/alfie-video-kit/projects/football/mun/script.txt') if l[0]=='s') if re.search(r'\[P1\.[56]\]',l)] # joke lines = lines with a laugh pause
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start']
    m=min(len(y),int((nx-q['end']+.45)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-27.5/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
