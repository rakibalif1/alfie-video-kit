#!/usr/bin/env python3
"""Free pictures from many archives at once, so we never depend on Wikimedia alone (owner, Dec 25 2026).
Sources: Europeana (open licences only: national libraries of Scotland and Wales, Dutch National Archive and others), Internet Archive, Wellcome Collection,
DigitalNZ, Library of Congress, Openverse, The Met, Cleveland, Art Institute of Chicago. Only public domain, CC0, CC BY and CC BY-SA are kept.
 open_pics.py find DIR "key=words" ...    -> DIR/key.jpg numbered sheet + DIR/open.json   (add  SRC=eu,ia,...  to use only some)
 open_pics.py keep DIR key#n=newname ...  -> DIR/d/newname.jpg (big file) + meta.json (title, licence, author, page)
Always LOOK at the picture and open its page: check what it shows, the date and the licence."""
import sys,os,json,re,io,html,urllib.parse as U,urllib.request as Q
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image,ImageDraw
def get(u,t=15): return Q.urlopen(Q.Request(u,headers={'User-Agent':'explainer-photo-search/1.0'}),timeout=t).read()
def js(u): return json.loads(get(u))
q=lambda s:U.quote(s);f1=lambda x:(x[0] if isinstance(x,list) and x else x) or '';cl=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',str(f1(s))))).strip()
def lic(u):
    u=str(f1(u)).lower()
    if re.search(r'nc|nd(/|-|$)',u.split('licenses/')[-1]) and 'licenses/' in u: return ''
    if 'zero' in u or u=='cc0': return 'CC0'
    if 'publicdomain/mark' in u or u in('pdm','public domain') or 'noc-us' in u and 0: return 'Public domain'
    m=re.search(r'(by-sa|by)/([\d.]+)',u);return 'CC %s %s'%(m[1].upper(),m[2]) if m else ''
def eu(s): return [dict(t=cl(i.get('title')),by=cl(i.get('dcCreator') or i.get('dataProvider')),who=cl(i.get('dataProvider')),date=cl(i.get('year')),lic=lic(i.get('rights')),th=f1(i.get('edmPreview')),url=f1(i.get('edmIsShownBy')),page=i['guid'].split('?')[0]) for i in js('https://api.europeana.eu/record/v2/search.json?wskey=api2demo&query=%s&reusability=open&media=true&qf=TYPE:IMAGE&rows=24&profile=rich'%q(s))['items']]
def wel(s): return [dict(t=cl(i['source'].get('title','')),by='Wellcome Collection',date='',lic=lic((i['locations'][0].get('license') or {}).get('url','')),th=i['thumbnail']['url'].replace('/info.json','/full/300,/0/default.jpg'),url=i['locations'][0]['url'].replace('/info.json','/full/1600,/0/default.jpg'),page='https://wellcomecollection.org/works/'+i['source']['id']) for i in js('https://api.wellcomecollection.org/catalogue/v2/images?query=%s&pageSize=12&locations.license=cc-by,pdm,cc-0'%q(s))['results']]
def nz(s): return [dict(t=cl(i.get('title')),by=cl(i.get('creator') or i.get('display_content_partner')),date=cl(i.get('date'))[:10],lic=lic(i.get('rights_url') or i.get('copyright')),th=i.get('thumbnail_url') or i.get('large_thumbnail_url'),url=i.get('object_url') or i.get('large_thumbnail_url'),page=i.get('landing_url') or '') for i in js('https://api.digitalnz.org/records.json?text=%s&and[category][]=Images&and[usage][]=Use+commercially&per_page=15'%q(s))['search']['results']]
def ia(s): return [dict(t=cl(i['title']),by=cl(i.get('creator')),date=cl(i.get('date'))[:10],lic=lic(i.get('licenseurl')),th='https://archive.org/services/img/'+i['identifier'],url='ia:'+i['identifier'],page='https://archive.org/details/'+i['identifier']) for i in js('https://archive.org/advancedsearch.php?q=%s&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=date&fl[]=licenseurl&rows=15&output=json'%q('(%s) AND mediatype:image AND licenseurl:*'%s))['response']['docs']]
def loc(s): return [dict(t=cl(i['title']),by=cl(i.get('contributor')),date=cl(i.get('date'))[:10],lic='Public domain' if 'no known restrictions' in json.dumps(i).lower() else '',th=f1(i.get('image_url')),url=(i.get('image_url') or [''])[-1].split('#')[0],page=i['url']) for i in js('https://www.loc.gov/photos/?q=%s&fo=json&c=15&at=results'%q(s))['results']]
def ov(s): return [dict(t=cl(i['title']),by=cl(i.get('creator')),date='',lic=lic(i.get('license_url') or i['license']),th=i['thumbnail'],url=i['url'],page=i['foreign_landing_url']) for i in js('https://api.openverse.org/v1/images/?q=%s&license_type=commercial,modification&page_size=20&excluded_source=wikimedia'%q(s))['results']]
def met(s):
    I=js('https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=%s&hasImages=true&limit=8'%q(s));I=(I.get('objectIDs') or [])[:8];o=[]
    for n in I:
        i=js('https://collectionapi.metmuseum.org/public/collection/v1/objects/%s'%n)
        if i.get('isPublicDomain'): o.append(dict(t=i['title'],by=i['artistDisplayName'],date=i['objectDate'],lic='CC0',th=i['primaryImageSmall'],url=i['primaryImage'],page=i['objectURL']))
    return o
def cle(s): return [dict(t=i['title'],by=cl([c['description'] for c in i.get('creators',[])]),date=i.get('creation_date',''),lic='CC0',th=i['images']['web']['url'],url=i['images']['print']['url'],page=i['url']) for i in js('https://openaccess-api.clevelandart.org/api/artworks/?q=%s&cc0=1&has_image=1&limit=8'%q(s))['data']]
def aic(s): return [dict(t=i['title'],by=cl(i.get('artist_title')),date=cl(i.get('date_display')),lic='CC0',th='https://www.artic.edu/iiif/2/%s/full/200,/0/default.jpg'%i['image_id'],url='https://www.artic.edu/iiif/2/%s/full/843,/0/default.jpg'%i['image_id'],page='https://www.artic.edu/artworks/%s'%i['id']) for i in js('https://api.artic.edu/api/v1/artworks/search?q=%s&query[term][is_public_domain]=true&fields=id,title,image_id,artist_title,date_display&limit=8'%q(s))['data'] if i.get('image_id')]
ALL=dict(eu=eu,wel=wel,nz=nz,ia=ia,loc=loc,ov=ov,met=met,cle=cle,aic=aic)
if __name__=='__main__':
    D=sys.argv[2];os.makedirs(D+'/d',exist_ok=True);J=D+'/open.json';DB=json.load(open(J)) if os.path.exists(J) else {}
    if sys.argv[1]=='find':
        S=(os.environ.get('SRC') or ','.join(ALL)).split(',')
        def one(a):
            n,s=a
            try: r=ALL[n](s);return n,[dict(x,src=n) for x in r if x.get('lic') and x.get('url') and x.get('th')],len(r)
            except Exception as e: return n,[],str(e)[:60]
        for a in sys.argv[3:]:
            k,s=a.split('=',1)
            with TP(9) as p: R=list(p.map(one,[(n,s) for n in S]))
            print(k,' '.join(f'{n}:{len(r)}/{c}' for n,r,c in R));L=[x for _,r,_ in R for x in r]
            def th(x):
                try: im=Image.open(io.BytesIO(get(x['th'],12))).convert('RGB');im.thumbnail((236,190));return im
                except Exception: return None
            with TP(12) as p: T=list(p.map(th,L))
            L=[(x,t) for x,t in zip(L,T) if t][:48];DB[k]=[x for x,_ in L]
            if not L: continue
            I=Image.new('RGB',(8*240,-(-len(L)//8)*216),'#222')
            for i,(x,t) in enumerate(L): I.paste(t,(i%8*240,i//8*216));ImageDraw.Draw(I).text((i%8*240+3,i//8*216+192),f"{i} {x['src']} {x['date'][:10]} {x['t'][:26]}",fill='#ff0')
            I.save(f'{D}/{k}.jpg',quality=82);json.dump(DB,open(J,'w'),indent=0,ensure_ascii=False)
    else:
        MF=D+'/meta.json';M=json.load(open(MF)) if os.path.exists(MF) else {}
        for a in sys.argv[3:]:
            k,n,w=re.match(r'(.+)#(\d+)=(\w+)',a).groups();x=DB[k][int(n)];u=x['url']
            if u.startswith('ia:'):
                i=u[3:];F=[f for f in js('https://archive.org/metadata/'+i)['files'] if f['name'].lower().endswith(('.jpg','.jpeg','.png')) and '_thumb' not in f['name']];u='https://archive.org/download/%s/%s'%(i,q(max(F,key=lambda f:int(f.get('size',0)))['name']))
            try: im=Image.open(io.BytesIO(get(u,60))).convert('RGB')
            except Exception as e: print(w,'big file failed, small one used:',str(e)[:60]);im=Image.open(io.BytesIO(get(x['th'],30))).convert('RGB')
            if max(im.size)>2400: im.thumbnail((2400,2400))
            im.save(f'{D}/d/{w}.jpg',quality=92);M[w]=dict(x,w=im.width,h=im.height);print(w,im.size,x['lic'],'|',x['t'][:70],'|',x['by'][:40],'|',x['page']);json.dump(M,open(MF,'w'),indent=0,ensure_ascii=False)
