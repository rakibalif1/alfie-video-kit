import sys,os,numpy as np,onnxruntime as ort
from PIL import Image
S='/home/user/newcomers/full/page/ph/'
s=ort.InferenceSession(os.path.expanduser('~/.alfie/models/birefnet-lite.onnx'),providers=['CPUExecutionProvider'])
for n in sys.argv[1:]:
    im=Image.open(f'{S}{n}.jpg').convert('RGB')
    x=(np.asarray(im.resize((1024,1024),Image.LANCZOS),np.float32)/255-[.485,.456,.406])/[.229,.224,.225]
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[-1].squeeze()
    if m.min()<-.01 or m.max()>1.01: m=1/(1+np.exp(-m))
    a=Image.fromarray((np.clip((m-.08)/.84,0,1)*255).astype('uint8')).resize(im.size,Image.LANCZOS)
    im.putalpha(a); im=im.crop(a.point(lambda v:255*(v>40)).getbbox()); im.save(f'cut/{n}.png'); print(n,im.size)
