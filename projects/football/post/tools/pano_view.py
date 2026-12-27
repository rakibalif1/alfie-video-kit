import json,subprocess,sys,numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
from scipy.ndimage import map_coordinates as mc
def get(n,i):
    j=json.loads(subprocess.run(['curl','-s','-L','-m','40','https://api.panoramax.xyz/api/search?ids='+i],capture_output=True).stdout)['features'][0]
    subprocess.run(['curl','-s','-L','-m','90','-o',f'pano_{n}.jpg',j['assets']['hd']['href']]);print(n,Image.open(f'pano_{n}.jpg').size)
def view(n,out,yaw,pitch,fov,W,H):
    A=np.asarray(Image.open(f'pano_{n}.jpg').convert('RGB'));h,w=A.shape[:2];f=W/2/np.tan(np.radians(fov/2));x,y=np.meshgrid(np.arange(W)-W/2,np.arange(H)-H/2);p=np.radians(pitch)
    y2=y*np.cos(p)-f*np.sin(p);z2=y*np.sin(p)+f*np.cos(p);lon=np.arctan2(x,z2)+np.radians(yaw);lat=np.arctan2(y2,np.hypot(x,z2));u=(lon/(2*np.pi)+.5)%1*w;v=(lat/np.pi+.5)*h
    Image.fromarray(np.stack([mc(A[...,c],[v,u],order=1,mode='wrap') for c in range(3)],-1).astype('uint8')).save(out,quality=92)
