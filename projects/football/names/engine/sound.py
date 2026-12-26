# sound for the station board look: voice + vibraphone trio (own tunes) + falling plates, lamps, bell. A laugh after every joke (owner, Dec 26). run in full/ (cbvenv)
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
def pia(m,d=1.2,b=.8,det=0):  # vibraphone: soft mallet, slow tremolo
    if (m,d) in PC: return PC[m,d]
    d=d*1.5;t=tt(d);f=hz(m);y=np.sin(2*np.pi*f*t)*np.exp(-t*2.1)+.32*np.sin(2*np.pi*f*4*t)*np.exp(-t*7)+.08*np.sin(2*np.pi*f*9.9*t)*np.exp(-t*22)
    y=y*(1+.22*np.sin(2*np.pi*5.2*t))+.12*F(nz(d),500,2600)*np.exp(-t*110);PC[m,d/1.5]=y*env(len(t),.002,.12);return PC[m,d/1.5]
def bas(m,d=.5): t=tt(d);f=hz(m);y=np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t);return y*np.exp(-t*3)*env(len(t),.004,.05)
brush=lambda:F(nz(.16),1800,8000)*np.exp(-tt(.16)*18)
kick=lambda:(np.sin(2*np.pi*(70*tt(.22)+60*(1-np.exp(-tt(.22)*30))/30))*np.exp(-tt(.22)*22)+.35*F(nz(.22),900,5000)*np.exp(-tt(.22)*90))
def crowd(d,a,r):y=F(nz(d),260,1500)+.4*F(nz(d),1500,3200);t=tt(d);y*=.75+.25*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return y*env(len(y),a,r)
_=None
# five travelling tunes (vibraphone, upright bass, brushes that sound like a slow train)
CH=dict(a=[(45,60,64,67),(38,60,65,69),(43,59,65,69),(36,59,64,67)],b=[(41,60,64,69),(43,59,62,69),(40,59,62,67),(45,60,64,67)],c=[(38,60,65,69),(43,59,65,71),(36,59,64,67),(45,61,64,67)],d=[(45,60,64,69),(41,60,65,69),(38,60,65,69),(40,56,62,68)],e=[(36,59,64,67),(45,60,64,67),(41,60,64,69),(43,60,65,69)])
ME=dict(a=[76,_,_,74,72,_,_,_,_,_,77,_,76,_,74,_,_,_,71,_,74,_,77,_,76,_,_,_,72,_,_,_],b=[_,_,72,_,76,_,81,_,79,_,_,_,74,_,_,_,_,_,71,_,74,_,79,_,76,_,72,_,_,_,_,_],c=[77,_,_,_,74,_,72,_,_,_,74,_,71,_,_,_,72,_,76,_,79,_,_,_,_,_,76,_,73,_,_,_],
 d=[76,_,_,_,_,_,72,_,77,_,_,_,_,_,_,_,74,_,_,_,77,_,_,_,76,_,_,_,74,_,_,_],e=[79,_,76,_,72,_,_,_,76,_,_,_,72,_,_,_,69,_,72,_,76,_,_,_,74,_,77,_,_,_,71,_])
KY='eabcadbceabcadbcabdcde';TR=[0,0,2,-2,3,0,-3,2,0,-2,3,0,2,-3,0,2,-2,0,3,-3,-2,0]
PL=[(f's{i}',KY[i],96 if KY[i]!='d' else 84,TR[i]) for i in range(22)]
QUIET=[(at(f's{i}.0'),at(f's{i}.1')+.5) for i in range(1,21)]+[(at('s19.3'),end('s19',3)+.6),(at('s20.1:he'),end('s20',1)+.2),(at('s15.2:There'),at('s15.2:There')+1.6)]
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
    if q=='flap':  # many small plates falling
        n=int(x or 17);
        for j in range(int(n*5)):
            u=t+rg.uniform(0,1)**1.25*(.55+n*.035);c=F(nz(.03),900,6500)*np.exp(-tt(.03)*190);put(fx,c,u,rg.uniform(.10,.24)*np.exp(-max(0,u-t)*.6),rg.uniform(-.4,.4))
    elif q=='lamp':y=np.sin(2*np.pi*(660)*tt(.22))*np.exp(-tt(.22)*24)+.4*F(nz(.22),1500,5000)*np.exp(-tt(.22)*160);put(fx,y,t,.16)
    elif q=='bell':
        for f,g in((784,1),(1568,.35),(2350,.14)):put(fx,np.sin(2*np.pi*f*tt(1.3))*np.exp(-tt(1.3)*4)*env(int(1.3*SR),.002,.2),t,.10*g)
        for f,g in((1047,1),(2094,.3)):put(fx,np.sin(2*np.pi*f*tt(1.5))*np.exp(-tt(1.5)*3.4)*env(int(1.5*SR),.002,.2),t+.16,.10*g)
    elif q=='clank':put(fx,F(nz(.3),300,2600)*np.exp(-tt(.3)*20),t,.28,p);put(fx,np.sin(2*np.pi*186*tt(.3))*np.exp(-tt(.3)*16),t,.16,p)
    elif q=='sign':put(fx,F(nz(.09),500,4200)*np.exp(-tt(.09)*60),t+.05,.24,p);put(fx,np.sin(2*np.pi*310*tt(.09))*np.exp(-tt(.09)*45),t+.05,.10,p)
    elif q=='print':put(fx,F(nz(.3),700,6500)*env(int(.3*SR),.1,.15),t-.05,.13,p)
    elif q=='pen':put(fx,F(nz(.38),1800,6500)*env(int(.38*SR),.04,.1)*(.6+.4*np.sin(tt(.38)*70)),t,.10,.2)
    elif q=='train':d=4.2;y=F(nz(d),90,700)*env(int(d*SR),1.2,1.6);put(fx,y,t,.13);[put(fx,F(nz(.08),200,1800)*np.exp(-tt(.08)*50),t+.6+j*.62+k,.20) for j in range(5) for k in(0,.13)]
J=[13,34,38,46,50,57,66,70,80,86] # joke lines, numbered as in script.txt
lf=np.zeros(N)
for k,n in enumerate(J):
    q=T['lines'][n-2];y,sr=sf.read(f'/home/user/alfie-video-kit/projects/studio_kit/sound/laugh_{k%4+1}.wav');y=resample_poly(y if y.ndim==1 else y.mean(1),SR,sr);a=int((q['end']+.05)*SR);nx=T['lines'][n-1]['start']
    m=min(len(y),int((nx-q['end']+.45)*SR),N-a);y=y[:m]/np.sqrt(np.mean(y**2));f=min(int(.5*SR),m//2);y[-f:]*=np.linspace(1,0,f);lf[a:a+m]+=y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.004]**2));V=rms(v);mus*=V*10**(-27.5/20)/rms(mus);kk=int(.12*SR);e=np.convolve(np.abs(v),np.ones(kk)/kk,'same');mus*=(1-.35*np.clip(e/(V*.6),0,1))[:,None];fx*=V/.12*.5
mx=np.stack([v,v],1)+mus+fx+(lf*V*10**(-11/20))[:,None];mx*=min(1,.9/np.abs(mx).max());mx[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None];sf.write('mix.wav',mx,SR);print('dur',round(D,2),'voice',round(20*np.log10(V),1),'music vs voice',round(20*np.log10(np.sqrt(np.mean(mus**2))/V),1),'fx peak vs voice peak',round(np.abs(fx).max()/np.abs(v).max(),2))
