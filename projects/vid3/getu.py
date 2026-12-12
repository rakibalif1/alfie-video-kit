import sys,re,subprocess,html
def txt(h):
    h=re.sub(r'(?is)<(script|style|nav|footer|header).*?</\1>','',h); h=re.sub(r'(?i)</(p|li|h\d|tr|div)>','\n',h); h=re.sub(r'<[^>]+>','',h); h=html.unescape(h); return re.sub(r'\n\s*\n+','\n',h)
out=''
for u in sys.argv[2:]:
    r=subprocess.run(['curl','-sSL','-m','40','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
    out+=f"\n\n===== {u} (len {len(r)})\n"+txt(r)[:40000]
open(sys.argv[1],'w').write(out)
