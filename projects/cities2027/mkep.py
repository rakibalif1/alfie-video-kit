import json,sys
K='/home/user/alfie-video-kit/projects/';E=json.load(open(K+'newcomers/episode.json'));O=sys.argv[1]
L=[]
for l in open(K+'cities2027/script.txt'):
    if l[0]=='#' or not l.strip(): continue
    s,e,t=l.rstrip('\n').split('|',2);t,_,y=t.partition('||');j='[JOKE]' in t;t=t.replace('[JOKE]','').strip();y=(y or t).replace('[JOKE]','').strip();L.append(dict(who='T',emotion=e,text=t,say=y,joke=j,scene=s))
E.update(title='Cities2027',lines=L,voices={'T':['bf_emma',1.0,'en-gb']});E['cbemo'].update(sly=[.62,.42,1.0,.3],joke=[.85,.3,1.0,.3],surprised=[.8,.35,1.0,.3],excited=[.8,.35,1.0,.3],curious=[.7,.38,1.0,.3],alarmed=[.75,.35,1.0,.3])
bad={l['emotion'] for l in L}-set(E['cbemo']);assert not bad,bad
json.dump(E,open(O+'/episode.json','w'),indent=1,ensure_ascii=False);print(len(L),'lines',sum(len(l['say'].split()) for l in L),'words',sum(l['joke'] for l in L),'jokes')
