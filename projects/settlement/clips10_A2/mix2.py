import json,subprocess
t=json.load(open('timing.json'));D=t['D'];T=t['T'];hit=t['hit'];cut=t['sceneCut'];tm=t['tMiss'];tg=t['tGone'];tr=t['tRoute'];W=t['words']
w=lambda li,k:[x for x in W][ [0,22,25][li]-0+k ] if False else None
a1=T[0]['s'];wa=lambda i:W[i]['a']
# word index: line0 = 0..20, line1 = 21..23, line2 = 24..35
cues=[(wa(0),'pop',.6),(wa(1)-.05,'whoosh',.45),(wa(5)-.05,'paper-tap',.6),(wa(8)-.05,'paper-tap',.6),(wa(10),'whoosh',.5),(wa(14),'pop',.5),(wa(19),'paper-tap',.8),
(cut-.05,'whoosh',.6),(hit-.9,'riser',.4),(hit,'shutter',1.0),(hit+.5,'paper-tap',.6),(hit+.9,'pop',.4),(tm+.15,'paper-tap',.45),(tm+.15+.062*5,'paper-tap',.4),(tm+.15+.062*10,'paper-tap',.4),(tr,'paper-tap',.6),(tg,'shutter',1.0),(tg,'pop',.7)]
inp=['-i','renders/silent.mp4'];parts=[];lab=[];n=1
for x in T:
    inp+=['-i','audio/vo115.wav'];ss=x['src']/1.15;ms=int(x['s']*1000)
    parts.append('[%d:a]atrim=%.3f:%.3f,asetpts=PTS-STARTPTS,adelay=%d|%d[v%d]'%(n,ss,ss+x['d'],ms,ms,n));lab.append('[v%d]'%n);n+=1
for tt,f,g in cues:
    inp+=['-i','assets/%s.wav'%f];ms=int(max(tt,0)*1000)
    parts.append('[%d:a]aresample=48000,aformat=channel_layouts=stereo,volume=%.2f,adelay=%d|%d[s%d]'%(n,g*.3,ms,ms,n));lab.append('[s%d]'%n);n+=1
parts.append(''.join(lab)+'amix=inputs=%d:duration=longest:normalize=0,apad=whole_dur=%s,atrim=0:%s,afade=t=out:st=%.2f:d=0.4,loudnorm=I=-14:TP=-1.2:LRA=9[a]'%(len(lab),D,D,D-.4))
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(parts),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-t',str(D),'-movflags','+faststart','../recipeA2_painted_ink_13s.mp4'],check=True);print('ok')
