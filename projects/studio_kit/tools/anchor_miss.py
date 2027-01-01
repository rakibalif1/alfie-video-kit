"""anchor_miss.py VIDEO.md -> words used as @anchors that are not said in that line, and photos that do not exist. Run before voicing."""
import re,sys,os
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,K)
from speech import parse
n=lambda s:re.sub(r'[^\w£]','',s.lower())
for sc in parse(sys.argv[1])['scenes']:
  for l in sc['lines']:
    w=[n(x if isinstance(x,str) else x[0]) for x in l['toks']]
    for b in l['beats']:
      m=re.match(r'@([^\s/]+)(?:/(\d))? (.*)',b)
      if m and m[1]!='0' and w.count(n(m[1]))<int(m[2] or 1): print('WORD',sc['id'],b,'|',l.get('text','')[:90])
      for x in re.findall(r'@([^\s|]+?)(?=\s*(?:\||$))',b[1:]):
        if n(x) not in w: print('LIST',sc['id'],b)
      q=re.search(r'(?:^|\s)bg (.+)$',b)
      if q:
        for p in q[1].split():
          if not os.path.exists(f'{K}/photos/{p}.jpg'): print('PHOTO',sc['id'],p)
