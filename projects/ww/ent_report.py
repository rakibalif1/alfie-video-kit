import json,re,glob,os,sys
sys.path.insert(0,'/home/user/ww1-build/review')
import importlib.util
def tim(scene):
    t=open(f'/home/user/ww1video/segs3d/{scene}/index.html').read()
    L=json.loads(re.search(r'LINES\s*=\s*(\[.*?\]);',t,re.S).group(1)); D=float(re.search(r'DUR\s*=\s*([\d.]+)',t).group(1))
    return [(l['start'],l['dur'],l['who']) for l in L],D
DEN={'walk':2.4,'pop':0.9,'hop':1.8,'drop':1.7,'rocket':1.3,'spin':1.3,'dig':2.4}; DEX={'walk':2.2,'pop':0.8,'hop':1.6,'spin':1.1,'rocket':1.9,'balloon':2.8}
AL={'drop':'balloon','dig':'rocket'}
def dur(how,en,x,side):
    bx=(x-640)/118; dirp=(side=='left') if en else (side=='right'); D=max(3.5,(bx+9.2) if (en==dirp) else (9.2-bx))
    # en==(dir>0): enter from left -> dir>0 -> base+edge
    if how=='walk': return min(4.6,max(2,D/2.7))
    if how=='hop': return min(7,max(3,round(D/1.6)))*0.62
    return DEN[how] if en else DEX[AL.get(how,how)]
for f in sorted(glob.glob('/home/user/ww1video/specs/*.js')):
    n=os.path.basename(f)[:-3]; txt=open(f).read(); sp=json.loads(re.search(r'buildSceneI\("[^"]+", (.*)\);\s*$',txt,re.S).group(1))
    T,D=tim(n); xs={c['key']:c['x'] for c in sp['cast']}
    out=[]
    for b in sp['beats']:
        if b['t']!='enter': continue
        k=b['key']; side=b.get('from','left'); d=b.get('d') or dur(b['how'],True,xs[k],side)
        KF={'pop':.3,'drop':.36,'rocket':.72,'spin':.85,'dig':.6}; t0=(T[b['l']][0]-(0.15+KF[b['how']]*d if b['how'] in KF else d+0.1)) if 'l' in b else b.get('at',0); t0=max(0,t0)+b.get('dt',0)
        first=T[b['l']][0] if 'l' in b else None
        s=f"{k}:{b['how']}{'+'+b['cover'] if 'cover' in b else ''}({side}) {t0:.1f}-{t0+d:.1f}"
        if first is not None: s+=f" [ends {t0+d-first:+.1f}s vs line]"
        x=b.get('exit')
        if x:
            xs2=x.get('to','right'); how=x['how']; dx=x.get('d') or dur(how,False,xs[k],xs2)
            e0=(T[x['l']][0]+T[x['l']][1]+0.35) if 'l' in x else x.get('at',0); e0+=x.get('dt',0)
            s+=f" | exit:{how}({xs2}) {e0:.1f}-{e0+dx:.1f}"+(" OVER-DUR" if e0+dx>D else "")
        out.append(s)
    print(n,f"DUR {D:.1f}"); [print('   ',o) for o in out]
