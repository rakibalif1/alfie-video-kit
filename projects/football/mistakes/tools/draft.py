# draft timeline before the voice is ready: reads mkep episode.json, guesses word times (so shots can be looked at)
import json,re
E=json.load(open('/home/user/mistakes/full/episode.json'));L=[];t=.45
for l in E['lines']:
    w=re.sub(r'\[.*?\]','',l['text']).split();d=len(re.sub(r'\[.*?\]','',l['text']))/15.5;st=t;W=[]
    for i,x in enumerate(w): W.append([round(t+d*i/len(w),2),x])
    t+=d+.35+(l.get('pause') or 0);L.append({'scene':l.get('scene'),'start':round(st,2),'end':round(st+d,2),'words':W,'text':l['text']})
json.dump({'lines':L,'dur':t+1},open('/home/user/mistakes/full/tl_draft.json','w'));open('/home/user/mistakes/full/page/time.js','w').write('const TL='+json.dumps({'lines':L,'dur':t+1})+';');print(len(L),t)
