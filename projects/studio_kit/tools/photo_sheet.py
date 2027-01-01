"""photo_sheet.py VIDEO.md OUT  -> contact sheets OUT_0.jpg... of every photo a script uses (look for names, numbers, foreign text before rendering); lists missing ones"""
import re,sys,os
from PIL import Image,ImageDraw
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));n=[]
for l in open(sys.argv[1]):
    m=re.match(r'\s+> (?:@\S+ )?bg (.+)',l)
    if m:
        for p in m[1].split():
            if p not in n and not p.startswith('scr_'): n.append(p)
miss=[p for p in n if not os.path.exists(f'{K}/photos/{p}.jpg')];n=[p for p in n if p not in miss];print(len(n),'photos; missing',miss)
for s in range(0,len(n),24):
    S=Image.new('RGB',(6*320,4*200),'black');d=ImageDraw.Draw(S)
    for i,p in enumerate(n[s:s+24]):
        im=Image.open(f'{K}/photos/{p}.jpg').convert('RGB');im.thumbnail((320,180));x,y=i%6*320,i//6*200;S.paste(im,(x,y));d.text((x+4,y+184),p,fill='yellow')
    f=f'{sys.argv[2]}_{s//24}.jpg';S.save(f,quality=85);print(f)
