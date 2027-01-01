# relines.py [list]  (run in the film's folder, asrvenv): lines whose word times are squeezed are heard again one by one and put back into full/words.json; then run timing.py again
import json,subprocess,sys,os
T=json.load(open('full/tl.json'))['lines'];W=json.load(open('full/words.json'));bad=[]
for i,l in enumerate(T):
    w=[a for a,_ in l['words']];n=len(w)
    if n>3 and (w[0]-l['start']>.7 or l['end']-w[-1]>2.2 or min((w[j+3]-w[j] for j in range(n-3)),default=9)<.22): bad.append(i)
print('squeezed',bad)
if not bad or 'list' in sys.argv: sys.exit()
subprocess.run([os.path.expanduser('~/.alfie/asrvenv/bin/python'),os.path.dirname(os.path.abspath(__file__))+'/lineasr.py','small.en',','.join(map(str,bad))],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
A=json.load(open('full/audio/lines.json'));SP=float(os.environ.get('TEMPO',1.08))
for k,v in json.load(open('lineasr_some.json')).items():
    l=T[int(k)];o=A[int(k)]['start']/SP-l['start'];a,b=l['start']-.15+o,l['end']+.15+o;W=[w for w in W if not a<=(w[0]+w[1])/2<b]  # words.json runs on the time of vo.wav, tl.json on the time of the film
    W+=[[max(s+o,a),(v[j+1][0] if j+1<len(v) else l['end'])+o,x] for j,(s,x) in enumerate(v)]
json.dump(sorted(W),open('full/words.json','w'))
