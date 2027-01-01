# plates.py : finds number plates in raw/*.jpg (yolo plate detector, runs here) -> plates.json {key:[[x0,y0,x1,y1] in fractions]}
import json,os,glob,sys,cv2
from open_image_models import LicensePlateDetector
D=json.load(open('plates.json')) if os.path.exists('plates.json') else {}
m=LicensePlateDetector(detection_model=os.environ.get('M','yolo-v9-s-608-license-plate-end2end'),conf_thresh=.22)
for f in sorted(glob.glob('raw/*.jpg')):
    k=os.path.basename(f)[:-4]
    if k in D:continue
    I=cv2.imread(f)
    if I is None:continue
    H,W=I.shape[:2]
    if W>2200:I=cv2.resize(I,(1600,int(1600*H/W)));H,W=I.shape[:2]
    b=[]
    T=[(0,0,W,H)]+([(int(W*x),int(H*y),int(W*(x+.55)),int(H*(y+.55))) for x in(0,.45) for y in(0,.45)])
    for x0,y0,x1,y1 in T:
        for d in m.predict(I[y0:y1,x0:x1].copy()):
            q=d.bounding_box;c=[(q.x1+x0)/W,(q.y1+y0)/H,(q.x2+x0)/W,(q.y2+y0)/H]
            if c[2]-c[0]<.3 and not any(abs(c[0]-e[0])<.02 and abs(c[1]-e[1])<.02 for e in b):b.append([round(v,4) for v in c])
    D[k]=b;json.dump(D,open('plates.json','w'))
print(len(D),sum(map(bool,D.values())))
