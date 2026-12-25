"""script.txt -> episode.json (narrator = Kokoro bm_george cloned by Chatterbox). usage: mkep.py OUTDIR"""
import json,os,sys
H=os.path.dirname(os.path.abspath(__file__));V=sys.argv[1];os.makedirs(V+'/audio',exist_ok=True)
e=json.load(open(H+'/../studio_kit/voice_preset.json'));e['title']='UK cities ranked';e['voices']={'G':['bm_george',.95,'en-gb']};e['pace']['scene_lead']=.0;e['lines']=[]
for l in open(H+'/script.txt'):
    if l[0]=='#' or not l.strip(): continue
    s,emo,r=l.rstrip('\n').split('|',2);t,_,say=r.partition('||');j='[JOKE]' in t;t=t.replace(' [JOKE]','')
    say=(say or t).replace(' [JOKE]','').replace("the UK's","the you-kay's").replace('the UK','the you-kay')
    if emo not in e['cbemo']: sys.exit('unknown emotion '+emo)
    e['lines'].append(dict(who='G',emotion=emo,text=t,say=say,joke=j,scene=s))
json.dump(e,open(V+'/episode.json','w'),indent=1,ensure_ascii=False);print(len(e['lines']),'lines',sum(len(x['text'].split()) for x in e['lines']),'words')
