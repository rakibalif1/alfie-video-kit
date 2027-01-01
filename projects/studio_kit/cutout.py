#!/usr/bin/env python3
"""Cut a person out of a photo (BiRefNet lite, MIT). Run: ~/.alfie/mediavenv/bin/python cutout.py name ... -> photos/cut/name.png
Model once: curl -sL -o ~/.alfie/models/birefnet-lite.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/BiRefNet-general-bb_swin_v1_tiny-epoch_232.onnx"""
import sys,os,numpy as np,onnxruntime as ort
from PIL import Image,ImageFilter
P=os.path.dirname(os.path.abspath(__file__))+'/photos';os.makedirs(P+'/cut',exist_ok=True)
o=ort.SessionOptions();o.intra_op_num_threads=4;o.enable_cpu_mem_arena=False;o.enable_mem_pattern=False
s=ort.InferenceSession(os.path.expanduser('~/.alfie/models/birefnet-lite.onnx'),o,providers=['CPUExecutionProvider'])
for n in sys.argv[1:]:
    im=Image.open(f'{P}/{n}.jpg').convert('RGB')
    x=(np.asarray(im.resize((1024,1024),Image.LANCZOS),np.float32)/255-[.485,.456,.406])/[.229,.224,.225]
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[-1].squeeze()
    if m.min()<-.01 or m.max()>1.01: m=1/(1+np.exp(-m))
    a=Image.fromarray((np.clip((m-.08)/.84,0,1)*255).astype('uint8')).resize(im.size,Image.LANCZOS)
    im.putalpha(a);b=a.point(lambda v:255*(v>40)).getbbox();im=im.crop(b);im.save(f'{P}/cut/{n}.png');print(n,im.size)
