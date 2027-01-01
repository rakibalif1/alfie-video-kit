# modern.py : Dec 27 2026, puts today's players and the named people into pics.txt (old lines are replaced or moved one place on)
F='/home/user/alfie-video-kit/projects/football/school/pics.txt';D={}
for l in open(F):
    if '|' in l and l[0]!='#':D[l.split('|')[0].strip()]=l.rstrip('\n').split('|',1)[1]
mv=lambda a,b:D.__setitem__(b,D.pop(a))
# room for one more picture in these lines
mv('s03c3','s03c4');mv('s03c2','s03c3')
mv('s12b4','s12b5');mv('s12b3','s12b4')
for n in(5,4,3,2):mv(f's14b{n}',f's14b{n+1}')
mv('s20c3','s20c4');mv('s20c2','s20c3')
mv('s22b4','s22b5');D.pop('s22b3')
mv('s24c3','s24c4');D.pop('s24c1')
M='''s00a2=hav1 0,0,1,1|.5,.3
s00a3=livp 0,.05,1,1|.5,.35
s00c2=eze1 0,.02,1,.55|.5,.3
s01a1=old1 0,.1,1,1|.5,.4
s01b1=old2 0,.05,1,1|.5,.45
s01c1=roth 0,0,1,.45|.6,.4
s03a2=mck2 0,.05,1,.95|.6,.3
s03b1=mck1 .1,.05,.9,.6|.5,.2
s04a2=qpr3 0,0,1,1|.5,.5
s04b1=lesf .1,.05,.95,1|.5,.4
s04b2=cala 0,0,1,.4|.5,.3
s04b3=lwb2 0,0,1,.5|.5,.3
s04b4=pal1 0,0,1,.45|.5,.3
s04c1=qpr1 0,0,1,1|.4,.45
s05c2=c_vin3 0,0,1,1|.5,.5
s06a3=shw4 0,0,1,1|.5,.55
s06b1=shw2 0,.1,1,1|.5,.5
s06b2=shw3 0,.05,1,1|.5,.5
s06c1=shw1 0,.15,1,1|.5,.5
s07b1=nor2 0,.1,1,.8|.5,.5
s07a2=nor1 0,0,1,1|.5,.4
s08a1=cov1 0,0,1,1|.5,.5
s08a2=cov2 0,.05,1,1|.5,.5
s08b2=c_str1 0,0,1,1|.5,.5
s08b6=lam1 .1,0,.9,.9|.5,.3
s09a2=forf 0,.05,1,1|.5,.35
s09b1=wil1 0,0,1,.6|.5,.3
s09b2=hud1 0,.05,1,1|.5,.35
s10a1=rob2 .1,.1,.9,1|.4,.3
s10a2=mid1 0,.05,1,1|.5,.5
s10c1=mid2 0,.05,1,1|.4,.4
s12a2=trn_lee1 0,0,1,1|.5,.3
s12b3=can1 0,.1,1,.9|.55,.45
s13a2=whar 0,0,1,.55|.5,.3
s13b1=mate 0,0,1,.55|.5,.3
s14a1=bla1 0,.05,1,1|.5,.5
s14a2=bla2 0,.05,1,1|.5,.5
s14b2=c_shea2 0,0,1,1|.5,.5
s15a1=sot1 0,.15,1,1|.5,.5
s15a2=sot3 0,0,1,1|.5,.5
s15b1=c_sou1 0,0,1,1|.5,.5
s15b2=c_weah4 0,0,1,1|.5,.5
s15b4=sot2 0,.05,1,1|.5,.4
s16b3=lom1 0,0,1,.85|.5,.3
s17a1=dsm1 0,0,1,1|.5,.5
s17b1=gre2 .2,.15,.8,.75|.4,.5
s17b2=gre1 0,0,1,.6|.5,.35
s17b3=trn_wat1 0,0,1,1|.5,.3
s18a1=everf 0,.05,1,1|.5,.5
s18a3=cuc1 0,0,1,.55|.5,.3
s18a4=wir1 0,0,1,.55|.5,.3
s18a5=mad1 0,0,1,.45|.5,.3
s18a6=mufa 0,0,1,1|.5,.4
s19a1=bai1 0,0,1,.55|.5,.3
s19a2=pic1 0,0,1,.55|.5,.3
s19b5=moy1 0,0,1,.55|.5,.3
s20a1=trn_tot2 0,.1,1,1|.5,.6
s20c2=kli1 0,0,1,.5|.5,.35
s21a1=cai1 0,0,1,.55|.5,.3
s21a2=san1 0,0,1,.55|.5,.3
s21b2=c_vin1 0,0,1,1|.5,.5
s22a1=ali1 0,0,1,.55|.5,.3
s22a2=szo1 0,0,1,.55|.5,.3
s22b2=gak1 0,0,1,.55|.5,.3
s22b3=robt 0,0,1,.55|.5,.3
s22b4=klo1 0,0,1,.5|.5,.3
s23a1=mos1 0,0,1,.45|.5,.3
s23b4=hen1 0,0,1,.7|.5,.3
s23b5=jes1 0,0,1,.7|.5,.3
s24c1=can2 .2,.05,.7,.55|.45,.4
s25a4=mk2 0,.05,1,1|.5,.5
s25b2=afc2 0,.05,1,1|.5,.5
s25c1=afc3 0,0,1,1|.5,.5
s25c2=afc1 0,.1,1,1|.5,.5'''
import os
for l in M.split('\n'):
    k,r=l.split('=');f,r=r.split(' ');b,v=r.split('|');f=f if f.startswith(('trn_','c_')) else 'snw_'+f
    if not os.path.exists(f'/home/user/school/raw/{f}.jpg'):print('not there yet',k,f)
    D[k]=f' {f} | {v},1.0 | {v},1.07 | {b}'
open(F,'w').write('# made by tools/mkpics.py, then tools/modern.py\n'+'\n'.join(f'{k} |{D[k]}' for k in sorted(D))+'\n')
