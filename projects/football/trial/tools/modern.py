# swap old football shots for today's players: KEY=file box|focus x,y,zoom
F='/home/user/alfie-video-kit/projects/football/trial/pics.txt'
M='''s02e1=bre1 0,.05,1,.80|.45,.45
s02e2=bre2 0,.2,.95,.85|.5,.5
s03c1=hul1 0,0,1,.72|.5,.35
s03c3=hul3 .1,.1,1,.92|.4,.5
s03e1=hul2 0,.05,1,.85|.5,.4
s04c1=bou4 .34,.3,1,1|.6,.5
s04c2=san1 .2,0,.72,1|.5,.6
s04c3=bou5 0,0,1,.95|.4,.4
s04e1=bou1 0,0,1,.75|.5,.4
s04e2=cel1 0,.05,1,.95|.4,.4
s05e1=new3 .1,.2,1,.92|.5,.4
s05e2=new4 0,.1,1,.92|.5,.45
s06d1=for1 0,0,1,1|.5,.5
s06d2=for3 0,0,1,.95|.5,.35
s06e4=for2 0,.0,1,.42|.5,.4
s07c1=eds2 0,.5,1,1|.5,.35
s07c2=eds1 .1,.1,.95,1|.5,.5
s07e1=ips4 0,0,1,1|.5,.5
s07e3=ips2 0,0,1,.5|.5,.35
s09c2=ful3 0,0,1,1|.5,.35
s09e2=ful2 0,.35,1,1|.45,.5
s10e1=sun1 0,.1,1,.95|.5,.5
s10e2=sun2 .2,.1,1,.95|.6,.4
s12e1=cry1 0,.05,1,1|.5,.55
s12e2=cry3 0,.05,1,.95|.5,.45
s13c4=liv4 0,.05,1,.85|.5,.35
s13e1=eve2 0,.1,1,1|.5,.5
s14e5=lee3 0,.05,1,.9|.5,.4
s15c1=liv1 .2,.1,.8,.95|.5,.4
s15f1=liv2 0,.15,1,.85|.5,.4
s16c2=vil2 0,.05,1,1|.5,.5
s16e3=vil3 .05,.2,.95,1|.5,.5
s16e5=vil1 0,.2,1,.75|.5,.4
s17e2=che2 .05,.1,.95,1|.5,.5
s17g1=che3 0,.1,1,1|.5,.45
s18c4=ars4 0,.1,1,1|.5,.5
s18f2=ars1 0,0,1,.9|.45,.4
s19f2=mci3 .2,.05,1,.95|.45,.35
s20c1=mci5 0,.2,1,.85|.5,.5
s21h2=cry2 0,0,1,1|.5,.5'''
N={}
for l in M.split('\n'):
    k,r=l.split('=');f,r=r.split(' ');b,v=r.split('|');N[k]=f'{k} | trn_{f} | {v},1.0 | {v},1.08 | {b}\n'
L=open(F).read().split('\n');out=[];seen=set()
for l in L:
    k=l.split('|')[0].strip()
    if k in N:out.append(N[k].rstrip());seen.add(k)
    else:out.append(l)
for k in N:
    if k not in seen:out.append(N[k].rstrip());print('added',k)
open(F,'w').write('\n'.join(out))
