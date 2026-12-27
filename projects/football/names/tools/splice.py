# splice.py plan|join : new film = old film moved in time + three newly filmed parts, already in the final quality (no second encode)
import json,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor as TP
os.chdir('/home/user/names/full');T=json.load(open('tl.json'));O=json.load(open('tl_old.json'));NF=int(T['dur']*24);OF=int(subprocess.run('ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 pic_old.mp4',shell=True,capture_output=True,text=True).stdout.strip().strip(','))
L=lambda t,s,i:[q for q in t['lines'] if q['scene']==s][i]['start']
S=json.load(open('shots.json'));Z=[]
st=[x[0] for x in S];nm=[str(x[1]) for x in S]
for a,b in(("s4.2:took-.4","s4.3-.1"),("s10.2:A-.1","s10.3:One-.1"),("s19.2:And/2-.1","s19.3-.1")): Z.append((round(st[nm.index(a)]*24),round(st[nm.index(b)+1]*24)))
sh=[round((L(T,s,0)-L(O,s,0))*24) for s in('s1','s5','s11','s20')]
print('film',NF,'old',OF,'zones',Z,'shifts',sh)
C="-c:v libx264 -crf 21 -maxrate 4700k -bufsize 14M -preset faster -g 48 -pix_fmt yuv420p -vf hqdn3d=1.5:1.2:4:4 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 24 -video_track_timescale 12288"
J=[];p=0
for k in range(4):
    e=Z[k][0] if k<3 else NF; J.append((f'seg/{2*k}.mp4',f"-ss {max(0,(p-sh[k]-.5)/24):.5f} -i pic_old.mp4",e-p));print('old part',k,'new frames',p,e,'from old',p-sh[k],'to',e-sh[k])
    if k<3: J.append((f'seg/{2*k+1}.mp4',f"-i nz{k}.mp4",Z[k][1]-Z[k][0]));p=Z[k][1]
if sys.argv[1]=='plan':
    open('zones.txt','w').write('\n'.join(f'{k} {a/24:.6f} {(b+.01)/24:.6f}' for k,(a,b) in enumerate(Z))+'\n')
elif sys.argv[1]=='old' or sys.argv[1]=='new':
    os.makedirs('seg',exist_ok=True)
    def f(j): r=subprocess.run(f"ffmpeg -v error -y {j[1]} -an -frames:v {j[2]} {C.replace('-c:v libx264','-c:v libx264 -threads 2')} {j[0]}",shell=True);print(j[0],r.returncode,flush=True)
    with TP(4) as q: list(q.map(f,[j for i,j in enumerate(J) if (i%2==1)==(sys.argv[1]=='new')]))
elif sys.argv[1]=='fix': # the first 0.2 s after a new part fades from the picture before it: film that bit new too, up to the next keyframe of the old part
    P='/home/user/alfie-video-kit/projects/football/clubage/engine/render.sh'
    for k in range(3):
        o=f'seg/{2*k+2}.mp4';q=subprocess.run(f'ffprobe -v error -select_streams v -read_intervals %+12 -show_entries packet=pts_time,flags -of csv=p=0 {o}',shell=True,capture_output=True,text=True).stdout.split();p=[float(x.split(',')[0]) for x in q];b=min(p);K=min(round((float(x.split(',')[0])-b)*24) for x in q if ',K' in x and round((float(x.split(',')[0])-b)*24)>=5)
        a=Z[k][1];subprocess.run(f'rm -rf nf{k}; W=1 bash {P} nf{k} {a/24:.6f} {(a+K+.01)/24:.6f}',shell=True,check=True)
        subprocess.run(f'ffmpeg -v error -y -i nf{k}.mp4 -an -frames:v {K} {C} seg/f{k}.mp4',shell=True,check=True)
        subprocess.run(f'ffmpeg -v error -y -ss {b+(K+.3)/24:.5f} -i {o} -an -c copy -avoid_negative_ts make_zero seg/c{k}.mp4',shell=True,check=True);print('fix',k,'frames',K,flush=True);J[2*k+2]=(f'seg/c{k}.mp4','',J[2*k+2][2]-K);J[2*k+1]=(J[2*k+1][0],K,J[2*k+1][2])
    json.dump([[x[0],x[2]] for j,x in enumerate(J) for x in ([x,(f'seg/f{(j-1)//2}.mp4','',x[1])] if j%2 else [x])],open('seg/order.json','w'))
else:
    n=0;J=[(o,'',c) for o,c in json.load(open('seg/order.json'))]
    for o,_,c in J:
        g=int(subprocess.run(f'ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 {o}',shell=True,capture_output=True,text=True).stdout.strip().strip(','));assert g==c,(o,g,c)
    open('seg/list.txt','w').write(''.join(f"file '{o[4:]}'\n" for o,_,_ in J));subprocess.run('ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy pic.mp4',shell=True,check=True);print('JOINED')
