import cv2,numpy as np
def treat(src,dst,w=1000):
    im=cv2.imread(src);h0,w0=im.shape[:2];im=cv2.resize(im,(w,int(h0*w/w0)),interpolation=cv2.INTER_AREA)
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);g=cv2.createCLAHE(2.0,(8,8)).apply(g);g=cv2.bilateralFilter(cv2.medianBlur(g,5),9,40,9)
    gs=np.floor(g.astype(float)/255*7)/6
    xs=[0,.28,.55,.8,1.0];cols=np.array([[0x3D,0x21,0x14],[0x73,0x4B,0x2D],[0x7D,0x9C,0xD0],[0xB6,0xD4,0xF0],[0xE8,0xF1,0xF8]],float)
    tone=np.stack([np.interp(gs,xs,cols[:,c]) for c in range(3)],-1)
    out=(tone*.7+im*.3).clip(0,255).astype(np.uint8)
    out=cv2.copyMakeBorder(out,4,4,4,4,cv2.BORDER_CONSTANT,value=(0x13,0x16,0x1B))
    out=cv2.copyMakeBorder(out,16,16,16,16,cv2.BORDER_CONSTANT,value=(0xE1,0xED,0xF4))
    out=cv2.copyMakeBorder(out,4,4,4,4,cv2.BORDER_CONSTANT,value=(0x13,0x16,0x1B))
    cv2.imwrite(dst,out);print(dst,out.shape)
treat('assets/closed_corner.jpg','assets/ph_corner.png');treat('assets/closed_sign.jpg','assets/ph_sign.png',760);treat('assets/signature.jpg','assets/ph_sig.png',1000)
