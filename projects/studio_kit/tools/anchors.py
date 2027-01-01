"""anchors.py VIDEO.md  -> beats tied to a word that is said more than once in the line (the FIRST use counts; write @word/2 for the second). Check each one by eye."""
import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from speech import parse
n=lambda s:re.sub(r'[^\w£]','',s.lower())
for sc in parse(sys.argv[1])['scenes']:
  for l in sc['lines']:
    w=[n(x if isinstance(x,str) else x[0]) for x in l['toks']]
    for b in l['beats']:
      m=re.match(r'@([^\s/]+) (.*)',b)
      if m and m[1]!='0' and w.count(n(m[1]))>1: print(sc['id'],b,'|',l.get('text','')[:200])
