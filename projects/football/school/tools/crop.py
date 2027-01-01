# crop.py [first last]: how each picture is cut to 16:9 (middle of the move); grey band = where the strip label stands
import re,os,sys
from PIL import Image,ImageDraw
R=[l.strip().split(' | ') for l in open('/home/user/alfie-video-kit/projects/football/school/pics.txt') if '|' in l and l[0]!='#']
K=[r for r in R if os.path.exists(f'full/page/pics/{r[0]}.jpg')];N=60
if len(sys.argv)>1:K=[r for r in K if re.match(sys.argv[1],r[0])]
for g in range(0,len(K),N):
    G=K[g:g+N];A=Image.new('RGB',(1920,-(-len(G)//6)*196));D=ImageDraw.Draw(A)
    for i,r in enumerate(G):
        I=Image.open(f'full/page/pics/{r[0]}.jpg');v=[(float(a)+float(b))/2 for a,b in zip(r[2].split(','),r[3].split(','))]
        w,h=318,179;s=max(w/I.width,h/I.height)*v[2];pw,ph=I.width*s,I.height*s;x=min(0,max(w-pw,w/2-v[0]*pw));y=min(0,max(h-ph,h/2-v[1]*ph))
        C=I.resize((int(pw)+1,int(ph)+1)).crop((int(-x),int(-y),int(-x)+w,int(-y)+h));X,Y=i%6*320,i//6*196;A.paste(C,(X,Y));D.line((X,Y+118,X+w,Y+118),fill=(200,20,43));D.text((X+2,Y+181),r[0]+' '+r[1],fill='yellow')
    A.save(f'crop{g//N}.jpg',quality=82);print(g//N,len(G))
