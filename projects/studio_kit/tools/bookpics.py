#!/usr/bin/env python3
"""Pictures out of old books (before 1927 = public domain) on archive.org, for when Wikimedia is busy.
 bookpics.py sheet DIR ID [from to]  -> downloads the PDF, finds the pages with pictures, DIR/ID/sheet.jpg (page numbers on it)
 bookpics.py page DIR ID PAGE=name[:rot] ... -> DIR/ID/name.jpg at 260 dpi (then crop it yourself)
Find IDs: https://archive.org/advancedsearch.php?q=title:(...)&fl[]=identifier&fl[]=title&output=json"""
import sys,os,subprocess as sp,glob,re
from PIL import Image,ImageDraw
import numpy as np
c,D,ID=sys.argv[1:4];d=f'{D}/{ID}';os.makedirs(d+'/t',exist_ok=True);pdf=d+'/b.pdf'
if not os.path.exists(pdf):
    import json
    F=json.loads(sp.run(['curl','-s','-m','40',f'https://archive.org/metadata/{ID}/files'],capture_output=True).stdout)['result']
    n=[f['name'] for f in F if f['format'] in('Text PDF','Image Container PDF','Additional Text PDF')][0]
    sp.run(['curl','-s','-L','-m','280','-o',pdf+'.p','https://archive.org/download/%s/%s'%(ID,n.replace(' ','%20'))],check=True);os.rename(pdf+'.p',pdf)
if c=='page':
    for a in sys.argv[4:]:
        p,n=a.split('=');n,_,r=n.partition(':');sp.run(['pdftoppm','-r','260','-f',p,'-l',p,'-jpeg','-singlefile',pdf,f'{d}/{n}'],check=True)
        if r: Image.open(f'{d}/{n}.jpg').rotate(int(r),expand=True).save(f'{d}/{n}.jpg',quality=93)
        print(n,Image.open(f'{d}/{n}.jpg').size)
    sys.exit()
N=int(re.search(r'Pages:\s+(\d+)',sp.run(['pdfinfo',pdf],capture_output=True,text=True).stdout)[1]);a,b=map(int,sys.argv[4:6]) if len(sys.argv)>5 else (1,N)
if not glob.glob(d+'/t/*.jpg'): sp.run(['pdftoppm','-r','30','-f',str(a),'-l',str(min(b,N)),'-gray','-jpeg',pdf,d+'/t/p'])
o=[]
for f in glob.glob(d+'/t/*.jpg'):
    x=np.asarray(Image.open(f).resize((40,60))).astype(float)[7:53,6:34];w=np.percentile(x,96)
    rows=((x<w-55).mean(1)>.5).sum();o.append((rows,f))   # rows that are dark all the way = a picture, not lines of text
o=sorted(f for r,f in sorted(o,reverse=True)[:56]);S=Image.new('L',(14*132,-(-len(o)//14)*212));G=ImageDraw.Draw(S)
for i,f in enumerate(o):
    im=Image.open(f);im.thumbnail((130,196));S.paste(im,(i%14*132,i//14*212+13));G.text((i%14*132+2,i//14*212),re.search(r'(\d+)\.jpg',f)[1],fill=255)
S.save(d+'/sheet.jpg',quality=84);print(ID,N,'pages')
