"""photo_repeat.py VIDEO.md [OTHER.md ...]  -> FAILS if a background picture is used twice in the video; also lists pictures shared with the other videos given.
Owner rule (25 Dec 2026): a new picture every time, never the same picture again in one video. `python3 tools/photo_repeat.py fresh` lists kit photos never used in any video."""
import re,sys,glob,os,collections
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def use(f):
    o=[]
    for l in open(f,encoding='utf8'):
        m=re.match(r'\s+> (?:@\S+ )?bg (.+)',l)
        if m:o+=m[1].split()
        m=re.match(r'\s+> @\S+ pic (\S+)',l)
        if m:o.append(m[1])
    return o
if sys.argv[1]=='fresh':
    u={p for f in glob.glob(K+'/../*/video.md') for p in use(f)}
    print(' '.join(sorted(os.path.basename(p)[:-4] for p in glob.glob(K+'/photos/*.jpg') if os.path.basename(p)[:-4] not in u and '/scr_' not in p)));sys.exit()
u=use(sys.argv[1]);c={p:n for p,n in collections.Counter(u).items() if n>1}
print(len(u),'pictures,',len(set(u)),'different'+(', REPEATED: '+' '.join(f'{p}:{n}' for p,n in sorted(c.items(),key=lambda x:-x[1])) if c else ', no repeats OK'))
for g in sys.argv[2:]:
    s=set(u)&set(use(g));print('shared with',g.split('/')[-2]+':',' '.join(sorted(s)) or 'none')
sys.exit(bool(c))
