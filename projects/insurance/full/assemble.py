import json,subprocess,numpy as np,soundfile as sf,os,re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
OUT="car_insurance_hacks_for_newcomers_collage_hyperframes_chatterbox_MASTER"
def sh(c): print(c); subprocess.run(c,shell=True,check=True)
# 1 concat
open("concat.txt","w").write("".join(f"file 'part_{p}/part_{p}.mp4'\n" for p in "ABCD"))
sh("ffmpeg -v error -y -f concat -safe 0 -i concat.txt -c copy video_silent.mp4")
vd=float(subprocess.check_output("ffprobe -v error -show_entries format=duration -of csv=p=0 video_silent.mp4",shell=True))
ad=float(subprocess.check_output("ffprobe -v error -show_entries format=duration -of csv=p=0 audio/vo_full.wav",shell=True))
print("video",vd,"voice",ad)
# 2 quiet pad bed
SR=44100; n=int((max(vd,ad)+2)*SR); t=np.arange(n)/SR; bed=np.zeros(n)
ch=[(57,60,64),(53,57,60),(48,52,55),(55,59,62)]
for i in range(int(t[-1]//6)+1):
    a,b=int(i*6*SR),min(n,int((i+1)*6*SR)); tt=t[a:b]-t[a]; e=np.minimum(1,tt/1.5)*np.minimum(1,(6-tt)/1.5)
    for m in ch[i%4]:
        f=440*2**((m-69)/12); bed[a:b]+=e*(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*2*f*tt)*.5)/3
    bed[a:b]+=e*0.4*np.sin(2*np.pi*440*2**((ch[i%4][0]-12-69)/12)*tt)
sf.write("audio/bed.wav",(bed/np.abs(bed).max()*0.5).astype(np.float32),SR)
# 3 mix: bed ~28 dB under voice rms, light duck, loudnorm
vo,vsr=sf.read("audio/vo_full.wav")
if vo.ndim>1: vo=vo.mean(1)
import sys; sys.path.insert(0,"../../../tools")
from laugh_track import make_laugh,SR as LSR
from scipy.signal import resample_poly
r=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
vo_rms=r(vo)
for lt in json.load(open("audio/laughs.json"))["laughs"]:
    lg=resample_poly(make_laugh(1.6,3),vsr,LSR); lg=lg/np.sqrt(np.mean(lg**2))*10**((vo_rms-13)/20)
    i=int(lt*vsr); vo=np.concatenate([vo,np.zeros(max(0,i+len(lg)-len(vo)))]); vo[i:i+len(lg)]+=lg
sf.write("audio/vo_laugh.wav",vo.astype(np.float32),vsr)
gain=r(vo)-28-r(bed/np.abs(bed).max()*0.5); print("bed gain dB",gain)
sh(f'ffmpeg -v error -y -i audio/vo_laugh.wav -i audio/bed.wav -filter_complex "[1:a]volume={gain:.2f}dB,afade=t=out:st={ad-1:.2f}:d=2[b];[0:a]asplit[v1][v2];[b][v2]sidechaincompress=threshold=0.02:ratio=3:attack=20:release=400[d];[v1][d]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-12.8:TP=-1.5:LRA=9,alimiter=limit=0.84[m]" -map "[m]" -ar 44100 -ac 2 audio/mix.wav')
# 4 mux full
sh(f'ffmpeg -v error -y -i video_silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart {OUT}.mp4')
sh(f'ffmpeg -v error -y -i {OUT}.mp4 -c:v libx264 -crf 31 -preset veryfast -c:a aac -b:a 96k -movflags +faststart {OUT}_small.mp4')
# 5 srt
W=json.load(open("audio/words.json")); ts=lambda t:f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round((t%1)*1000))%1000:03d}"
rows=[];cur=[]
for w in W:
    cur.append(w)
    if len(cur)>=7 or re.search(r"[.?!]$",w["w"]): rows.append(cur);cur=[]
if cur: rows.append(cur)
out=[]
for i,g in enumerate(rows):
    e=rows[i+1][0]["s"]-0.03 if i+1<len(rows) else g[-1]["e"]
    out.append(f"{i+1}\n{ts(g[0]['s'])} --> {ts(min(e,g[-1]['e']+0.6))}\n{' '.join(x['w'] for x in g)}\n")
open(OUT+".srt","w").write("\n".join(out)); print(len(rows),"cues")
# 6 dense sheets 1fps 6x10 = 60 tiles
dur=int(vd)+1
for k in range(0,dur,60):
    sh(f'ffmpeg -v error -y -ss {k} -t 60 -i {OUT}.mp4 -vf "fps=1,scale=256:144,drawtext=text=\'%{{eif\\:t+{k}\\:d}}\':x=4:y=4:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.7,tile=10x6" -frames:v 1 final_sheet_{k//60+1}.jpg')
