# clean cut-outs: head and shoulders only at full model size, main person only, no background colour left in the hair. cut.py name:x0,y0,x1,y1 ...
import sys,os,numpy as np,onnxruntime as ort
from PIL import Image,ImageFilter
from scipy import ndimage as nd
o=ort.SessionOptions();o.intra_op_num_threads=4;o.enable_cpu_mem_arena=False;o.enable_mem_pattern=False
s=ort.InferenceSession(os.path.expanduser('~/.alfie/models/birefnet-lite.onnx'),o,providers=['CPUExecutionProvider'])
for a in sys.argv[1:]:
    n,b=a.split(':');b=[float(v) for v in b.split(',')];I=Image.open(f'k/photos/{n}.jpg').convert('RGB');I=I.crop((int(b[0]*I.width),int(b[1]*I.height),int(b[2]*I.width),int(b[3]*I.height)))
    x=(np.asarray(I.resize((1024,1024),Image.LANCZOS),np.float32)/255-[.485,.456,.406])/[.229,.224,.225]
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[-1].squeeze()
    if m.min()<-.01 or m.max()>1.01:m=1/(1+np.exp(-m))
    m=np.asarray(Image.fromarray((m*65535/257).astype('uint8')).resize(I.size,Image.LANCZOS),np.float32)/255
    L,c=nd.label(m>.35)
    if c>1:
        z=nd.sum(m>.35,L,range(1,c+1));keep=nd.binary_dilation(L==1+int(np.argmax(z)),iterations=6);m=m*keep
    m=np.clip((m-.18)/.72,0,1);m=nd.gaussian_filter(m,.7)
    c=np.asarray(I,np.float32);sol=nd.binary_erosion(m>.97,iterations=3).astype(np.float32);w=nd.gaussian_filter(sol,7)+1e-5;f=np.stack([nd.gaussian_filter(c[...,q]*sol,7)/w for q in range(3)],-1)
    t=np.clip((1-m)*1.6,0,1)[...,None]*(w>1e-3)[...,None];c=c*(1-t)+f*t
    out=Image.fromarray(np.dstack([c,m*255]).clip(0,255).astype('uint8'),'RGBA');out=out.crop(out.getchannel('A').point(lambda v:255*(v>30)).getbbox());out.save(f'cut/{n}.png');print(n,out.size,flush=True)
