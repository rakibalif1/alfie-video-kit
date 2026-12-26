# pano.py : flat views out of 360 photos.  sheet: 8 directions each | keep name:yaw:pitch:fov=new
import json,subprocess,io,sys,os,numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import map_coordinates as mc
from concurrent.futures import ThreadPoolExecutor as TP
C=dict(beehive='bhigh#19',klof1='wloftus#8',klof2='wloftus#38',klof3='wloftus#26',kbus='griffin#14',khouses='griffin#6',kbend='griffin#24',khigh='bhigh#53',kkew2='kew#8',kful1='craven#20',kful2='craven#21',khigh1='highbury#3',khigh2='highbury#14')
os.makedirs('pano',exist_ok=True)
def src(n):
    f=f'pano/{n}.jpg'
    if not os.path.exists(f):
        k,i=C[n].split('#');r=json.load(open(f'kv/{k}.json'))[int(i)];open(f,'wb').write(subprocess.run(['curl','-s','-L','-m','50',r['url']],capture_output=True).stdout)
    return Image.open(f).convert('RGB')
def view(A,yaw,pitch,fov,W,H):
    h,w=A.shape[:2];f=W/2/np.tan(np.radians(fov/2));x,y=np.meshgrid(np.arange(W)-W/2,np.arange(H)-H/2);z=np.full_like(x,f,dtype=float);p=np.radians(pitch);y2=y*np.cos(p)-z*np.sin(p);z2=y*np.sin(p)+z*np.cos(p)
    lon=np.arctan2(x,z2)+np.radians(yaw);lat=np.arctan2(y2,np.hypot(x,z2));u=(lon/(2*np.pi)+.5)%1*w;v=(lat/np.pi+.5)*h
    return np.stack([mc(A[...,c],[v,u],order=1,mode='wrap') for c in range(3)],-1).astype('uint8')
if sys.argv[1]=='sheet':
    N=sys.argv[3:]
    def row(n):
        I=src(n);I.thumbnail((1600,1600));A=np.asarray(I);return [Image.fromarray(view(A,y,6,75,240,135)) for y in range(-180,180,45)]
    with TP(4) as p: R=list(p.map(row,N))
    S=Image.new('RGB',(1920,150*len(N)));d=ImageDraw.Draw(S)
    for j,(n,r) in enumerate(zip(N,R)):
        for i,v in enumerate(r): S.paste(v,(i*240,j*150));d.text((i*240+3,j*150+136),f'{n} {i*45-180}',fill='yellow')
    S.save(sys.argv[2],quality=85)
else:
    def one(a):
        s,n=a.split('=');k,y,p,f=s.split(':');Image.fromarray(view(np.asarray(src(k)),float(y),float(p),float(f),1920,1200)).save(f'raw/{n}.jpg',quality=93)
        l=[q for q in open('nacredits.txt') if q.startswith(k+' |')][-1];return n+l[len(k):]
    with TP(4) as p: 
        for o in p.map(one,sys.argv[2:]): open('nacredits.txt','a').write(o);print(o[:90])
