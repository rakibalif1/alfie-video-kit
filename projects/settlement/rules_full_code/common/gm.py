# brand gradient-map for photos: python3 gm.py in out x0 y0 x1 y1 (fractions) W H [mix]
import sys,numpy as np,cv2
from PIL import Image
def gm(src,out,box,W,H,mix=.18):
    im=cv2.imread(src);h,w=im.shape[:2];x0,y0,x1,y1=box
    im=im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)];h2,w2=im.shape[:2];ar=W/H
    if w2/h2>ar: nw=int(h2*ar);xo=(w2-nw)//2;im=im[:,xo:xo+nw]
    else: nh=int(w2/ar);yo=(h2-nh)//2;im=im[yo:yo+nh]
    im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);g=cv2.createCLAHE(2.0,(8,8)).apply(g);g=cv2.bilateralFilter(cv2.medianBlur(g,5),9,45,9)
    gs=np.floor(g.astype(float)/255.*7)/6.0;gs=np.clip(gs,0,1)
    xs=[0,.28,.55,.8,1.0];cols=np.array([[0x14,0x21,0x3D],[0x2D,0x4B,0x73],[0xD0,0x9C,0x7D],[0xF0,0xD4,0xB6],[0xF8,0xF1,0xE8]],float)
    t=np.stack([np.interp(gs,xs,cols[:,c]) for c in range(3)],-1)
    o=cv2.cvtColor(im,cv2.COLOR_BGR2RGB).astype(float)
    r=np.clip(t*(1-mix)+o*mix,0,255).astype(np.uint8)
    Image.fromarray(r).save(out,quality=92)
if __name__=='__main__':
    a=sys.argv;gm(a[1],a[2],tuple(map(float,a[3:7])),int(a[7]),int(a[8]),float(a[9]) if len(a)>9 else .18)
