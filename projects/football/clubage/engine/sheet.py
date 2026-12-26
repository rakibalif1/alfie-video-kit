import sys,glob
from PIL import Image,ImageDraw
d,o,c,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);F=sorted(glob.glob(d+'/*.jpg'));a,b=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (0,len(F));F=F[a:b]
I=[Image.open(f).convert('RGB') for f in F];h=round(w*I[0].height/I[0].width);S=Image.new('RGB',(c*w,(len(F)+c-1)//c*h));D=ImageDraw.Draw(S)
for i,(f,im) in enumerate(zip(F,I)): S.paste(im.resize((w,h)),(i%c*w,i//c*h));D.text((i%c*w+4,i//c*h+3),f.split('/')[-1][:-4],fill='#ff0')
S.save(o,quality=86)
