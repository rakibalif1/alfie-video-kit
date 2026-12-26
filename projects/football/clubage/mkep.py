"""script.txt -> episode.json. K = Keeper of the book, R = Referee. usage: mkep.py OUTDIR"""
import json,os,sys
H=os.path.dirname(os.path.abspath(__file__));V=sys.argv[1];os.makedirs(V+'/audio',exist_ok=True)
e=json.load(open(H+'/../../studio_kit/voice_preset.json'));e['title']=os.environ.get('TITLE','Premier League clubs by age')
e['voices']=json.loads(os.environ.get('VOICES','{"K":["bm_daniel",0.95,"en-gb"],"R":["bf_lily",1.05,"en-gb"]}'));e['narrator']='Z';e['pace']['scene_lead']=.0;e['lines']=[]
for l in open(os.environ.get('SCRIPT',H+'/script.txt')):
    if l[0]=='#' or not l.strip(): continue
    s,who,emo,r=l.rstrip('\n').split('|',3);t,_,say=r.partition('||');j='[JOKE]' in t;t=t.replace(' [JOKE]','');say=(say or t).replace(' [JOKE]','')
    if emo not in e['cbemo']: sys.exit('unknown emotion '+emo)
    e['lines'].append(dict(who=who,emotion=emo,text=t,say=say,joke=j,scene=s))
json.dump(e,open(V+'/episode.json','w'),indent=1,ensure_ascii=False);print(len(e['lines']),'lines',sum(len(x['text'].split()) for x in e['lines']),'words')
