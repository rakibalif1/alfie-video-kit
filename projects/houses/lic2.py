# licences for want_all.txt in small polite batches, then want.txt = free + wide enough
import subprocess,json,re,time,collections
W=[l.split(' | ',1) for l in open('want_all.txt').read().split('\n') if l]
def ok(d):return d and re.search(r'CC0|CC BY|Public domain|PD',d['lic'],re.I) and not re.search('NC|ND',d['lic']) and d['w']>=1000 and d['w']>=d['h']*.95 and d['by']
for n in range(14):
    open('want.txt','w').write(''.join(f'{k} | {f}\n' for k,f in W))
    subprocess.run(['python3','lic.py'],capture_output=True,timeout=300)
    D=json.load(open('lic.json'));L=[f'{k} | {f}' for k,f in W if ok(D.get(f))]
    open('want.txt','w').write('\n'.join(L)+'\n')
    left=sum(f not in D for k,f in W);print(n,len(L),'left',left,flush=True)
    if left<15:break
    time.sleep(70)
