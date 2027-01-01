# cats.py : reads Commons category pages -> names.json  (group -> file names), one page a second
import subprocess,re,json,time,html,urllib.parse as U
G=dict(tower='Tower blocks in England|Council tower blocks in England|Tower blocks in London|Residential tower blocks in Manchester',
lowflat='Blocks of flats in England|Council flats in England|Apartment buildings in London|Balconies in England',
terrace='Terraced houses in England|Terraced houses in London|Terraced houses in Manchester|Terraced houses in Liverpool|Terraced houses in Sheffield',
b2b='Back-to-back houses|Back-to-back houses in Leeds|Back to Backs, Birmingham',
semi='Semi-detached houses in England|Semi-detached houses in London|Pebbledash|Bay windows in England|Mock Tudor architecture',
detached='Detached houses in England|Houses in Surrey|Houses in Cheshire',
endt='End of terrace houses|Gable ends in England|Alleys in England',
bung='Bungalows in England|Bungalows in Norfolk|Bungalows in Devon|Bungalows in India',
conv='Victorian houses in England|Victorian architecture in Brighton|Sash windows in England|Fanlights in England',
old='Tudor houses in England|Timber framed houses in England|Georgian houses in England|Georgian architecture in Bath, Somerset|Edwardian architecture in England|Victorian architecture in London',
newb='New housing estates in England|Houses under construction in England|1930s houses in England|Prefabs in the United Kingdom',
bits='Porches in England|Front gardens in England|Staircases in England|Chimney pots|Chimneys in England|Blocked windows in England|Bricked up windows|Brick kilns in England|Bricklaying|Cavity walls',
warm='Fireplaces in England|Radiators|Loft insulation|Curtains|Draught excluders|Kettles|Hot water bottles|Thermostats|Laundry drying|Condensation on windows|Frost on windows|Damp (structural)',
cold='Snow in England|Winter in England|Snow in London|Frost in England|Icicles in England',
mob='Mob Quad|Merton College, Oxford')
old=open('oldcredits.txt').read().lower()
N={}
for g,cs in G.items():
    L=[]
    for c in cs.split('|'):
        u='https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))
        t=subprocess.run(['curl','-s','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)',u],capture_output=True,text=True).stdout
        F=[html.unescape(U.unquote(x)).replace('_',' ') for x in re.findall(r'href="/wiki/File:([^"#?]+)"',t)]
        F=[f for f in dict.fromkeys(F) if re.search(r'\.jpe?g$',f,re.I) and f.lower() not in old]
        L.append(F);print(g,c,len(F),flush=True);time.sleep(1.2)
    N[g]=L
json.dump(N,open('names.json','w'),ensure_ascii=False)
# take turns between categories, cap per group
CAP=dict(tower=26,lowflat=30,terrace=55,b2b=24,semi=55,detached=34,endt=24,bung=34,conv=34,old=60,newb=30,bits=50,warm=44,cold=36,mob=14)
W=[];seen=set()
for g,L in N.items():
    n=0;i=0
    while n<CAP[g]+14 and any(i<len(F) for F in L):
        for F in L:
            if i<len(F) and F[i] not in seen and n<CAP[g]+14:seen.add(F[i]);n+=1;W.append(f'{g}{n:02d} | {F[i]}')
        i+=1
open('want.txt','w').write('\n'.join(W)+'\n');print('WANT',len(W))
