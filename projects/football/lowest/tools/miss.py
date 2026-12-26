# miss.py : which 10 s pieces show a picture that is not there yet
import re,json,os,sys
S=open('/home/user/alfie-video-kit/projects/football/lowest/engine/film.js').read()
P=set(f[:-4] for f in os.listdir('/home/user/low/full/page/pics'));T0=float(os.environ.get('T0','-0.45'))
sh=json.load(open('/home/user/low/t1/shots.json'));K=sorted(set(re.findall(r"'([a-z]+\d*)'",S)));bad=set();need={}
want=[l.split(' |')[0] for l in open('/home/user/low/top.txt')]
W=[k for k in want if k not in P]
blk=re.split(r"\n(?=(?:CLUBAT.*?)?(?:shot|PR|Fr|scene|table|floors|VS)\()",S)
for a,b,n in sh:
    for q in blk:
        if ("('%s'"%n in q or "(%s,"%n in q):
            m=[k for k in W if "'%s'"%k in q]
            if m:
                for c in range(int((a-T0-.8)//10),int((b-T0+.8)//10)+1): bad.add(c);need.setdefault(c,set()).update(m)
if 'xnew2' in W: bad.add(21);need.setdefault(21,set()).add('xnew2')
print(' '.join(map(str,sorted(b for b in bad if b>=0))))
if len(sys.argv)>1: print(need)
