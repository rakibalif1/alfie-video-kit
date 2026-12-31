import re,shutil,json,os
I='/home/user/ins3/full/'
a=open('old/film.js').read();b=open(I+'page/film.js').read()
a=a.replace("let SH=[],NM=[]","let RG=[],SH=[],NM=[]",1)
m=re.search(r"function D\(l,w,l2,w2,f,o=\{\}\)\{.*\n",a);a=a.replace(m[0],re.search(r"function D\(l,w,l2,w2,f,o=\{\}\)\{.*\n",b)[0])
i=b.index("// FILL(): long");j=b.index("function init()");k=b.index("\n",j)
o=a.index("function init(){SPEC();");e=a.index("\n",o);a=a[:o]+b[i:k]+a[e:]
open('page/film.js','w').write(a)
X={0:'wedcar bo66',1:'yo340 so192',3:'x_1 g_smile2',4:'better3 wm412',5:'g_phonex10n g_phone2x17n g_desk2x15n',6:'g_dash2 g_tablex13n',7:'bo725',8:'g_workerx0n g_suitx15n',9:'wm671 so189',10:'se612 em302',11:'better1 yo335',12:'g_happyx16n g_book',14:'em303 wm806',15:'g_wheelx0n lo540',16:'hi137 se261',17:'wm414 ou434',18:'wm417 ab235',19:'se260 lo795 g_sleep2x19n',20:'yo345 wm399',21:'yo349 ab230',22:'',23:'g_suitx17n',24:'keys1 wm416',25:'bo747 bo752',26:'g_wheelx21n se627',27:'ou423 se258',28:'ni719 so177',29:'snowyrd g_yay ou435',30:'se613 wm812',31:'em317 ab228',32:'lo799 ou438',33:'x_6 g_smile2x22n lo538',34:'ab217 ab224',35:'bo46 bo54',36:'ne238 se654',37:'wm686 se264 ni455',38:'ou432 ab213',39:'g_sun g_dog',41:'x_4 se651',42:'ni453 ea285',43:'wm407 so186 wm418',44:'g_dogx6n',45:'ce322 ou422 ab227',46:'g_desk2x1n wm410',47:'ne250 so170',48:'ab208 ea277',49:'ne251 ab203',50:'yo352 sw96 se655',51:'ce330 ni439',52:'wm406 ea272',53:'ne244 ea287',54:'wm404 yo817 ne236',55:'em299 em305',57:'em309 bo738',58:'g_dogman',59:'g_toolsx5n g_mech2 sw121',60:'abanpor',61:'g_garagex7n g_tools hi595',62:'rust2 hi585',63:'g_gar bo48 so180 g_garagex11n',64:'lo892 ou431 ab220',65:'ea573 so181 wm804',66:'postvan ce327',67:'fresh1 hi148',68:'bo76',69:'ea824 em298',70:'ni469 wm405',71:'g_run ea823',72:'ou430',73:'ck5 nw367',74:'ne254 lo540 g_horses',75:'bo557 se648 ab222 ou428'}
X={k:v.split() for k,v in X.items()}
J={11:'g_dogx11n',17:'ck3',39:'se650',44:'cat1',58:'g_sleep2x10n',65:'wbac',66:'sw111',73:'ck2'}
TL='ea291 se640 ni467 ne252 em298'.split()
keys=set(sum(X.values(),[]))|set(J.values())|set(TL)
own={f[:-4] for f in os.listdir('raw')}
W=[l for l in open(I+'want_all.txt') if l.split('|')[0].strip() in keys];C=json.load(open(I+'cc0used.json'));L=json.load(open(I+'lic.json'))
for k in keys:
    if not os.path.exists(f'raw/{k}.jpg') and not any(k==q for q in own):
        shutil.copy(I+f'page/pic/{k}.jpg','raw/')
w=open('want_all.txt').read()
have={l.split('|')[0].strip() for l in w.split('\n')}
open('want_all.txt','a').write('\n'+''.join(l for l in W if l.split('|')[0].strip() not in have))
c=json.load(open('cc0used.json'));l0=json.load(open('lic.json'))
c.update({k:C[k] for k in keys if k in C});l0.update({k:v for k,v in L.items() if k not in l0});json.dump(c,open('cc0used.json','w'));json.dump(l0,open('lic.json','w'))
kn={l.split('|')[0].strip() for l in open('want_all.txt')}|set(c);print('no credit',[k for k in keys if k not in kn])
open('page/extra.js','w').write('window.EXTRA='+json.dumps(X)+';\nwindow.JOKEPIC='+json.dumps(J)+';\nwindow.TAILP='+json.dumps(TL)+';\n')
s=open('old/spec.js').read()
s=s.replace("function LED(l,w,v,o={}){","function LED(l,w,v,o={}){RG.push({t:W(l,w),dur:o.dur||2.2});",1)
s=s.replace("},{e:o.e||0})}\n","},{e:o.e||0,full:1})}\n")
s=re.sub(r"(function MONTHS.*?)\}\)\}\n",lambda m:m[1]+"},{full:1})}\n",s,flags=re.S) if 'full:1' not in re.search(r"function MONTHS.*\n",s)[0] else s
s=s.replace("S(2,'country'","S(2,'britain'")
i=s.index("S(74,null");s=s[:i]+"""S(74,null,'elder',{tr:'wipe'});S(74,'tell','n_wsmile',{tr:'zoom'});
S(75,null,'n_friends',{tr:'whipL'});S(75,'send','n_phpink',{tr:'whipR'});S(75,'new','nc9',{tr:'zoom'});
// during a laugh: a second picture; after the last word: pictures and music only, room for YouTube's own cards
Object.entries(JOKEPIC).forEach(([l,k],i)=>S(+l,'end',k,{d:1.05,tr:['whipL','zoom','whipR','wipe'][i%4],hold:1}));
TAILP.forEach((k,i)=>S(75,'end',k,{d:.2+i*1.3,tr:['zoom','whipL','wipe','whipR','whipU'][i],hold:1}));
}
function POOL(l){return[EXTRA[l]||[],EXTRA[l+1]||[]]}
"""
open('page/spec.js','w').write(s)
h=open('page/index.html').read()
if 'extra.js' not in h: h=h.replace('<script src=film.js>','<script src=extra.js></script><script src=film.js>');open('page/index.html','w').write(h)
