#!/bin/bash
# usage: sheet.sh dir  -> dense_sheet_N.jpg (every 0.5s, 40 per sheet, 8x5 of 240x135)
cd $1; rm -f /tmp/claude-0/fr_*.jpg
ffmpeg -v error -i out.mp4 -vf "fps=2,scale=320:180" /tmp/claude-0/fr_%03d.jpg
n=$(ls /tmp/claude-0/fr_*.jpg | wc -l)
python3 - <<P
from PIL import Image,ImageDraw
import glob
fs=sorted(glob.glob('/tmp/claude-0/fr_*.jpg'))
per=30
for k in range(0,len(fs),per):
    S=Image.new('RGB',(320*6,180*5))
    for j,f in enumerate(fs[k:k+per]):
        im=Image.open(f);d=ImageDraw.Draw(im);d.rectangle((0,0,48,16),fill=(0,0,0));d.text((3,2),f'{(k+j)/2:.1f}s',fill=(255,255,0))
        S.paste(im,((j%6)*320,(j//6)*180))
    S.save(f'dense_sheet_{k//per}.jpg',quality=85)
P
