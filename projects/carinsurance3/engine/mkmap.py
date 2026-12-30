"""UK in the 17 insurance regions (approximate, built from council areas) -> full/page/map.js"""
import json,subprocess
s=open('/home/user/alfie-video-kit/projects/ukcities/engine/data.js').read();L,_=json.JSONDecoder().raw_decode(s[s.index('['):])
B='https://services1.arcgis.com/ESMARspQHYMw9BZ9/arcgis/rest/services/LAD25_RGN25_EN_LU_v2/FeatureServer/0/query'
o=json.loads(subprocess.run(['curl','-s','-m','40','-G',B,'-d','where=1=1&outFields=*&f=json&returnGeometry=false'],capture_output=True,text=True).stdout)
R={};
for f in o['features']:
    a=f['attributes'];k=[v for q,v in a.items() if q.startswith('LAD') and q.endswith('CD')][0];R[k]=[v for q,v in a.items() if q.startswith('RGN') and q.endswith('NM')][0]
E={'South West':15,'North East':11,'South East':10,'East of England':9,'East Midlands':8,'Yorkshire and The Humber':6,'North West':5,'West Midlands':4}
IN={'E090000%02d'%i for i in(1,7,12,13,14,19,20,22,23,25,28,30,32,33)}|{'E09000011'}
SC={'S12000026':16,'S12000006':16,'S12000017':14,'S12000013':14,'S12000023':14,'S12000027':14,'S12000035':14,'S12000020':12,'S12000033':12,'S12000034':12,'S12000041':12,'S12000042':12,'S12000048':12}
NW={'W060000%02d'%i for i in(1,2,3,4,5,6,8,23)}
G={};miss=set()
for c,p in L:
    if c[0]=='N':n=2
    elif c[0]=='W':n=17 if c in NW else 13
    elif c[0]=='S':n=SC.get(c,7)
    elif c[:3]=='E09':n=1 if c in IN else 3
    else:
        n=E.get(R.get(c));
        if not n: miss.add(c);continue
    G.setdefault(n,[]).append([[round(x,2),round(y,2)] for x,y in p])
print('missing',miss,{k:len(v) for k,v in sorted(G.items())});X=[x for v in G.values() for p in v for x,_ in p];Y=[y for v in G.values() for p in v for _,y in p];print(min(X),max(X),min(Y),max(Y))
O,_=json.JSONDecoder().raw_decode(s[s.index('window.OTHER=')+13:]);IRE=[p for p in O if min(x for x,_ in p)>-60 and max(x for x,_ in p)<-20 and max(y for _,y in p)<24];print('ire',len(IRE),[len(p) for p in IRE])
open('full/page/map.js','w').write('window.REG='+json.dumps(G,separators=(',',':'))+';window.IRE='+json.dumps(IRE)+';')
