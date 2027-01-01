# credits.py : every picture that the film may use -> ../credits.json {key:[title,licence,author,page]}; prints what has no credit
import json,re,os
from collections import Counter
H='/home/user/broke/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';F=os.path.dirname(R.rstrip('/'))+'/'
D=json.load(open(H+'lic.json'));PL=json.load(open(H+'pool.json'));P=json.loads(re.match(r'const P=(\{.*?\})',open(H+'full/page/pics.js').read())[1])
crop=dict(re.match(r'(\w+)=(\w+)',l).groups() for l in open(R+'tools/crops.txt') if re.match(r'\w+=\w+:',l));W={}
for l in open(H+'want.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)>1:W[q[0]]=q[1].replace('_',' ')
ST={}
ALL={re.sub(r'[_ ]+',' ',t):v for f in os.listdir('/home/user') if os.path.exists(p:=f'/home/user/{f}/lic.json') for t,v in json.load(open(p)).items() if v.get('by')}
for l in open(R+'../../studio_kit/photos/CREDITS.txt'):
    m=re.match(r'(bk_\w+) \|',l)
    if m:ST[m[1]]=l.strip()
CR={f:json.load(open(F+f+'/credits.json')) for f in os.listdir(F) if os.path.exists(F+f+'/credits.json') and f!='broke'};C={}
for k in P:
    s=crop.get(k,k);m=re.match(r'x([a-z]{3})(\d+)$',s)
    if s in ST:C[k]=[s,'CC0','stock',ST[s]]
    elif s in W and (d:=D.get(W[s])):C[k]=[re.sub(r'\.\w+$','',W[s]),d['lic'],re.sub(r'\s+',' ',d['by']).strip(),d['page']]
    elif m:
        p,t=PL[m[1]][int(m[2])][:2];f=p.split('/')[0];n=os.path.basename(p)[:-4];c=CR.get(f,{}).get(n) or next((v for q in CR.values() for v in q.values() if v[0]==t),None)
        if c:C[k]=c
        elif (d:=ALL.get(re.sub(r'[_ ]+',' ',t))):C[k]=[re.sub(r'\.\w+$','',t),d['lic'],re.sub(r'\s+',' ',d['by']).strip(),d['page']]
        else:print('NO CREDIT',k,p,t)
    else:print('NO CREDIT',k,s,W.get(s))
W='https://commons.wikimedia.org/wiki/File:' # photos on the thumbnails
C['t_bruno']=['Bruno Fernandes v PSG preseason 2026','CC BY 4.0','Jahrenvisuals',W+'Bruno_Fernandes_v_PSG_preseason_2026.jpg'];C['t_rogers']=['Morgan Rogers England v Ghana 23 June 2026-034','CC BY-SA 4.0','Bryan Berlin',W+'Morgan_Rogers_England_v_Ghana_23_June_2026-034.jpg'];C['t_gibbs']=['Morgan Gibbs-White - Nottingham Forest - 2025','CC0','Sebalston',W+'Morgan_Gibbs-White_-_Nottingham_Forest_-_2025.jpg']
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),Counter(v[1] for v in C.values()),[k for k,v in C.items() if '?' in v[2] or not v[2]])
