"""raw pictures of the Christmas job -> /home/user/xmas/full/page/pics (cropped, max 1500 px)"""
import os
from PIL import Image
S='/home/user/xmas-job/pics/d/';O='/home/user/xmas/full/page/pics/';os.makedirs(O,exist_ok=True)
A={'crowd1901':'crowd','dinner1958':'dinner'} # file name -> name in spec.js
B={'craven':(6,4,462,260),'bloomfield':(0,0,500,215),'preston':(40,212,1245,880),'bartram':(400,0,1420,1290)}
for f in sorted(os.listdir(S)):
    n=f[:-4];im=Image.open(S+f).convert('RGB')
    if n in B: im=im.crop(B[n])
    if max(im.size)>1500: im.thumbnail((1500,1500),Image.LANCZOS)
    elif max(im.size)<900: q=1100/max(im.size);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS)
    n=A.get(n,n);im.save(O+n+'.jpg',quality=90);print(n,im.size,round(im.width/im.height,2))
