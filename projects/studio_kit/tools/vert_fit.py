"""vert_fit.py NAME ... : phone-shaped copy (photos/vert/NAME.jpg) of a drawn screen: finds the white card, scales it to fit between the top card and the characters' heads."""
import sys,os
from PIL import Image,ImageChops,ImageDraw,ImageFilter
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/photos/';BG=(223,230,239)
for n in sys.argv[1:]:
    i=Image.open(K+n+'.jpg').convert('RGB')
    if sum(abs(a-b) for a,b in zip(i.getpixel((12,360)),BG))>12: # screen on a blurred photo (screens_lib.js): take the text area, feather its edge over the same photo
        c=i.crop((218,204,1062,594));s=700/c.width;c=c.resize((700,round(c.height*s)),Image.LANCZOS);o=i.crop((0,0,210,720)).resize((720,1280)).filter(ImageFilter.GaussianBlur(30));m=Image.new('L',c.size,0);ImageDraw.Draw(m).rounded_rectangle((14,14,c.width-15,c.height-15),20,fill=255);o.paste(c,(10,300),m.filter(ImageFilter.GaussianBlur(7)));o.save(K+'vert/'+n+'.jpg',quality=90);print(n,c.size);continue
    d=ImageChops.difference(i,Image.new('RGB',i.size,BG)).convert('L').point(lambda v:255 if v>14 else 0);x0,y0,x1,y1=d.getbbox();c=i.crop((x0,y0,x1,y1))
    s=min(650/c.width,300/c.height);c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS);o=Image.new('RGB',(720,1280),i.getpixel((12,360)));o.paste(c,((720-c.width)//2,312));o.save(K+'vert/'+n+'.jpg',quality=90);print(n,c.size)
