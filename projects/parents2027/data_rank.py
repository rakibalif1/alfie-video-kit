import openpyxl,collections,json
w=openpyxl.load_workbook('o.xlsx',read_only=True);print(w.sheetnames)
s=[x for x in w.sheetnames if 'D02' in x][-1];H=None;G=collections.Counter();R=collections.Counter();P=collections.Counter();PR=collections.Counter();O=collections.Counter();T=collections.Counter()
for r in w[s].iter_rows(values_only=True):
    if H is None:
        if r and r[0]=='Year':H=list(r);print(H)
        continue
    d=dict(zip(H,r))
    if d.get('Year') is None: continue
    q=str(d['Quarter']);vt=str(d.get('Visa type group'))
    if 'Visit' not in vt: continue
    y=q[:7];n=d['Nationality'];k=d.get('Case outcome');v=int(d['Decisions'] or 0)
    c=q in('2025 Q4','2026 Q1','2026 Q2','2026 Q3');p=q in('2024 Q4','2025 Q1','2025 Q2','2025 Q3')
    if c:
        O[k]+=v;T[str(d.get('Visa type'))]+=v
        if k=='Issued':G[n]+=v
        elif k=='Refused':R[n]+=v
    if p:
        if k=='Issued':P[n]+=v
        elif k=='Refused':PR[n]+=v
print(O,T.most_common(8));L=[]
for n in set(G)|set(R):
    t=G[n]+R[n];t2=P[n]+PR[n]
    L.append((n,t,R[n],round(100*R[n]/t,1) if t else 0,round(100*PR[n]/t2,1) if t2 else None))
L.sort(key=lambda x:-x[3]);json.dump(L,open('rank.json','w'))
for m in(1000,):
    Q=[x for x in L if x[1]>=m];print(m,len(Q),sum(x[1] for x in L),sum(x[2] for x in L));print('\n'.join(f'{i+1} {x}' for i,x in enumerate(Q)))
