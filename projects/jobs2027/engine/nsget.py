import json,urllib.request,os,time,subprocess
C={};R=subprocess.run("grep -rhoE 'negative-space[a-z0-9-]+' /home/user/alfie-video-kit/projects --include=*.txt --include=*.json --include=*.md | sort -u",shell=True,capture_output=True,text=True).stdout.split()
for l in open('ns.txt'):
    k,d,q,n=l.split();t,f,s=json.load(open(d+'/cc0.json'))[q][int(n)];b=os.path.basename(f)[:-4];C[k]=[f,'Negative Space','CC0']
    if b in R or b.replace('-thumb-1','') in R:print('USED BEFORE',k,b)
    o=f'../full/raw/{k}.jpg'
    if os.path.exists(o):continue
    for u in(f,t):
        try:x=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; studio-kit/1.0)'}),timeout=25).read();open(o,'wb').write(x);break
        except Exception as e:print(k,e)
    time.sleep(.4)
json.dump(C,open('../full/cc0used.json','w'),indent=0);print(len(C))
