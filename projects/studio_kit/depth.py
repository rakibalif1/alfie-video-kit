"""depth.py [photo ...]  makes photos/depth/NAME.jpg (white = near) for the 3D photo camera. Skips ones already made.
Run with ~/.alfie/mediavenv/bin/python. Model: Depth Anything V2 Small (Apache-2.0), via vendor/depth-parallax (MIT)."""
import sys, os, glob, urllib.request
from PIL import Image, ImageFilter
import numpy as np, onnxruntime as ort
K = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, K + '/../../vendor/depth-parallax')
import depth as D
if not os.path.exists(D.MODEL):
    os.makedirs(os.path.dirname(D.MODEL), exist_ok=True)
    urllib.request.urlretrieve('https://huggingface.co/onnx-community/depth-anything-v2-small/resolve/main/onnx/model.onnx', D.MODEL)
os.makedirs(K + '/photos/depth', exist_ok=True); o = ort.SessionOptions(); o.intra_op_num_threads = 3
s = None
for n in sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(K + '/photos/*.jpg')):
    out = f'{K}/photos/depth/{n}.jpg'
    if os.path.exists(out): continue
    s = s or ort.InferenceSession(D.MODEL, o, providers=['CPUExecutionProvider'])
    im = Image.open(f'{K}/photos/{n}.jpg'); im.thumbnail((900, 900))
    d = Image.fromarray((D.estimate(im, 392, s) * 255).astype(np.uint8)); d.thumbnail((480, 480))
    d.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2.2)).save(out, quality=82); print(n, flush=True)
