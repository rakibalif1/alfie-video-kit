#!/bin/bash
# look.sh NAME t1,t2,... [cols]  -> /home/user/clubage/st/NAME.jpg (contact sheet)
pkill -STOP pdftoppm; trap "pkill -CONT pdftoppm" EXIT
O=/home/user/clubage/st/$1; rm -rf $O; echo "$O $2 $VD" > /home/user/clubage/ask.tmp; mv /home/user/clubage/ask.tmp /home/user/clubage/ask; for i in $(seq 600); do grep -q "DONE $O " /home/user/clubage/ask.log && break; sleep .1; done; cat /home/user/clubage/ask.log | tail -6; > /home/user/clubage/ask.log
python3 - $O ${3:-3} <<'P'
import sys,glob
from PIL import Image,ImageDraw,ImageFont
F=sorted(glob.glob(sys.argv[1]+'/*.jpg'));c=int(sys.argv[2]);w=1950//c;h=w*9//16;S=Image.new('RGB',(c*w,-(-len(F)//c)*h));f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
for i,p in enumerate(F): S.paste(Image.open(p).resize((w-4,h-4)),(i%c*w,i//c*h));ImageDraw.Draw(S).text((i%c*w+8,i//c*h+4),p[-11:-4],fill='#ff0',font=f,stroke_width=3,stroke_fill='#000')
S.save(sys.argv[1]+'.jpg',quality=82)
P
