#!/usr/bin/env python3
"""Joke check. python3 tools/jokes.py ../NAME/video.md   -> FAILS on retired names, reused names and the worn-out shape.
python3 tools/jokes.py all  -> every joke ever used (read it BEFORE writing new ones)."""
import re,sys,glob,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
RETIRED='Michael Jackson|moonwalk|Batman|Superman|Spider-?Man|King Charles|Titanic|Iron Man|Nolan|Hulk|James Bond|Harry Potter'
NAMES=RETIRED+'|Cinderella|Elon Musk|Usain Bolt|Game of Thrones|Mandela|Sherlock|Shakira|Beyonce|Einstein|Messi|Ronaldo|Avengers|Marvel|Thor|Dracula|Santa'
def L(f): return [(m[1],re.sub(r'^\[[\w-]+\] ','',m[2])) for m in re.finditer(r'^([A-Z]{2,}): (.+)$',open(f,encoding='utf8').read(),re.M)]
def J(f):
    l=L(f); return [(l[i-1][1] if i else '',t) for i,(w,t) in enumerate(l) if '[JOKE]' in t]
if sys.argv[1]=='all':
    for f in sorted(glob.glob(R+'/*/video.md')):
        print('##',f.split('/')[-2]); [print('  -',a,'/',b) for a,b in J(f)]
    sys.exit()
f=os.path.realpath(sys.argv[1]);t=open(f,encoding='utf8').read();bad=0
used={n.lower():os.path.basename(os.path.dirname(g)) for g in glob.glob(R+'/*/video.md') if os.path.realpath(g)!=f for n in re.findall(NAMES,open(g,encoding='utf8').read(),re.I)}
for n in sorted(set(x.lower() for x in re.findall(NAMES,t,re.I))):
    if n in used or re.fullmatch(RETIRED,n,re.I): bad+=1;print('FAIL retired or used name:',n,'(in',used.get(n,'retired list')+')')
if len(set(re.findall(NAMES,t,re.I)))>1: bad+=1;print('FAIL more than one celebrity in one video')
for a in ('moonwalk','gag bat','gag web','gag crown','gag ship','gag power'):
    if a in t: bad+=1;print('FAIL old visual gag:',a)
j=J(f);x=[b for a,b in j if re.search(r', [A-Z][a-z]+\.',b)]
if len(x)>1: bad+=1;print('FAIL "..., Alfie." punchline used',len(x),'times')
print(len(j),'jokes','OK' if not bad else 'NEEDS WORK');sys.exit(bad>0)
