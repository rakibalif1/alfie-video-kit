import json,re,glob,os
sc={};cur=None
for ln in open('/home/user/ww1-build/shared/lines_by_scene.txt'):
    ln=ln.rstrip('\n')
    if ln.startswith('## '): cur=ln[3:].strip(); sc[cur]=[]
    elif ln.strip() and cur: sc[cur].append(ln)
L=json.load(open('/home/user/ww1video/audio/lines.json'))
tot=sum(len(v) for v in sc.values()); print('lines',tot,len(L))
idx=0;T={}
for k,v in sc.items():
    T[k]=[(L[idx+i]['start'],L[idx+i]['dur']) for i in range(len(v))] if idx+len(v)<=len(L) else None; idx+=len(v)
bad=0
for f in sorted(glob.glob('/home/user/ww1video/specs/*.js')):
    n=os.path.basename(f)[:-3]; txt=open(f).read(); m=re.search(r'buildSceneI\("[^"]+", (.*)\);\s*$',txt,re.S); sp=json.loads(m.group(1))
    if n not in T or T[n] is None: print('NO SCENE',n); bad+=1; continue
    t=T[n]; N=len(t); w=lambda l,dt=0:t[l][0]+dt
    for kind in ('beats','cam'):
        for b in sp.get(kind,[]):
            l=b.get('l'); 
            if l is None: continue
            if l>=N: print(n,kind,'l out of range',l,N); bad+=1; continue
            u=b.get('until'); 
            if u is not None and u>=N: print(n,kind,'until out of range',u); bad+=1
            if kind=='beats' and b['t'] not in('hide','show'):
                st=w(l,b.get('dt',0)); end=(t[u][0]+t[u][1]) if u is not None else st+6
                if st>=end-0.3: print(n,'beat starts after its end',b['t'],l,b.get('dt'),round(st-t[l][0],1),'line dur',round(t[l][1],1)); bad+=1
                if b['t']=='list': need=b['stagger']*len(b['items'])*0.8+0.4; av=end-st
                if b['t']=='list' and av<need: print(n,'list tight: avail %.1f need %.1f'%(av,need),b['title'])
                if b['t']=='map':
                    for p in b.get('pins',[])+b.get('arrows',[]):
                        if st+p.get('dt',0)>=end-0.5: print(n,'map item late',p.get('label'),p.get('dt'),'avail %.1f'%(end-st)); bad+=1
            if kind=='cam' and 'dt' in b and b['dt']>=t[l][1]: print(n,'cam dt beyond line',l,b['dt'],round(t[l][1],1))
print('problems',bad)
