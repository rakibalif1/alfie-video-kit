# coded images for part D (palette from BRAND.md): calendars + fee receipt
from PIL import Image, ImageDraw, ImageFont
import calendar
F="assets/fonts/"  # run from part_D
NAVY,CREAM,SAF,BLUE,TEAL,RED="#14213D","#F4EDE1","#F2A541","#3A6EA5","#2A9D8F","#D1495B"
def bang(s): return ImageFont.truetype(F+"Bangers-Regular.ttf",s)
def inter(s,w=700):
    f=ImageFont.truetype(F+"Inter.ttf",s)
    try: f.set_variation_by_axes([14,w])
    except Exception:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f
def ctext(d,box,t,font,fill):
    x0,y0,x1,y1=box; b=d.textbbox((0,0),t,font=font)
    d.text(((x0+x1-b[2]-b[0])/2,(y0+y1-b[3]-b[1])/2),t,font=font,fill=fill)
def shadowrect(d,b,fill,r=14,off=8):
    x0,y0,x1,y1=b; d.rounded_rectangle((x0+off,y0+off,x1+off,y1+off),r,fill=(0,0,0,90)); d.rounded_rectangle(b,r,fill=fill)

# --- December 2026 calendar, last week highlighted
W,H=1000,780
im=Image.new("RGB",(W,H),CREAM); d=ImageDraw.Draw(im,"RGBA")
d.rectangle((60,50,W-60,170),fill=NAVY); ctext(d,(60,50,W-60,170),"DECEMBER 2026",bang(96),SAF)
cw=(W-120)/7; top=170
for i,n in enumerate("MO TU WE TH FR SA SU".split()):
    ctext(d,(60+i*cw,top,60+(i+1)*cw,top+60),n,inter(30,800),BLUE)
cal=calendar.Calendar(0).monthdayscalendar(2026,12); rh=(H-top-60-50)/len(cal)
for r,wk in enumerate(cal):
    y=top+60+r*rh; last=(r==len(cal)-1)
    if last: d.rectangle((60,y+4,W-60,y+rh-4),fill=RED)
    for c,dd in enumerate(wk):
        if not dd: continue
        x=60+c*cw
        if not last: d.rectangle((x+3,y+3,x+cw-3,y+rh-3),outline="#d9cfbd",width=2)
        ctext(d,(x,y,x+cw,y+rh),str(dd),inter(44,800),"#fff" if last else NAVY)
im.save("../assets/cal_dec2026.png")

# --- 5 years strip
im=Image.new("RGB",(W,H),NAVY); d=ImageDraw.Draw(im,"RGBA")
ctext(d,(0,40,W,150),"5 YEARS",bang(110),SAF)
cols=[BLUE,TEAL,BLUE,TEAL,RED]
for i,y in enumerate(range(2026,2031)):
    yy=170+i*118; shadowrect(d,(150,yy,850,yy+100),cols[i])
    ctext(d,(150,yy,850,yy+100),str(y),bang(80),"#fff")
    d.ellipse((165,yy+22,221,yy+78),fill=CREAM); ctext(d,(165,yy+22,221,yy+78),str(i+1),inter(36,800),NAVY)
im.save("../assets/cal_5years.png")

# --- 12 months grid
im=Image.new("RGB",(W,H),CREAM); d=ImageDraw.Draw(im,"RGBA")
ctext(d,(0,25,W,125),"12 MONTHS",bang(100),NAVY)
for i,m in enumerate(["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]):
    r,c=divmod(i,4); x=100+c*205; y=150+r*200
    col=RED if i==11 else (SAF if i>8 else (TEAL if i<9 else BLUE))
    shadowrect(d,(x,y,x+185,y+175),col); ctext(d,(x,y,x+185,y+175),m,bang(70),"#fff" if col!=SAF else NAVY)
    ctext(d,(x,y+110,x+185,y+170),str(i+1),inter(34,800),"#fff" if col!=SAF else NAVY)
im.save("../assets/cal_12months.png")

# --- fee receipt (coded, generic: no logo, not a GOV.UK page)
W,H=1000,780
im=Image.new("RGB",(W,H),SAF); d=ImageDraw.Draw(im,"RGBA")
x0,x1=260,740
d.rectangle((x0+10,50,x1+10,H-30),fill=(0,0,0,80)); d.rectangle((x0,40,x1,H-40),fill="#fffdf6")
for i in range(x0,x1,24): d.polygon([(i,H-40),(i+12,H-14),(i+24,H-40)],fill="#fffdf6")
ctext(d,(x0,60,x1,130),"RECEIPT",bang(70),NAVY)
d.line((x0+30,140,x1-30,140),fill=NAVY,width=3)
rows=[("Theory test","£23"),("Practical test","£62"),("Licence swap","fee"),("Insurance","£££")]
f=inter(38,700)
for i,(a,b) in enumerate(rows):
    y=170+i*100; d.text((x0+34,y),a,font=f,fill=NAVY); bb=d.textbbox((0,0),b,font=f); d.text((x1-34-bb[2],y),b,font=f,fill=RED if b!="fee" else NAVY)
    d.line((x0+30,y+70,x1-30,y+70),fill="#cfc7b4",width=2)
ctext(d,(x0,580,x1,670),"IT ADDS UP",bang(64),RED)
ctext(d,(x0,670,x1,725),"Check current fees on GOV.UK",inter(24,600),NAVY)
im.save("../assets/receipt.png")
