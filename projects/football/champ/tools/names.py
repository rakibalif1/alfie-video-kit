# player/manager photos -> names.json {key:name}; checks the name in the club's Wikipedia page (current squad / staff)
import re,json,glob,unicodedata as u
N=lambda s:u.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
C=dict(swa='Swansea',cha='Charlton',nor='Norwich',car='Cardiff',por='Portsmouth',whu='West_Ham',bri='Bristol',shu='Sheffield',sou='Southampton',mil='Millwall',lin='Lincoln',der='Derby',bur='Burnley',qpr='Queens',wat='Watford',pre='Preston',wba='West_Brom',wol='Wolverh',mid='Middlesb',blb='Blackburn',bir='Birmingham',bol='Bolton',sto='Stoke',wre='Wrexham')
pg={c:next((p for p in sorted(glob.glob('wiki/*.html')) if n.lower().replace('_','') in p.lower().replace('_','').replace('-','') and 'history' not in p.lower()),None) for c,n in C.items()};print({c:p for c,p in pg.items() if not p});R={};out=[]
for l in open('want_clubs.txt'):
    k,f=[x.strip() for x in l.split(' | ')];m=re.match(r'(.+?) (?:\d{8}|Lincoln\b)',f) or re.match(r'(Andrei Coubis|Vanya Varfolomeev|Crysencio Summerville|Callum Wilson)\.jpg',f)
    if not m or re.search(r'Players|Starting|Mascot|Substitution| vs ',f):continue
    n=m[1].replace(' cropped','');h=open(pg[k[:3]]).read();i=h.find('id="Current_squad"');i=i if i>0 else h.find('First-team_squad');i=i if i>0 else h.find('id="Players"');sq=N(h[i:i+160000])
    R[k]=n;ok=N(n).split(' and ')[0] in sq
    if not ok:out.append((k,n,N(n) in N(h)))
json.dump(R,open('names.json','w'),ensure_ascii=False,indent=0);print(len(R));print(out)
