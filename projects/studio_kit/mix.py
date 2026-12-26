#!/usr/bin/env python3
"""scenes/*/out.mp4 + voice + laughs + effects + music -> final MASTER (-14 LUFS, chapters, subtitles). cbvenv python.
usage: mix.py VIDEO_DIR OUTNAME   env MUSIC_DB=-24 LAUGH=0.22 SFX=0.3"""
import json,subprocess,os,sys
import numpy as np, soundfile as sf
K=os.path.dirname(os.path.abspath(__file__));V,NAME=sys.argv[1:3];F=V+'/final';os.makedirs(F,exist_ok=True)
T=json.load(open(V+'/timeline.json'));D=T['total'];SR=48000;N=int(D*SR);r=lambda c,**k:subprocess.run(c,check=True,**k)
def load(p,flt='anull'):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-af',flt,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2)
mix=np.zeros((N,2),np.float32)
def put(x,t,g):
    i=max(0,int(t*SR));x=x[:N-i];mix[i:i+len(x)]+=x*g
json.dump([{'t':s['t0'],'mood':s['mood']} for s in T['scenes']],open(F+'/moods.json','w'))
r([sys.executable,K+'/../../tools/music_bed.py',str(D),F+'/moods.json',F+'/bed.wav'],env={'MUSIC_STYLE':T['meta'].get('look',''),**os.environ})
put(load(V+'/audio/vo115.wav'),0,1)
m=load(F+'/bed.wav')[:N].copy();fi,fo=int(1.5*SR),4*SR;m[:fi]*=np.linspace(0,1,fi)[:,None];m[-fo:]*=np.linspace(1,0,fo)[:,None];put(m,0,10**(float(os.environ.get('MUSIC_DB','-24'))/20))
S={f[:-4]:load(f'{K}/sound/{f}') for f in os.listdir(K+'/sound') if f.endswith('.wav') and not f.startswith('voice')}
k=0
for s in T['scenes']:
    for c in json.load(open(f"{V}/scenes/{s['id']}/cues.json")): put(S[c['fx']],s['t0']+c['t'],c['g']*float(os.environ.get('SFX','.3')))
    for l in s['lines']:
        if l['joke']: put(S[f'laugh_{k%4+1}'],l['b']+.1,float(os.environ.get('LAUGH','.22')));k+=1
sf.write(F+'/mix.wav',mix,SR,subtype='FLOAT')
P=[]
for s in T['scenes']:
    d=round(s['t1']*24)-round(s['t0']*24);o=f"{F}/c_{s['id']}.mp4";P.append(o);src=f"{V}/scenes/{s['id']}/out.mp4"
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(src): r(['ffmpeg','-v','error','-y','-i',src,'-vf','fps=24,tpad=stop_mode=clone:stop_duration=2','-frames:v',str(d),'-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-g','48','-video_track_timescale','12288','-an',o[:-4]+'_part.mp4']);os.replace(o[:-4]+'_part.mp4',o)
open(F+'/list.txt','w').write(''.join(f"file '{p}'\n" for p in P))
# subtitles + chapters come straight from the script, so the text is always clean
ts=lambda t:'%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)
srt=[];cur=[]
for s in T['scenes']:
    for l in s['lines']:
        for w in l['toks']:
            cur.append(w);x=' '.join(q['w'] for q in cur)
            if (w['w'][-1] in '.?!' and len(x)>14) or len(x)>60: srt.append(cur);cur=[]
        if cur: srt.append(cur);cur=[]
with open(F+'/'+NAME+'.srt','w') as f:
    for i,c in enumerate(srt):
        e=min(c[-1]['b']+.4,srt[i+1][0]['a']-.02 if i+1<len(srt) else D);f.write(f"{i+1}\n{ts(c[0]['a'])} --> {ts(e)}\n{' '.join(q['w'] for q in c)}\n\n".replace('.',',',0) if 0 else f"{i+1}\n{ts(c[0]['a']).replace('.',',')} --> {ts(e).replace('.',',')}\n{' '.join(q['w'] for q in c)}\n\n")
ch=T['meta'].get('chapters','').split('|');
if len(ch)!=len(T['scenes']): sys.exit(f"STOP: {len(ch)} chapter names for {len(T['scenes'])} scenes in video.md")
h=[';FFMETADATA1','title='+T['meta'].get('title','')]
for i,s in enumerate(T['scenes']): h+=['[CHAPTER]','TIMEBASE=1/1000',f"START={int(s['t0']*1000)}",f"END={int(s['t1']*1000)}",'title='+(ch[i].strip() if i<len(ch) else s['id'])]
open(F+'/meta.txt','w').write('\n'.join(h)+'\n')
j=json.loads(subprocess.run(['ffmpeg','-hide_banner','-i',F+'/mix.wav','-af','loudnorm=I=-14:TP=-2:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr.rsplit('{',1)[1].join(['{','']))
ln=f"loudnorm=I=-14:TP=-2:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}"
r(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',F+'/list.txt','-i',F+'/mix.wav','-i',F+'/'+NAME+'.srt','-i',F+'/meta.txt','-map','0:v','-map','1:a','-map','2:s','-map_metadata','3','-c:v','copy','-af',ln,'-c:a','aac','-b:a','192k','-ar','48000','-c:s','mov_text','-metadata:s:s:0','language=eng','-movflags','+faststart',f'{F}/{NAME}_MASTER.mp4'])
vd=float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f'{F}/{NAME}_MASTER.mp4'],capture_output=True,text=True).stdout.strip().strip(','))
if abs(vd-D)>.3: sys.exit(f'STOP: picture is {vd}s but sound is {D}s. Delete {F}/c_*.mp4 and run again')
print('ok',f'{F}/{NAME}_MASTER.mp4',D)
