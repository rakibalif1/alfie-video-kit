import sys,json
L=json.load(open('tl.json'))['lines'];ts=[]
for a in sys.argv[2:]:
    i,f=a.split(':');l=L[int(i)];ts.append(round(l['start']+(l['end']-l['start'])*float(f),2))
n=int(sys.argv[1])
for k in range(n): open(f'ts{k}','w').write(','.join(map(str,ts[k::n])))
