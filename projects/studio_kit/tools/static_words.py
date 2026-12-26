"""static_words.py V -> for every 'static' warning of scene.mjs: the words said in that still part, so a new `> @word bg PHOTO` or card can go there"""
import json,sys,subprocess,os,re
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=sys.argv[1];T=json.load(open(V+'/timeline.json'))
o=subprocess.run(['node',K+'/engine/scene.mjs',V],capture_output=True,text=True).stdout
print('\n'.join(l for l in o.splitlines() if 'static' not in l and l.strip()))
for s,d,a in re.findall(r'(s\d+): static ([\d.]+)s from ([\d.]+)s',o):
    S=next(x for x in T['scenes'] if x['id']==s);a=float(a)+S['t0'];b=a+float(d)
    print(s,d,'|',' '.join(k['w'] for l in S['lines'] for k in l['toks'] if a-.1<=k['a']<b))
