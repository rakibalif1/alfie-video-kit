import sys,glob,json;from PIL import Image,ImageDraw
d=sys.argv[1];F=sorted(glob.glob(d+'/*.jpg'));S=json.load(open(d+'/shots.json'));n=int(sys.argv[2]) if len(sys.argv)>2 else 20
for k in range(0,len(F),n):
    G=F[k:k+n];A=Image.new('RGB',(2000,(len(G)+3)//4*304));D=ImageDraw.Draw(A)
    for i,f in enumerate(G):
        A.paste(Image.open(f).resize((496,279)),(i%4*500,i//4*304));q=int(f.split('/')[-1][:3]);D.text((i%4*500+4,i//4*304+283),f"{q} {S[q][2]} {S[q][3]} {S[q][1]-S[q][0]:.1f}s",fill='yellow')
    A.save(f'{d}/../sh{k//n}.jpg',quality=82)
print((len(F)+n-1)//n)
