import json,re,glob,os,subprocess
subprocess.run(['python3','/home/user/ww2-job/mk_tests_part2.py'],capture_output=True)
T=json.load(open('/home/user/ww2-job/work/p2/timing.json')); real=os.path.exists('/home/user/ww2p2video/audio/lines.json'); print('timings: ','REAL (lines.json)' if real else 'ESTIMATED (no voice yet)')
bad=0
for f in sorted(glob.glob('/home/user/ww2p2video/specs/*.js')):
    n=os.path.basename(f)[:-3]; txt=open(f).read(); m=re.search(r'buildSceneI\("[^"]+", (.*?)\);\n',txt,re.S); sp=json.loads(m.group(1))
    if 'chidi' in txt.lower(): print(n,'uses chidi'); bad+=1
    if n not in T: print('NO SCENE',n); bad+=1; continue
    t=T[n]; N=len(t)
    if not sp.get('mocap'): print(n,'mocap missing'); bad+=1
    for kind in ('beats','cam'):
        for b in sp.get(kind,[]):
            l=b.get('l')
            if l is None: continue
            if l>=N: print(n,kind,'l out of range',l,N); bad+=1; continue
            u=b.get('until')
            if u is not None and u>=N: print(n,kind,'until out of range',u); bad+=1
            if kind=='beats' and b['t'] in('card','list','head','stamp'):
                if b['t']=='card' or b['t']=='list':
                    h=b.get('h',60+52*len(b.get('items',[])) if b['t']=='list' else 100); y=b['y']
                    if y+h/2>590: print(n,'card in bottom 130px',b.get('html',b.get('title'))[:30],y,h); bad+=1
                if b['t']=='stamp': print(n,'stamp used (emotional pass: avoid)',b['text'])
            if kind=='beats' and b['t'] not in('hide','show','enter','exit','act'):
                st=t[l][0]+b.get('dt',0); end=(t[u][0]+t[u][1]) if u is not None else st+6
                if st>=end-0.3: print(n,'beat starts after its end',b['t'],l,b.get('dt'),'line dur',round(t[l][1],1)); bad+=1
                if b['t']=='list':
                    need=b['stagger']*len(b['items'])*0.8+0.4
                    if end-st<need: print(n,'list tight: avail %.1f need %.1f'%(end-st,need),b['title'])
                if b['t']=='map':
                    for p in b.get('pins',[])+b.get('arrows',[]):
                        if st+p.get('dt',0)>=end-0.5: print(n,'map item late',p.get('label'),p.get('dt'),'avail %.1f'%(end-st)); bad+=1
            if kind=='cam' and b.get('dt',0)>=t[l][1]: print(n,'cam dt beyond line',l,b['dt'],round(t[l][1],1))
print('problems',bad)
