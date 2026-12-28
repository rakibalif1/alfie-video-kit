"""script.txt -> episode.json, with [P3] = silence after the line, [J] = joke line: a laugh and 1.35 s for it. usage: mkep.py OUTDIR"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));V=sys.argv[1];os.makedirs(V+'/audio',exist_ok=True)
e=json.load(open('/home/user/low/full/episode.json')) if os.path.exists('/home/user/low/full/episode.json') else json.load(open(H+'/../../studio_kit/voice_preset.json'))
e['title']='All 20 clubs on trial';e['voices']={"C":["bm_lewis",1.0,"en-gb"],"T":["bf_alice",0.97,"en-gb"]};e['narrator']='Z';e['lines']=[]
for l in open(os.environ.get('SCRIPT',H+'/script.txt')):
    if l[0]=='#' or not l.strip(): continue
    s,who,emo,r=l.rstrip('\n').split('|',3);J='[J]' in r;r=r.replace('[J]','' if '[P' in r else '[P1.35]');t,_,say=r.partition('||');m=re.search(r'\[P([\d.]+)\]',t);cl=lambda x:re.sub(r'\[P[\d.]+\]','',x).strip();t=cl(t);say=cl(say) or t
    if emo not in e['cbemo']: sys.exit('unknown emotion '+emo)
    d=dict(who=who,emotion=emo,text=t,say=say,joke=J,scene=s)
    if m: d['pause']=float(m[1])
    e['lines'].append(d)
json.dump(e,open(V+'/episode.json','w'),indent=1,ensure_ascii=False);print(len(e['lines']),'lines',sum(len(x['text'].split()) for x in e['lines']),'words')
