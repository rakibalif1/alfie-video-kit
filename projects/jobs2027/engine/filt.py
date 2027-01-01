import json
D=json.load(open('/home/user/jobs/full/lic.json'));L=[];s=[]
for l in open('/home/user/jobs/full/want.txt'):
    k,n=[x.strip() for x in l.split('|',1)];d=D.get(n.replace('_',' '))
    if d and d['w']>=600:L.append(l)
    else:s.append(k)
open('/home/user/jobs/full/want.txt','w').writelines(L);print(len(L),'dropped',s)
