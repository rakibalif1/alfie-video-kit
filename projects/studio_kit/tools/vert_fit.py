"""vert_fit.py NAME ... : phone-shaped copy (photos/vert/NAME.jpg) of a drawn screen: finds the white card, scales it to fit between the top card and the characters' heads."""
import sys,os
from PIL import Image,ImageChops,ImageDraw,ImageFilter
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/photos/';BG=(223,230,239)
for n in sys.argv[1:]:
    i=Image.open(K+n+'.jpg').convert('RGB')
    if sum(abs(a-b) for a,b in zip(i.getpixel((12,360)),BG))>12: # screen on a blurred photo (screens_lib.js): take the text area, feather its edge over the same photo
        s=700/844;f=i.resize((round(1280*s),round(720*s)),Image.LANCZOS);X=10-round(218*s);Y=300-round(204*s);o=Image.new('RGB',(720,1280))  # same picture, its empty top and bottom strips stretched to fill the phone, so no band shows
        t=f.crop((0,0,f.width,90)).transpose(Image.FLIP_TOP_BOTTOM).resize((f.width,Y));e=f.crop((0,f.height-90,f.width,f.height)).transpose(Image.FLIP_TOP_BOTTOM).resize((f.width,1280-Y-f.height))
        for q,y in ((t,0),(f,Y),(e,Y+f.height)):o.paste(q,(X,y))
        g=o.filter(ImageFilter.GaussianBlur(24));m=Image.new('L',o.size,0);ImageDraw.Draw(m).rectangle((0,Y+60,720,Y+f.height-60),fill=255);g.paste(o,(0,0),m.filter(ImageFilter.GaussianBlur(22)));g.save(K+'vert/'+n+'.jpg',quality=90);print(n);continue
    d=ImageChops.difference(i,Image.new('RGB',i.size,BG)).convert('L').point(lambda v:255 if v>14 else 0);x0,y0,x1,y1=d.getbbox();c=i.crop((x0,y0,x1,y1))
    s=min(650/c.width,300/c.height);c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS);o=Image.new('RGB',(720,1280),i.getpixel((12,360)));o.paste(c,((720-c.width)//2,312));o.save(K+'vert/'+n+'.jpg',quality=90);print(n,c.size)
