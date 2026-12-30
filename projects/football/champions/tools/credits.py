# every picture of the film -> ../credits.json {key:[title,licence,author,page]}
import json,re,os
H='/home/user/chm/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';D=json.load(open(H+'lic.json'));B=json.load(open(H+'bkcred.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1}
P=[f[:-4] for f in os.listdir(H+'full/page/pics') if f[0]!='_']
X=dict(l.split(':')[0].strip().split('=') for l in open(R+'tools/crops.txt') if '=' in l)
for k in X:
    if X[k] in W:W[k]=W[X[k]]
NL=['Voetbalwedstrijd Engeland-Nederland te Huddersfield, newsreel 1946','Public domain','Polygoon Hollands Nieuws / Beeld en Geluid','https://www.openbeelden.nl/media/1195714']
O=dict(o_car1=NL,o_car2=NL,bk_victoria=['HM Queen Victoria, photograph 1861','CC BY 4.0','C. Clifford, Wellcome Collection','https://www.europeana.eu/item/9200579/asmrr3gk'],bk_victoria2=['Portrait of Queen Victoria, 1897','CC BY 4.0','Forestier, Wellcome Collection','https://wellcomecollection.org/works/znexzkyd'],bk_stairs2=['Grand Staircase, Library of Congress','Public domain','Library of Congress','https://www.loc.gov/photos/?q=grand+staircase'],bk_fall=['Restaurant Domtrappkällaren, Uppsala','CC0','Paul Sandberg, Upplandsmuseet','https://www.europeana.eu/item/91617/upmu_photo_PS04753'])
for k in P:
    if k in O:C[k]=O[k]
    elif k in B:C[k]=[os.path.basename(B[k][0]),'CC0',B[k][1],B[k][0]]
    elif k in W and W[k] in D:d=D[W[k]];C[k]=[re.sub(r'\.\w+$','',W[k]),d['lic'],re.sub(r'\s+',' ',d['by']).strip() or 'author not stated',d['page']]
    else:print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),[k for k,v in C.items() if not v[2] or v[2]=='?'])
U=set(json.load(open(R+'used.json')))  # pictures really shown (SHOTS of the page)
C={k:v for k,v in C.items() if k in U};C['thumb_rashford']=['Marcus Rashford, England v Ghana 23 June 2026','CC BY-SA 4.0','Bryan Berlin / WikiPortraits','https://commons.wikimedia.org/wiki/File:Marcus_Rashford_England_v_Ghana_23_June_2026-036.jpg']
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print('shown',len(C))
