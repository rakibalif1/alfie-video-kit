"""Blurs club crests in the raw photos (box = left,top,right,bottom as parts of the picture). Keeps the untouched file next to it as KEY_o.jpg."""
import os
from PIL import Image,ImageFilter,ImageDraw
W='/home/user/houses/raw/'
B={'tot_6':[(.47,.21,.56,.32)],'ful_6':[(.215,.6,.295,.74)],'ful4':[(.41,.11,.485,.29)],'liv_9':[(.34,.51,.395,.585),(.235,.51,.285,.6),(.755,.52,.79,.6)],'avl2':[(.415,.465,.455,.53)],'ars3':[(.54,.44,.67,.76)],'sun_3':[(.29,.3,.45,.53)],'liv_7':[(.27,.48,.325,.58)],'ful3':[(.055,.7,.1,.79)]}
for k,bs in B.items():
    o=W+k+'_o.jpg'
    if not os.path.exists(o): os.rename(W+k+'.jpg',o)
    im=Image.open(o).convert('RGB');w,h=im.size;m=Image.new('L',im.size,0);d=ImageDraw.Draw(m)
    for a,b,c,e in bs: d.ellipse((a*w,b*h,c*w,e*h),fill=255)
    im.paste(im.filter(ImageFilter.GaussianBlur(w/45)),(0,0),m.filter(ImageFilter.GaussianBlur(w/160)));im.save(W+k+'.jpg',quality=95)
