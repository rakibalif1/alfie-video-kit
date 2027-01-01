"""Blurs club crests in raw photos (box = left,top,right,bottom as parts). Keeps KEY_o.jpg untouched."""
import os,shutil,glob
from PIL import Image,ImageFilter,ImageDraw
W='/home/user/school/raw/'
B=dict(f_high3=[(.15,.36,.285,.43),(.8,.36,.96,.445)],f_wim22=[(.25,.265,.322,.385)],o_qpr=[(.12,.33,.21,.46)],o_carrow=[(.635,.33,.69,.44)],f_cov04=[(.255,.3,.335,.43),(0,.47,.045,.53)],o_saints2=[(.695,.32,.785,.445),(.205,.495,.24,.555)],f_ever1=[(.012,.38,.152,.565),(.5,.485,.558,.57)],o_afcw16=[(.25,.43,.315,.53),(.32,.44,.375,.5)],f_boro1=[(.41,.46,.455,.535),(.768,.49,.803,.555),(.0,.36,.14,.52)])
if __name__=='__main__':
    for k,bs in B.items():
        o=W+k+'_o.jpg';os.path.exists(o) or shutil.copy(W+k+'.jpg',o);I=Image.open(o).convert('RGB');w,h=I.size
        for a,b,c,d in bs:
            q=[int(a*w),int(b*h),int(c*w),int(d*h)];z=(q[2]-q[0],q[3]-q[1]);r=max(8,min(z)/5);G=I.crop(q).filter(ImageFilter.GaussianBlur(r));m=Image.new('L',z,0);e=int(min(z)*.06)+2;ImageDraw.Draw(m).rounded_rectangle((e,e,z[0]-e,z[1]-e),e*3,fill=255);I.paste(G,q[:2],m.filter(ImageFilter.GaussianBlur(e)))
        I.save(W+k+'.jpg',quality=94)
