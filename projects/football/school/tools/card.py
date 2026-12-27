"""card.py OUT.jpg IN.jpg [x0,y0,x1,y1] : small or tall photo as a white-framed print on a blurred copy of itself (1600x900), so a 330 px face stays sharp. The print stands left of the middle"""
import sys
from PIL import Image,ImageFilter,ImageOps,ImageDraw,ImageEnhance
o,i=sys.argv[1:3];I=ImageOps.exif_transpose(Image.open(i)).convert('RGB')
if len(sys.argv)>3: b=[float(v) for v in sys.argv[3].split(',')];I=I.crop((int(b[0]*I.width),int(b[1]*I.height),int(b[2]*I.width),int(b[3]*I.height)))
B=ImageEnhance.Brightness(ImageOps.fit(I,(1600,900)).filter(ImageFilter.GaussianBlur(34))).enhance(.62)
k=min(720/I.height,1150/I.width);P=I.resize((round(I.width*k),round(I.height*k)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2));P=ImageOps.expand(P,18,'#f6f1e4').convert('RGBA').rotate(-2.2,expand=True,resample=Image.BICUBIC)
x,y=(1600-P.width)//2,max(16,(900-P.height)//2-10);s=Image.new('RGBA',B.size);s.paste((0,0,0,190),(x+10,y+22,x+P.width-10,y+P.height),None);B=B.convert('RGBA');B.alpha_composite(s.filter(ImageFilter.GaussianBlur(22)));B.alpha_composite(P,(x,y));B.convert('RGB').save(o,quality=92)
