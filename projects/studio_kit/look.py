#!/usr/bin/env python3
"""Contact sheets. look.py page VIDEO_DIR sN [step]  = fast browser stills of a page BEFORE rendering;  look.py video FILE OUT_PREFIX [step]"""
import sys,os,subprocess,glob,tempfile
from PIL import Image,ImageDraw
def sheet(fs,step,out,per=36,c=6,w=320):
    iw,ih=Image.open(fs[0]).size;c=10 if ih>iw else c;w=190 if ih>iw else w;h=w*ih//iw
    for k in range(0,len(fs),per):
        g=fs[k:k+per];S=Image.new('RGB',(w*c,h*((len(g)+c-1)//c)))
        for j,f in enumerate(g):
            im=Image.open(f).convert('RGB').resize((w,h));d=ImageDraw.Draw(im);d.rectangle((0,0,46,14),fill='black');d.text((2,2),f'{(k+j)*step:.1f}s',fill='yellow');S.paste(im,(j%c*w,j//c*h))
        S.save(f'{out}_{k//per}.jpg',quality=82);print(f'{out}_{k//per}.jpg')
t=tempfile.mkdtemp()
if sys.argv[1]=='page':
    d=sys.argv[2]+('/' if '/' in sys.argv[3] else '/scenes/')+sys.argv[3];VT='shorts/' in d;st=float(sys.argv[4]) if len(sys.argv)>4 else 1.5
    js=f"""const{{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch({{args:['--allow-file-access-from-files']}});const p=await b.newPage({{viewport:{{width:{720 if VT else 1280},height:{1280 if VT else 720}}}}});p.on('pageerror',e=>console.log('PAGE ERROR',e.message));await p.goto('file://{d}/index.html');await p.evaluate(()=>document.fonts.ready.then(()=>1));const D=await p.evaluate(()=>Math.min(window.__timelines.main.duration(),+document.querySelector('#root').dataset.duration||1e9));let i=0;const s0=Date.now();for(let t=.02;t<D;t+={st}){{await p.evaluate(t=>{{window.__timelines.main.seek(t,false)}},t);await p.screenshot({{path:'{t}/'+String(i++).padStart(4,'0')+'.jpg',type:'jpeg',quality:70}})}}await b.close()}})()"""
    subprocess.run(['node','-e',js],check=True);sheet(sorted(glob.glob(t+'/*.jpg')),st,f'{d}/look')
else:
    st=float(sys.argv[4]) if len(sys.argv)>4 else 4
    subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-vf',f'fps=1/{st},scale=640:-1',t+'/%04d.jpg'],check=True);sheet(sorted(glob.glob(t+'/*.jpg')),st,sys.argv[3])
