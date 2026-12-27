# remap.py OLD.json : give cached voice lines the new line number after the script changed
import json,glob,os,shutil,sys
a=json.load(open(sys.argv[1]))['lines'] if 'lines' in json.load(open(sys.argv[1])) else json.load(open(sys.argv[1]));b=json.load(open('episode.json'));b=b['lines'] if 'lines' in b else b
F={int(os.path.basename(f).split('_')[1]):f for f in glob.glob('audio/cache/cb_*.npy')};k=lambda l:(l['say'],l['emotion'],l['who']);N={}
[N.setdefault(k(l),F[i]) for i,l in enumerate(a) if i in F];os.makedirs('audio/new',exist_ok=True);n=0
for i,l in enumerate(b):
    f=N.get(k(l))
    if f:p=os.path.basename(f).split('_',2);shutil.copy(f,f'audio/new/cb_{i:03d}_{p[2]}' if len(p[1])==3 else f'audio/new/cb_{i}_{p[2]}');n+=1
os.rename('audio/cache',f'audio/cache_{len(glob.glob("audio/cache*"))}o');os.rename('audio/new','audio/cache');print('kept',n,'of',len(b))
