import cv2,numpy as np
im=cv2.imread('assets/grad_crop.jpg');h,w=im.shape[:2]
mask=np.zeros((h,w),np.uint8)
rect=(8,100,w-30,h-110)  # x,y,w,h around figure (cap top ~110)
bg=np.zeros((1,65));fg=np.zeros((1,65))
# seed: sure background = left/right margins, sure fg = gown centre
mask[:]=cv2.GC_PR_BGD
mask[:60,:]=cv2.GC_BGD
mask[:, :14]=cv2.GC_BGD
cv2.rectangle(mask,(280,420),(560,900),cv2.GC_FC if hasattr(cv2,'GC_FC') else cv2.GC_FGD,-1)
cv2.rectangle(mask,(330,190),(500,330),cv2.GC_FGD,-1)   # face
cv2.grabCut(im,mask,None,bg,fg,6,cv2.GC_INIT_WITH_MASK)
m=((mask==1)|(mask==3)).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(m);k=1+np.argmax(st[1:,4]);m=((lab==k)*255).astype(np.uint8)
m=cv2.GaussianBlur(m,(5,5),0)
g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
g=cv2.createCLAHE(2.0,(8,8)).apply(g);g=cv2.bilateralFilter(cv2.medianBlur(g,9),11,50,11)
# posterise 4 tones -> brand palette (navy, blue, saffron-cream, cream)
# smooth gradient map (navy -> blue -> warm tan -> cream), then 6 soft tone steps: painted, no blotches
gs=g.astype(float)/255.
xs=[0,.28,.55,.8,1.0]
cols=np.array([[0x3D,0x21,0x14],[0x73,0x4B,0x2D],[0x7D,0x9C,0xD0],[0xB6,0xD4,0xF0],[0xE8,0xF1,0xF8]],float) # BGR navy, blue, warm tan, light, cream
gs=np.floor(gs*6)/5.0
tone=np.stack([np.interp(gs,xs,cols[:,c]) for c in range(3)],-1).astype(np.uint8)
tone=cv2.GaussianBlur(tone,(3,3),0)
# ink contour = dilated mask edge
edge=cv2.dilate(m,np.ones((7,7),np.uint8))-cv2.erode(m,np.ones((3,3),np.uint8))
ink=np.zeros_like(tone);ink[:]=(0x1B,0x16,0x13)
out=tone.copy()
# sticker rim (cream) + ink outline
rim=cv2.dilate((m>128).astype(np.uint8)*255,np.ones((21,21),np.uint8))
rgba=np.dstack([out,m]);
base=np.zeros((h,w,4),np.uint8);base[...,:3]=(0xE1,0xED,0xF4);base[...,3]=rim
ol=cv2.dilate((rim>128).astype(np.uint8)*255,np.ones((7,7),np.uint8))
b2=np.zeros((h,w,4),np.uint8);b2[...,:3]=(0x13,0x16,0x1B);b2[...,3]=ol
def over(a,b):
    al=b[...,3:4]/255.;a=a.astype(float);b=b.astype(float);a[...,:3]=a[...,:3]*(1-al)+b[...,:3]*al;a[...,3:4]=np.maximum(a[...,3:4],b[...,3:4]);return a
r=over(b2,base);r=over(r,np.dstack([out,m]))
ys,xs=np.where(r[...,3]>10);r=r[ys.min():ys.max()+1,xs.min():xs.max()+1]
H=r.shape[0];fade=np.clip((H-r.shape[0]*0+0)*0+1,0,1)
r=r[:int(H*.88)];yy=np.arange(r.shape[0])[:,None];f=np.clip((r.shape[0]-yy)/150.,0,1);r[...,3]=r[...,3]*f
cv2.imwrite('assets/grad_cut.png',np.clip(r,0,255).astype(np.uint8));print(r.shape)
