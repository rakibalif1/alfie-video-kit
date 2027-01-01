import glob,os,sys,json
from PIL import Image,ImageDraw,ImageOps
D=set(open('seen.txt').read().split()) if os.path.exists('seen.txt') else set()
F=[f for f in sorted(glob.glob('raw/*.jpg')) if os.path.basename(f)[:-4] not in D][:56]
S=Image.new('RGB',(1680,((len(F)+6)//7)*180));d=ImageDraw.Draw(S)
for i,f in enumerate(F):
    I=ImageOps.exif_transpose(Image.open(f)).convert('RGB');w=I.size;I.thumbnail((238,162));S.paste(I,(i%7*240,i//7*180));d.text((i%7*240+3,i//7*180+164),os.path.basename(f)[:-4]+' %dx%d'%w,fill='yellow')
S.save(sys.argv[1],quality=80);open('seen.txt','a').write(' '.join(os.path.basename(f)[:-4] for f in F)+'\n');print(len(F))
