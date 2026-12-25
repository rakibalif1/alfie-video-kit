# which pictures used by the film are still missing + state
import os,re
s=open('/home/user/newcomers/full/page/shots.js').read();u=list(dict.fromkeys(re.findall(r"i:'(\w+)'",s)))
K='/home/user/alfie-video-kit/projects/studio_kit/photos/'
m=[n for n in u if not any(os.path.exists(p) for p in(f'/home/user/newcomers/ph/d/{n}.jpg',K+n+'.jpg')) and n not in('embank','lbridge','parl','caesar','stone1880')]
print(len(u),'used, missing',len(m),':',' '.join(m))
