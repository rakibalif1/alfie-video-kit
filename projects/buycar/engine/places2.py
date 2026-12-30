import subprocess,json,time
P={'garrick': 'David Garrick', 'patidar': 'Patidar', 'gunpowder': 'Gunpowder', 'victory': 'HMS Victory', 'hunza': 'Hunza Valley', 'krakow': 'Kraków', 'idcard': 'National Registration Act 1939', 'saintthomas': 'Thomas the Apostle', 'reymers': 'Marinus van Reymerswaele', 'stadium': 'Millennium Stadium', 'kingjohn': 'John, King of England', 'tally': 'Tally stick', 'hugh': 'Hugh of Lincoln', 'washtub': 'Washtub', 'vsword': 'Viking sword', 'knsword': 'Oakeshott typology', 'harris': 'Neil Patrick Harris', 'waulk': 'Waulking song', 'fullonica': 'Fullonica', 'fullonica2': 'Fulling', 'hastings2': 'Norman Conquest', 'newborn': 'Infant', 'thames': 'Tower Bridge', 'ellis': 'Ellis Island', 'liverpool': 'Port of Liverpool Building', 'census': 'Census', 'shoreditch': 'Whitechapel', 'bham': 'Birmingham', 'manch': 'Manchester', 'leeds': 'Leeds', 'walkerart': 'The Fulling Mill', 'agin': 'Battle of Agincourt', 'wales2': 'Conwy', 'abbey': 'Westminster Abbey', 'cardsign': 'Name tag'}
T=list(P.items());o=open('places2.txt','w')
for i in range(0,len(T),20):
    for a in range(4):
        r=subprocess.run(['curl','-s','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)','--data-urlencode','titles='+'|'.join(v for _,v in T[i:i+20]),'-d','action=query&format=json&formatversion=2&prop=pageimages&piprop=name&pilicense=free&redirects=1&pilimit=50','https://en.wikipedia.org/w/api.php'],capture_output=True,text=True).stdout
        try:d=json.loads(r)['query'];break
        except Exception:time.sleep(25);d=None
    if not d:print('stop',i);continue
    R={x['from']:x['to'] for x in d.get('redirects',[])};I={p['title']:p.get('pageimage') for p in d['pages']}
    for k,v in T[i:i+20]:
        n=I.get(R.get(v,v));print(k,'|',n);n and o.write(f'p_{k} | {n}\n')
    time.sleep(6)
