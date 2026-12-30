import re,sys,os
from PIL import Image,ImageDraw
s=open('page/spec.js').read();s=s[s.index('function SPEC'):]
u=[];
for m in re.finditer(r"\b(S|N)\((\d+),[^;]*?\)(?=;)",s):
    q=re.findall(r"'([^']*)'",m[0].split('{')[0]);k=[x for x in q if os.path.exists(f'page/pic/{x}.jpg')]
    if k:u.append((m[2],k[-1]))
print(len(u));n=9;w=212
per=90
for g in range(0,len(u),per):
    P=u[g:g+per];S=Image.new('RGB',(n*w,-(-len(P)//n)*158),'#222');d=ImageDraw.Draw(S)
    for i,(l,k) in enumerate(P):
        im=Image.open(f'page/pic/{k}.jpg');z=im.size[0];im.thumbnail((w-4,140));S.paste(im,(i%n*w,i//n*158));d.text((i%n*w+2,i//n*158+143),f'{l} {k} {z}',fill='#ff0' if z>=1200 else '#f66')
    S.save(f'/home/user/cit/u{g//per}.jpg')
