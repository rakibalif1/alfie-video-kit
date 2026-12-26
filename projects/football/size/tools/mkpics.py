# compact list -> pics.txt.  KEY=file  box  viewY(optional) viewX(optional)
T='''
s00b1=s00b1 0,0,1,1
s00b2=muse13 .02,.05,.98,.95
s00b3=scale4 0,0,1,1
s00c4=s00c4 0,0,1,1
s00c5=s00c5 0,0,1,1
s00c7=sc_cheese 0,0,1,1 .4
s00d1=sc_rabbit 0,.05,1,.95 .5
s00d2=an_squirrel 0,0,1,1
s00d3=s00d1 0,0,1,1
s00e1=sc_big 0,0,1,1 .25
s01c1=ti_book 0,0,1,1
s02c1=s02c1 0,0,1,1
s04c1=s04c1 0,0,1,1
s05d1=sw_two 0,0,1,1
s05d2=an_goosew 0,0,1,1 .3
'''
import os
AV=dict(an_giraffe='.5,.75,1 | .5,.22,1',an_stag='.5,.75,1 | .5,.3,1',an_eleph='.5,.7,1 | .5,.25,1',an_wolf='.5,.7,1 | .5,.3,1',an_horse='.5,.75,1 | .5,.25,1',an_hippo='.5,.25,1 | .5,.75,1')
o=[];W='/home/user/size/raw/'
for l in T.split('\n'):
    if not l.strip(): continue
    q=l.split();k,f=q[0].split('=');y=float(q[2]) if len(q)>2 else .5;x=float(q[3]) if len(q)>3 else .5;n=int(k[-1])+ord(k[3])
    a,b=(f'{x},{y},1',f'{x},{y},1.09') if n%2 else (f'{x},{y},1.09',f'{x},{y},1');o.append(f'{k} | {f} | {a} | {b} | {q[1]}')
for k in 'an_mouse an_hedgehog an_squirrel an_hare an_goose an_fox an_swan an_deer an_wolf an_stag an_tiger an_zebra an_horse an_giraffe an_hippo an_rhino an_eleph an_orca an_hump an_blue op_mouse op_whale'.split(): o.append(f'{k} | {k} | {AV.get(k,".5,.5,1 | .5,.5,1.08")} | 0,0,1,1')
open(os.path.dirname(os.path.abspath(__file__))+'/../pics.txt','w').write('# made by tools/mkpics.py\n'+'\n'.join(o)+'\n')
print(len(o),'keys, waiting for:',' '.join(l.split('|')[1].strip() for l in o if not os.path.exists(W+l.split('|')[1].strip()+'.jpg')))
