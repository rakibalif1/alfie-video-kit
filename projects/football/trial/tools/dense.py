import subprocess,sys,os
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor as T
out=sys.argv[1];N=[n for a in sys.argv[2:] for n in (range(*map(int,a.split('-'))) if '-' in a else [int(a)])]
N=[n for n in N if os.path.getsize(f'full/pic/{n:04d}.mp4')>9000]
def g(n): subprocess.run(['ffmpeg','-v','error','-y','-i',f'full/pic/{n:04d}.mp4','-vf','fps=1,scale=200:-1,tile=10x1','-frames:v','1',f't2/d{n}.jpg']);return n
with T(4) as p:list(p.map(g,N))
A=Image.new('RGB',(2000,114*len(N)));D=ImageDraw.Draw(A)
for i,n in enumerate(N):A.paste(Image.open(f't2/d{n}.jpg'),(0,114*i));D.text((3,114*i+98),f'{n}',fill='yellow')
A.save(out,quality=88);print(len(N),N)
