import sys,glob,os
from PIL import Image,ImageDraw
P=[p for p in sorted(glob.glob('page/pic/*.jpg')) if any(os.path.basename(p).startswith(a) for a in sys.argv[2:])];n=10
S=Image.new('RGB',(n*192,-(-len(P)//n)*170),'#222');d=ImageDraw.Draw(S)
for i,p in enumerate(P):
    im=Image.open(p);im.thumbnail((188,150));S.paste(im,(i%n*192,i//n*170));d.text((i%n*192+2,i//n*170+153),os.path.basename(p)[:-4]+' %dx%d'%Image.open(p).size,fill='#ff0')
S.save(sys.argv[1]);print(len(P),S.size)
