"""vert_fit.py NAME ... : phone-shaped copy (photos/vert/NAME.jpg) of a drawn screen: finds the white card, scales it to fit between the top card and the characters' heads."""
import sys,os
from PIL import Image,ImageChops
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/photos/';BG=(223,230,239)
for n in sys.argv[1:]:
    i=Image.open(K+n+'.jpg').convert('RGB');d=ImageChops.difference(i,Image.new('RGB',i.size,BG)).convert('L').point(lambda v:255 if v>14 else 0);x0,y0,x1,y1=d.getbbox();c=i.crop((x0,y0,x1,y1))
    s=min(650/c.width,300/c.height);c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS);o=Image.new('RGB',(720,1280),i.getpixel((12,360)));o.paste(c,((720-c.width)//2,312));o.save(K+'vert/'+n+'.jpg',quality=90);print(n,c.size)
