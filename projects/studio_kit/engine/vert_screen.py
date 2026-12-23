# vert_screen.py IN OUT  drawn 1280x720 screen -> 720x1280: text area (x 340-940, y 212-540) sits between the top card and the characters' heads
import sys
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB');o=Image.new('RGB',(720,1280),i.getpixel((12,360)))
o.paste(i.crop((340,212,940,540)).resize((650,355),Image.LANCZOS),(35,292));o.save(sys.argv[2],quality=92)
