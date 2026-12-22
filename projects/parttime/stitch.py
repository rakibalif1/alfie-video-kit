import json,subprocess,os,sys
R='/home/user/parttime/video';S=R+'/scenes';F=R+'/final'
os.makedirs(F,exist_ok=True)
MUSIC_DB=float(os.environ.get('MUSIC_DB','-24'))  # bed -22.4 LUFS; voice -20.4 LUFS => -24 dB = 26 dB under voice
win=json.load(open(R+'/audio/windows.json'));order=os.environ.get('ORDER','s1,s2,s3,s4,s5,s6,s7').split(',')
dur=lambda p:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]).decode())
import numpy as np
def fixdark(n):
    src=f'{S}/{n}/out.mp4';dst=f'{F}/fixed_{n}.mp4'
    raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-frames:v','10','-vf','scale=160:90,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    m=[float(np.frombuffer(raw[k*14400:(k+1)*14400],np.uint8).mean()) for k in range(len(raw)//14400)]
    K=0
    while K<6 and m[K]<0.7*max(m[K+1:K+7]): K+=1
    if K==0: return src
    print(n,'dark leading frames',K)
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-vf',f'trim=start_frame={K},setpts=PTS-STARTPTS,tpad=start={K}:start_mode=clone','-c:v','libx264','-crf','12','-preset','fast','-pix_fmt','yuv420p','-r','24','-an',dst],check=True)
    return dst
off={};t=0;vids=[]
for n in order:
    p=fixdark(n);d=win[n][1]-win[n][0];c=f'{F}/conf_{n}.mp4'
    if not (os.path.exists(c) and os.path.getmtime(c)>os.path.getmtime(f'{S}/{n}/out.mp4') and abs(dur(c)-d)<0.1): subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-vf',f'tpad=stop_mode=clone:stop_duration=3,trim=duration={d:.3f},setpts=PTS-STARTPTS,fps=24','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','-an',c],check=True)
    off[n]=t-win[n][0];vids.append(c);t+=d
D=t;print('total',D)
open(F+'/list.txt','w').write(''.join(f"file '{v}'\n" for v in vids))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',F+'/list.txt','-vf','fps=24,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-an',F+'/silent.mp4'],check=True)
L=json.load(open(R+'/audio/lines115.json'))
inp=['-i',F+'/silent.mp4'];parts=[];lab=[];n=1
for l in L:
    sh=off[l['scene']];s=l['start'];ms=int((s+sh)*1000)
    inp+=['-i',R+'/audio/vo115.wav']
    parts.append(f"[{n}:a]atrim={s:.3f}:{s+l['dur']+.05:.3f},asetpts=PTS-STARTPTS,adelay={ms}|{ms}[v{n}]");lab.append(f'[v{n}]');n+=1
vo_n=len(lab)
sys.path.insert(0,'/home/user/alfie-video-kit/tools')
from laugh_track import make_laugh
import soundfile as sf
EP=json.load(open(R+'/episode.json'))['lines']
for l in L:
    if EP[l['i']].get('joke'):
        lw=f"{F}/laugh_{l['i']}.wav";sf.write(lw,make_laugh(1.8,l['i']+1),24000)
        ms=int((l['start']+off[l['scene']]+l['dur']+0.12)*1000)
        inp+=['-i',lw]
        parts.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.22,adelay={ms}|{ms}[l{n}]");lab.append(f'[l{n}]');n+=1

for nm in order:
    cf=f'{S}/{nm}/cues.json'
    if not os.path.exists(cf): continue
    base=win[nm][0]+off[nm]
    for c in json.load(open(cf)):
        ms=int((base+c['t'])*1000);inp+=['-i',f"{F}/{c['fx']}.wav"]
        parts.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,volume={c['g']*.3:.2f},adelay={ms}|{ms}[s{n}]");lab.append(f'[s{n}]');n+=1
inp+=['-i',R+'/music/bed.wav']
parts.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{D:.3f},asetpts=PTS-STARTPTS,volume={MUSIC_DB}dB,afade=t=in:st=0:d=1.5,afade=t=out:st={D-4:.2f}:d=4[mus]");mus=n;n+=1
parts.append(''.join(lab)+f'amix=inputs={len(lab)}:duration=longest:normalize=0[vs]')
parts.append(f'[vs][mus]amix=inputs=2:duration=longest:normalize=0,apad=whole_dur={D:.3f},atrim=0:{D:.3f},afade=t=out:st={D-0.6:.2f}:d=0.6,loudnorm=I=-14:TP=-1.2:LRA=9[a]')
open(F+'/fc.txt','w').write(';\n'.join(parts))
out=F+'/'+os.environ.get('OUTNAME','highest_paying_student_jobs_uk_collage_hyperframes_chatterbox_MASTER')+'.mp4'
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex_script',F+'/fc.txt','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-t',f'{D:.3f}','-movflags','+faststart',out],check=True)
print('ok',out)
