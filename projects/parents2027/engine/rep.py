import json,glob,os
def load():
    W={l.split('|')[0].strip():l.split('|',1)[1].strip().replace('_',' ') for l in open('want_all.txt') if '|' in l};C=json.load(open('cc0used.json'))
    nm=lambda u: C[u][0].split('/')[-1] if u in C else W.get(u)
    old=set()
    for f in glob.glob('/home/user/alfie-video-kit/projects/**/CREDITS*.txt',recursive=True):
        if '/parents2027/' not in f: old|={l.split('|')[0].strip() for l in open(f,errors='ignore') if '|' in l}
    return nm,old
nm,old=load();s=json.load(open('shots.json'));sp=open('page/spec.js').read()+open('page/extra.js').read()
rep=sorted({u for u in s if nm(u) in old});have=[f[:-4] for f in os.listdir('page/pic')]
mine={nm(u) for u in s}
spare=sorted(u for u in have if u not in s and nm(u) and nm(u) not in old and nm(u) not in mine and f"'{u}'" not in sp and f"'{u}@" not in sp)
print('REPEAT',rep);print('NOCREDIT',sorted(u for u in s if not nm(u)));print('SPARE',len(spare))
json.dump(spare,open('spare.json','w'))
