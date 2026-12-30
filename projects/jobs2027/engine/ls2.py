import json,re,sys
T=json.load(open('tree.json'));X=re.compile(r'Bundesarchiv|Fotothek|1[5-9]\d\d(?!\d)|Railroad|LCCN|USACE|U\.S\.|Navy|Army |Air Force|USS|Marine|Bestanddeel|DVIDS|svg|logo',re.I)
for c in sys.argv[2].split('|'):
    L=[];F=T.get(c,[])
    for f in F:
        if X.search(f):continue
        s=re.sub(r' - geograph.org.uk - \d+','~',f).rsplit('.',1)[0]
        if L and L[-1][:22]==s[:22]:continue
        L.append(s[:62])
    n=int(sys.argv[1]);st=max(1,len(L)//n) if len(L)>n*1.5 else 1
    print('##',c,len(F),'\n',' ; '.join(L[::st][:n]))
