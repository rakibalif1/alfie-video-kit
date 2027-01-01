import glob,sys
from PIL import Image,ImageDraw
F=sorted(glob.glob(sys.argv[1]+'/*.jpg'));a=int(sys.argv[3]) if len(sys.argv)>3 else 0;n=int(sys.argv[4]) if len(sys.argv)>4 else 28;F=F[a:a+n];C=4;S=Image.new('RGB',(C*490,((len(F)+C-1)//C)*296));D=ImageDraw.Draw(S)
for i,f in enumerate(F): S.paste(Image.open(f).resize((486,273)),(i%C*490,i//C*296));D.text((i%C*490+4,i//C*296+276),f.split('/')[-1][:-4],fill='yellow')
S.save(sys.argv[2],quality=84);print(len(F))
