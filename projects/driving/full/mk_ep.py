import json,re
sec=-1;L=[]
for ln in open('../script_v1.md'):
    if ln.startswith('## '): sec+=1
    elif ln.startswith('N:') and sec>=0: L.append({"who":"N","emotion":"calm","text":ln[2:].strip(),"scene":sec+1})
json.dump({"narrator":"Z","voices":{"N":["bf_isabella",1.0,"en-gb"]},"lines":L},open('episode.json','w'),indent=1)
print(len(L),sorted(set(l['scene'] for l in L)))
