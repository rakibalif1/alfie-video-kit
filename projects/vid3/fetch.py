import sys,json,re,subprocess,html
def txt(h):
    h=re.sub(r'(?is)<(script|style).*?</\1>','',h); h=re.sub(r'(?i)</(p|li|h\d|tr|div)>','\n',h); h=re.sub(r'(?i)<br\s*/?>','\n',h); h=re.sub(r'<[^>]+>','',h); h=html.unescape(h); return re.sub(r'\n\s*\n+','\n',h)
def gov(path):
    out=subprocess.run(['curl','-sS','-m','30','https://www.gov.uk/api/content/'+path],capture_output=True,text=True).stdout
    try: d=json.loads(out)
    except Exception as e: return f'FAILED {path}\n'
    s=f"# {d.get('title')}\nURL: https://www.gov.uk/{path}\nUPDATED: {d.get('public_updated_at')} / first published {d.get('first_published_at')}\n"
    det=d.get('details',{})
    parts=det.get('parts')
    if parts:
        for p in parts: s+=f"\n## {p['title']}\n"+txt(p['body'])
    else:
        for k in ('body','introduction','more_information'):
            if det.get(k): s+=txt(det[k]) if isinstance(det[k],str) else ''
        if d.get('description'): s+=d['description']
    return s
paths=sys.argv[2:]; open(sys.argv[1],'w').write('\n\n=====\n\n'.join(gov(p) for p in paths))
