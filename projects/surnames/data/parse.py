import openpyxl,json
wb=openpyxl.load_workbook('s.xlsx',read_only=True,data_only=True)
for n in ('Notes','Contents'):
    for r in wb[n].iter_rows(values_only=True):
        r=[str(c) for c in r if c is not None]
        if r: print(' | '.join(r)[:400])
out={}
import re
D={}
for i,r in enumerate(wb['Table 1'].iter_rows(values_only=True)):
    if i==5: Y=[(c,int(r[c+2])) for c in range(len(r)) if str(r[c]).strip()=='Rank']
    if i>5:
        for c,y in Y:
            if c+2<len(r) and r[c+1] and isinstance(r[c+2],(int,float)): D.setdefault(str(r[c+1]).strip(),{})[y]=[r[c],int(r[c+2])]
json.dump(D,open('d.json','w')); print(len(D),len(Y))
