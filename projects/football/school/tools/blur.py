"""Blurs club crests in raw photos (box = left,top,right,bottom as parts). Keeps KEY_o.jpg untouched."""
import os,shutil,glob
from PIL import Image,ImageFilter,ImageDraw
W='/home/user/school/raw/'
B={'s03a1':[(.64,.30,.74,.44)],'s09a1':[(.77,.65,.82,.79)],'s15a1':[(.515,.45,.57,.56)],'s17a1':[(.525,.17,.64,.525)],'s18b2':[(.35,.53,.48,.66)],'s19a1':[(.60,.615,.645,.685)],'s18c1x':[(.395,.165,.462,.265)]}
if __name__=='__main__':
    for k,bs in B.items():
        o=W+k+'_o.jpg';os.path.exists(o) or shutil.copy(W+k+'.jpg',o);I=Image.open(o).convert('RGB');w,h=I.size
        for a,b,c,d in bs:
            q=[int(a*w),int(b*h),int(c*w),int(d*h)];z=(q[2]-q[0],q[3]-q[1]);r=max(8,min(z)/5);G=I.crop(q).filter(ImageFilter.GaussianBlur(r));m=Image.new('L',z,0);e=int(min(z)*.06)+2;ImageDraw.Draw(m).rounded_rectangle((e,e,z[0]-e,z[1]-e),e*3,fill=255);I.paste(G,q[:2],m.filter(ImageFilter.GaussianBlur(e)))
        I.save(W+k+'.jpg',quality=94)
