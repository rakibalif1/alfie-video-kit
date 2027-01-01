#!/usr/bin/env python3
"""video.md parsing + display text -> spoken text. Every display token keeps its spoken words, so captions time themselves."""
import re
O="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
T="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def num(n):
    n=int(n)
    if n<20: return O[n]
    if n<100: return T[n//10]+('-'+O[n%10] if n%10 else '')
    if n<1000: return O[n//100]+' hundred'+(' and '+num(n%100) if n%100 else '')
    r=n%1000; return num(n//1000)+' thousand'+((' and ' if r<100 else ' ')+num(r) if r else '')
def money(m):
    p=int(m.group(1).replace(',','')); d=m.group(2)
    s=num(p)+' pound'+('' if p==1 else 's')
    if d and int(d): s+=(' and '+num(int(d))+' pence') if int(d)<10 else ' '+num(int(d))
    return s
MAP={'PCN':'P C N','IAS':'I A S','POPLA':'Popla','CCJ':'C C J','QR':'Q R','V5C':'V five C','BBC':'B B C','TV':'T V','ITV':'I T V','iPlayer':'eye player','DVD':'D V D','HMRC':'H M R C','1257L':'twelve fifty-seven L','M1':'M one','W1':'W one','BR':'B R','0T':'zero T','P45':'P forty-five','P50':'P fifty','P85':'P eighty-five','P800':'P eight hundred','UKVI':'you-kay vee eye','SIM':'sim','HSBC':'H S B C','ID':'I D','Lough':'Lock','Loch':'Lock','Neagh':'Nay','eVisa':'E-visa','GOV.UK':'gov dot you-kay','UK':'you-kay','NHS':'N H S','IT':'I T','CV':'C V','LSE':'L S E','UCL':'U C L','MBA':'M B A','PhD':'P H D','SQL':'sequel','FCA':'F C A','EU':'E U','DVLA':'D V L A','VED':'V E D','PCP':'P C P','HP':'H P','MOT':'M O T','AA':'A A','APR':'A P R','PIN':'pin','AI':'A I','159':'one five nine','101':'one oh one','123':'one two three','2024':'twenty twenty-four','2018':'twenty eighteen','2026':'twenty twenty-six','2027':'twenty twenty-seven'}
def tok(t):
    m=re.match(r'^(\W*?)(£?[\w£.,\'-]*?[\w%])([.,?!:;]*)$',t)
    if not m: return t
    a,c,z=m.groups()
    if c.startswith('£'): c=re.sub(r'£([\d,]+)(?:\.(\d\d))?',money,c)
    elif c in MAP: c=MAP[c]
    elif re.fullmatch(r'\d+%',c): c=num(c[:-1])+' percent'
    elif re.fullmatch(r'1[1-9]\d\d',c): c=num(c[:2])+(' hundred' if c[2:]=='00' else ' oh '+num(c[3]) if c[2]=='0' else ' '+num(c[2:]))  # years
    elif re.fullmatch(r'[\d,]+',c): c=num(c.replace(',',''))
    return a+c+z
def parse(path):
    """-> dict(meta, scenes=[{id,mood,lines:[{who,emotion,text,say,toks,joke,beats}]}])"""
    meta={};sc=[]
    cast={'SAM':'A','ALFIE':'S'}  # '# cast: BEN=A bm_george | MAYA=S af_heart' = other people and voices
    for ln in open(path,encoding='utf8'):
        ln=ln.rstrip()
        m=re.match(r'# (\w+): (.+)',ln)
        if m:
            meta[m[1]]=m[2]
            if m[1]=='cast': cast={x.split('=')[0].strip():x.split('=')[1].split()[0] for x in m[2].split('|')}
            continue
        m=re.match(r'## (\w+)(.*)',ln)
        if m: sc.append(dict(id=m[1],lines=[],**dict(re.findall(r'(\w+)=(\S+)',m[2])))); continue
        m=re.match(r'('+'|'.join(cast)+r'): \[([\w-]+)\] (.+)',ln)
        if m:
            t=m[3]; j='[JOKE]' in t; t=t.replace('[JOKE]','').strip(); k=t.split()
            sc[-1]['lines'].append(dict(who=cast[m[1]],emotion=m[2],text=t,toks=k,say=re.sub(r'(^|[.?!] )([a-z])',lambda m:m[1]+m[2].upper(),' '.join(map(tok,k))),joke=j,beats=[])); continue
        m=re.match(r'\s*> (.+)',ln)
        if m: sc[-1]['lines'][-1]['beats'].append(m[1])
    return dict(meta=meta,scenes=sc)
if __name__=='__main__':
    import sys
    for s in parse(sys.argv[1])['scenes']:
        for l in s['lines']: print(s['id'],l['who'],l['say'])
