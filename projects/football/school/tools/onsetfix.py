# a word that starts inside a pause is moved to the moment the voice comes back
import json,numpy as np,soundfile as sf
W=json.load(open('words.json'));x,sr=sf.read('vo.wav');x=x if x.ndim==1 else x.mean(1);h=sr//100;r=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),h))/h);th=np.percentile(r,92)*.06;n=0
for j,w in enumerate(W):
    k=min(int(w[0]*100),len(r)-6);nx=int(W[j+1][0]*100) if j+1<len(W) else len(r);e=min(max(nx-6,k),k+110,len(r)-4);q=k
    while q<e and r[q:q+3].size and r[q:q+3].max()<th: q+=1
    if q>k+4 and q<e: w[0]=round(q/100-.02,3);w[1]=max(w[1],w[0]+.1);n+=1
json.dump(W,open('words.json','w'));print('moved',n)
