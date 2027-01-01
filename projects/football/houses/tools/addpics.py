# every raw picture sNN.. or crtN that has no line in pics.txt yet gets one with a default crop
import glob,os,re
R='/home/user/alfie-video-kit/projects/football/houses/pics.txt';h={l.split('|')[0].strip() for l in open(R)}
with open(R,'a') as f:
    for p in sorted(glob.glob('/home/user/houses/raw/*.jpg')):
        k=os.path.basename(p)[:-4]
        if re.fullmatch(r's\d\d[a-l]\d|crt\d',k) and k not in h:f.write(f'{k} | {k} | .5,.45,1 | .5,.45,1.08\n')
