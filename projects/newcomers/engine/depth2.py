import sys,os,glob;from PIL import Image,ImageFilter;import numpy as np,onnxruntime as ort
sys.path.insert(0,'/home/user/alfie-video-kit/vendor/depth-parallax');import depth as D
P='/home/user/newcomers/full/page/ph/';o=ort.SessionOptions();o.intra_op_num_threads=2;s=None
for f in sorted(glob.glob(P+'*.jpg')):
    n=os.path.basename(f)
    if n.startswith('d_') or os.path.exists(P+'d_'+n): continue
    s=s or ort.InferenceSession(D.MODEL,o,providers=['CPUExecutionProvider']);im=Image.open(f);im.thumbnail((900,900));d=Image.fromarray((D.estimate(im,392,s)*255).astype(np.uint8));d.thumbnail((480,480));d.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3)).save(P+'d_'+n,quality=85);print('depth',n,flush=True)
