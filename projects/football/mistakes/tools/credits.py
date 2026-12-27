# credits.py : every picture in the film -> ../credits.json {raw:[title,licence,author,page]}; prints what has no credit
import json,re,os
from collections import Counter
H='/home/user/mistakes/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
D=json.load(open(H+'lic.json'));M=json.load(open(H+'stock_credits.json'));C={}
for l in open(H+'want.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)>1 and (d:=D.get(q[1].replace('_',' '))): M[q[0]]=[re.sub(r'\.\w+$','',q[1]),d['lic'],re.sub(r'\s+',' ',d['by']).strip(),d['page']]
W='https://commons.wikimedia.org/wiki/File:'
M['c_derv1']=['Halil Dervişoğlu, July 2021','CC BY-SA 4.0','Ardfern',W+'Halil_Dervişoğlu,_Brentford_F.C._footballer,_July_2021.jpg']
M['c_coop']=['Steve Cooper','CC BY 3.0','AFC Bournemouth',W+'Steve_Cooper.jpg']
M['c_ndom']=['Tanguy Ndombele 2024','CC BY 3.0','MHSC TV',W+'Tanguy_Ndombele_2024.png']
for l in open(R+'pics.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)<2 or l.startswith('#'): continue
    if M.get(q[1]) and '?' not in M[q[1]][2] and M[q[1]][2]: C[q[1]]=M[q[1]]
    else: print('NO CREDIT',q[0],q[1],M.get(q[1]))
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),Counter(v[1] for v in C.values()))
