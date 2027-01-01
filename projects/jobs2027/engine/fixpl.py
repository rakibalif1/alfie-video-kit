import json,glob,os,math
P=json.load(open('plates.json'));S=json.load(open('shots.json'))
no='cab1 archmodel elecA jam4 office2 clock2 aircon2 motor3 exit1 exit2 fire11 phone2 tech1 scaf3 aircr2 hangar1 guard1 guard8 police12 police6 police7 police16 sig12 sig2 sig9 cab8 cab3 cab9 plat2 signal1 toddler2 grad2 crane12 air4'.split()
for k in no: P[k]=[]
P['elec1']=P['elec1'][2:]; P['lorry9']=P['lorry9'][:1]
json.dump(P,open('plates.json','w'))
keys={s[1] for s in S if P.get(s[1])}
for k in keys:
    for f in glob.glob(f'raw/{k}.*'): os.utime(f)
pieces=set()
for l,k,d,t in S:
    if k in keys:
        for i in range(int(max(0,t-.5)//10),int((t+d+.5)//10)+1): pieces.add(i)
open('redo.txt','w').write(' '.join('%04d'%i for i in sorted(pieces)));print(len(keys),'pictures',len(pieces),'of 47 pieces')
