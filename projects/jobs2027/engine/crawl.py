# crawl.py : follows UK sub-categories from job parents, one page every 2.5 s -> tree.json {cat:[files]}
import subprocess,re,html,json,time,urllib.parse as U,os
P='''Signal boxes in the United Kingdom|Signalmen (rail)|Rail transport staff by country|Driving cabs of rail vehicles|Railway conductors by country|Railroad drivers by country|Tram drivers|Rail transport maintenance workers|Track maintenance|Rail infrastructure in the United Kingdom|Network Rail|Scaffolding by country|Scaffolding|Tower cranes in the United Kingdom|Tower cranes in London|Construction in London|Construction workers by country|Police officers by country|Law enforcement in the United Kingdom|Metropolitan Police Service|Police of the United Kingdom|Firefighters by country|Fire services in the United Kingdom|Fire and rescue services of the United Kingdom|Trucks in the United Kingdom|Truck drivers by country|Roadworks in the United Kingdom|Prisons in the United Kingdom|Prison officers|Air traffic control in the United Kingdom|Air traffic controllers by country|Aircraft maintenance by country|Aircraft maintenance|Interior of the Lloyd's building|Electricians by country|Electricians|Telecommunications in the United Kingdom|Openreach|Data centers by country|Television studios in the United Kingdom|Theatre backstages|Air conditioning|Refrigeration|Elevators in the United Kingdom|Excavators in the United Kingdom|Graduation ceremonies in the United Kingdom|Barristers of the United Kingdom|Education in the United Kingdom|Commuters|London Bridge station|Banknotes of the Bank of England|Train interiors in the United Kingdom|Railway platforms in the United Kingdom|London North Eastern Railway (2018)|Railway signals in the United Kingdom'''.split('|')
UK=re.compile(r'United Kingdom|England|London|Britain|British|Scotland|Wales|Great Western|Network Rail|Metropolitan|Openreach|GWR|LNER',re.I)
T=json.load(open('tree.json')) if os.path.exists('tree.json') else {}
T={k:v for k,v in T.items() if v}
old=set(T);
Q=[(p,0) for p in P if p not in ('Electricians','Tram drivers')];seen=set();t0=time.time()
while Q and time.time()-t0<2700:
    c,d=Q.pop(0)
    if c in seen:continue
    seen.add(c)
    for k in range(6):
        r=subprocess.run(['curl','-s','-L','-m','25','-D','cr.h','-w','\n%{http_code}','-A','explainer-video-photo-fetch/1.0 (curl)','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout;h,code=r.rsplit('\n',1)
        if code in('200','404'):break
        m=re.search(r'(?i)retry-after: *(\d+)',open('cr.h').read());w=min(600,int(m[1])+3 if m else 30);print('WAIT',code,w,flush=True);time.sleep(w)
    f=[];[f.append(x) for x in (html.unescape(U.unquote(m)).replace('_',' ') for m in re.findall(r'href="/wiki/File:([^"#]+)"',h)) if x not in f and x.lower().endswith(('jpg','jpeg','png'))]
    s=h.split('id="mw-subcategories"')[-1].split('id="mw-pages"')[0].split('id="mw-category-media"')[0] if 'id="mw-subcategories"' in h else ''
    subs=list(dict.fromkeys(html.unescape(U.unquote(m)).replace('_',' ') for m in re.findall(r'href="/wiki/Category:([^"#]+)"',s)))
    T[c]=f;print(len(f),d,c,'|',len(subs),flush=True)
    if d<3:Q+= [(x,d+1) for x in subs if (UK.search(x) if d==0 or not UK.search(c) else re.search(r'work|staff|interior|driver|cab|officer|control|people|at work|platform|20[12]\d|operat|engineer|signal|repair|mainten|scaffold|crane|roof|tool',x,re.I))][:14]
    json.dump(T,open('tree.json','w'),ensure_ascii=False);time.sleep(3)
print('CRAWL_DONE',flush=True)
