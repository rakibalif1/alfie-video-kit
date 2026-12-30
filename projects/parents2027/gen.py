"""script.raw (numbers as digits) -> script.txt (caption || spoken words)"""
import re
ones='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();tens='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def w(n):
    if n<20:return ones[n]
    if n<100:return tens[n//10]+('-'+ones[n%10] if n%10 else '')
    if n<1000:return ones[n//100]+' hundred'+(' and '+w(n%100) if n%100 else '')
    return w(n//1000)+' thousand'+((' and ' if n%1000<100 else ' ')+w(n%1000) if n%1000 else '')
o=[]
for l in open('script.raw'):
    if l[0]=='#': o.append(l);continue
    s,e,t=l.rstrip('\n').split('|',2);b=t.replace('[JOKE]','').strip();y=b.replace('M25','M twenty-five')
    y=y.replace('10 December','the tenth of December').replace('September 2026','September twenty twenty-six').replace('in 2027','in twenty twenty-seven').replace('£70 million','seventy million pounds').replace('in 100','in a hundred')
    y=re.sub(r'£([\d,]*\d)',lambda m:w(int(m[1].replace(',','')))+(' pound' if m[1]=='1' else ' pounds'),y);y=re.sub(r'\b\d[\d,]*\b',lambda m:w(int(m[0].replace(',',''))),y)
    y=re.sub(r'(^|[.!?] )([a-z])',lambda m:m[1]+m[2].upper(),y)
    for a,c in (('Llandrindod','Lan-drin-dod'),('Blaenau Gwent','Bline-eye Gwent'),('Thurrock','Thurruck'),('percent','per cent')): y=y.replace(a,c)
    o.append(f"{s}|{e}|{t.replace('M O T','MOT')}"+(f'||{y}' if y!=b else '')+'\n')
open('script.txt','w').write(''.join(o))
