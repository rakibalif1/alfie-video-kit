"""Pay left after rent: median full-time pay of jobs in the city (ONS ASHE Table 7.7a 2026 provisional), minus tax and NI (2026-27),
minus average rent of a one-bedroom home (ONS PIPR, latest month). Run in the data folder."""
import openpyxl,json
def take(g,scot=False):
    ni=max(0,min(g,50270)-12570)*.08+max(0,g-50270)*.02
    t=max(0,g-12570)
    if not scot: tax=min(t,37700)*.2+max(0,t-37700)*.4
    else:
        tax=0;b=[(3967,.19),(12989,.20),(14136,.21),(31338,.42),(1e9,.45)]  # Scottish bands 2026-27: CHECK
        for w,r in b: x=min(t,w);tax+=x*r;t-=x
    return (g-tax-ni)/12
rent={};last=None
ws=openpyxl.load_workbook('rent.xlsx',read_only=True)['Table 1']
for r in ws.iter_rows(min_row=4,values_only=True):
    if r[0] is None: continue
    if str(r[0])[:7]>='2026-09' : rent[(str(r[0])[:7],r[1])]=(r[2],r[3],r[7],r[11])
pay={}
ws=openpyxl.load_workbook('work/PROV - Work Geography Table 7.7a   Annual pay - Gross 2026.xlsx',read_only=True)['Full-Time']
for r in ws.iter_rows(min_row=6,values_only=True):
    if r[1]: pay[str(r[1]).strip("'")]=(str(r[0]).strip(),r[3])
json.dump({'rent':{'|'.join(k):v for k,v in rent.items()},'pay':pay},open('joined.json','w'),default=str)
M=max(k[0] for k in rent);print('latest rent month',M,len([k for k in rent if k[0]==M]))
C="Birmingham Manchester Leeds Liverpool Sheffield Bristol Newcastle Nottingham Leicester Coventry Cardiff Swansea Newport Bradford Hull Kingston Stoke Derby Wolverhampton Plymouth Southampton Portsmouth Brighton Oxford Cambridge York Reading Milton Luton Norwich Exeter Bath Gloucester Peterborough Preston Sunderland Lincoln Middlesbrough Slough Aberdeen Edinburgh Glasgow Dundee Belfast London Salford Wakefield Doncaster Swindon Northampton Bournemouth Ipswich Lothian Clyde Grampian Dee Derry Worcester Wrexham".split()
rows=[]
for (m,c),(n,reg,a,o) in rent.items():
    if m!=M or not any(w in n for w in C): continue
    p=pay.get(c,(None,None))[1];
    try:g=float(p);o=float(o)
    except Exception: print('   missing',n,c,p,o);continue
    rows.append((take(g,c[0]=='S')-o,n,c,int(g),int(take(g,c[0]=='S')),int(o)))
for i,r in enumerate(sorted(rows,reverse=True),1): print(i,f"{r[1]} | left £{r[0]:.0f} | gross {r[3]} | net {r[4]} | 1-bed {r[5]} | {r[2]}")
