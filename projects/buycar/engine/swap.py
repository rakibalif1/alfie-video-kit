import json,re,shutil,os
I='/home/user/ins3/full/'
M=dict(goat='ni481',n_clock='yo814',n_desks='wm676',n_dice='wm670',n_door='so174',n_handsh='ou421',n_phpink='se265',n_reddoor='ni463',n_wing='yo358',n_wrench='cardrid',ne252='ne239',sw121='ab214',hi137='yo346',lo799='lo514',g_garagex7n='ni452')
W=open(I+'want_all.txt').read().split('\n');C=json.load(open(I+'cc0used.json'));L=json.load(open(I+'lic.json'))
w=open('want_all.txt').read();c=json.load(open('cc0used.json'));l=json.load(open('lic.json'));P=json.load(open('plates.json'))
for k in M.values():
    if k=='cardrid':continue
    shutil.copy(I+f'page/pic/{k}.jpg','raw/');P[k]=[]
    w+='\n'+next((x for x in W if x.split('|')[0].strip()==k),'')
    if k in C:c[k]=C[k]
for k,v in L.items():l.setdefault(k,v)
open('want_all.txt','w').write(w);json.dump(c,open('cc0used.json','w'));json.dump(l,open('lic.json','w'));json.dump(P,open('plates.json','w'))
for f in('page/spec.js','page/extra.js'):
    s=open(f).read()
    for a,b in M.items():s=re.sub(r'''(['"])%s(['"@])'''%a,lambda m:m[1]+b+m[2],s)
    open(f,'w').write(s)
