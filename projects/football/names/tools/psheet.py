import sys
from PIL import Image,ImageDraw
F=sys.argv[2:];C=8;A=Image.new('RGB',(C*200,-(-len(F)//C)*160));D=ImageDraw.Draw(A)
for i,f in enumerate(F):
    try:I=Image.open(f).convert('RGB')
    except Exception: continue
    s=I.size;I.thumbnail((196,142));x,y=i%C*200,i//C*160;A.paste(I,(x,y));D.text((x+2,y+144),f.split('/')[-1][:-4]+' %dx%d'%s,fill='yellow')
A.save(sys.argv[1],quality=85)
