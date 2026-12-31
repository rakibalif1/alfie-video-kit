# samepic.py USED.json RAWDIR : finds the same photo in older films by looking at the pictures (names differ between archives)
import sys,json,glob,os
import numpy as np
from PIL import Image
def h(f):
    try:I=Image.open(f);I.draft('L',(96,96));a=np.asarray(I.convert('L').resize((17,16)),float)
    except Exception:return None
    return (a[:,1:]>a[:,:-1]).ravel()
me=os.path.abspath(sys.argv[2]);K=json.load(open(sys.argv[1]))
A={k:h(glob.glob(f'{me}/{k}.*')[0]) for k in K if glob.glob(f'{me}/{k}.*')}
O=[f for d in glob.glob('/home/user/*/') if not me.startswith(d) for p in('raw','full/raw','photos') for f in glob.glob(d+p+'/*.*') if f.lower().endswith(('jpg','jpeg','png'))]
H=[(f,x) for f in O if (x:=h(f)) is not None];M=np.array([x for _,x in H]);print(len(A),'pictures against',len(H))
for k,a in A.items():
    d=(M!=a).sum(1)
    for i in np.argsort(d)[:2]:
        if d[i]<=26:print(k,int(d[i]),H[i][0][11:])
