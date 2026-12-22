import json,re
sec=0;L=[]
P={"N:":("N","calm"),"SAM:":("A","calm"),"ALFIE:":("S","story")}
for ln in open('../script_v1.md'):
    if ln.startswith('## '): sec+=1; continue
    if sec<1 or sec>7: continue
    for k,(w,e) in P.items():
        if ln.startswith(k):
            t=ln[len(k):].strip()
            t=t.replace("Today: five","In this video, five").replace("Check: buy from","So buy from").replace("Then, when you swap or pass a you-kay test, tell them again.","Then tell them again when you swap or pass a you-kay test.")
            d={"who":w,"emotion":e,"text":t,"scene":sec}
            if "Insurers and police warn it can be fraud" in t: d["joke"]=True
            L.append(d)
json.dump({"narrator":"N","voices":{"N":["bf_isabella",1.0,"en-gb"],"A":["bf_isabella",1.0,"en-gb"],"S":["am_adam",1.0,"en-us"]},"lines":L},open('episode.json','w'),indent=1)
print(len(L),sorted(set(l['scene'] for l in L)))
