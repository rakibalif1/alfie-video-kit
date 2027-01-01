# metal podiums on real grass, path traced, transparent sky (the stadium photo goes behind in thumb html). podium.py OUT.png [scale%] [samples]
import bpy,math,random,sys,numpy as np
O=sys.argv[1];PC=int(sys.argv[2]) if len(sys.argv)>2 else 40;SP=int(sys.argv[3]) if len(sys.argv)>3 else 32
import os;BADGE=os.environ.get('BADGE','/home/user/chm/th2/b/chelsea.png');FONT=__file__.rsplit('/',1)[0]+'/ArchivoBlack.ttf';random.seed(4);np.random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=S.collection
def link(n,d):o=bpy.data.objects.new(n,d);C.objects.link(o);return o
def mat(n,col,metal=0,rough=.5,em=None,es=0,bump=0,scr=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');L=t.links
    p.inputs['Base Color'].default_value=(*col,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
    if em:p.inputs['Emission Color'].default_value=(*em,1);p.inputs['Emission Strength'].default_value=es
    if scr:   # worn metal: big stains + fine scratches change colour, roughness and height
        c=t.nodes.new('ShaderNodeTexCoord');a=t.nodes.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=2.2;a.inputs['Detail'].default_value=12
        g=t.nodes.new('ShaderNodeMapping');g.inputs['Scale'].default_value=(3,3,60);b=t.nodes.new('ShaderNodeTexNoise');b.inputs['Scale'].default_value=5;b.inputs['Detail'].default_value=8
        L.new(c.outputs['Object'],a.inputs['Vector']);L.new(c.outputs['Object'],g.inputs['Vector']);L.new(g.outputs[0],b.inputs['Vector'])
        r=t.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=.35;r.inputs[2].default_value=.68;r.inputs[3].default_value=max(.12,rough-.17);r.inputs[4].default_value=rough+.25;L.new(a.outputs[0],r.inputs[0]);L.new(r.outputs[0],p.inputs['Roughness'])
        k=t.nodes.new('ShaderNodeValToRGB');k.color_ramp.elements[0].position=.3;k.color_ramp.elements[1].position=.7;k.color_ramp.elements[0].color=(*[v*.72 for v in col],1);k.color_ramp.elements[1].color=(*col,1);L.new(a.outputs[0],k.inputs[0]);L.new(k.outputs[0],p.inputs['Base Color'])
        u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=scr;u.inputs['Distance'].default_value=.02;L.new(b.outputs[0],u.inputs['Height']);L.new(u.outputs[0],p.inputs['Normal'])
    return m
def mesh(n,v,f,m):
    d=bpy.data.meshes.new(n);d.from_pydata([tuple(map(float,q)) for q in v],[],[tuple(map(int,q)) for q in f]);d.materials.append(m);return link(n,d)
def bev(o,w,s=3):b=o.modifiers.new('b','BEVEL');b.width=w;b.segments=s;b.limit_method='ANGLE';return o
def octo(n,x,w,d,c,z0,z1,m,b=.03):
    a=w/2;e=d/2;P=[(-a+c,-e),(a-c,-e),(a,-e+c),(a,e-c),(a-c,e),(-a+c,e),(-a,e-c),(-a,-e+c)]
    return bev(mesh(n,[(x+p,q,z) for z in(z0,z1) for p,q in P],[tuple(range(7,-1,-1)),tuple(range(8,16))]+[(i,(i+1)%8,8+(i+1)%8,8+i) for i in range(8)],m),b)
def frame(x,y,z,w,h,c,t,m,dep=.05,rot=0):  # bevelled ring with cut corners on a face
    def ring(w,h,c):a=w/2;b=h/2;return[(-a+c,-b),(a-c,-b),(a,-b+c),(a,b-c),(a-c,b),(-a+c,b),(-a,b-c),(-a,-b+c)]
    R=ring(w,h,c);Q=ring(w-2*t,h-2*t,c*.85);v=[(p,-k,q) for k in(0,dep) for W in(R,Q) for p,q in W];f=[]
    for i in range(8):
        j=(i+1)%8;f+=[(16+i,16+j,24+j,24+i),(i,j,16+j,16+i),(8+j,8+i,24+i,24+j)]
    o=mesh('fr',v,f,m);o.location=(x,y,z);o.rotation_euler[2]=rot;return bev(o,.012,2)
def text(s,x,y,z,size,m,ext=.06,b=.02,f=FONT):
    d=bpy.data.curves.new('t','FONT');d.body=s;d.font=bpy.data.fonts.load(f,check_existing=True);d.size=size;d.extrude=ext;d.bevel_depth=b;d.bevel_resolution=3;d.align_x='CENTER';d.align_y='CENTER';d.materials.append(m)
    o=link('t',d);o.location=(x,y,z);o.rotation_euler[0]=math.pi/2;return o
def area(x,y,z,tx,ty,tz,e,c,sz):
    d=bpy.data.lights.new('a','AREA');d.energy=e;d.color=c;d.size=sz;o=link('a',d);o.location=(x,y,z)
    from mathutils import Vector
    o.rotation_euler=(Vector((tx,ty,tz))-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler();return o
steel=mat('steel',(.62,.65,.7),1,.28,scr=.15);gold=mat('gold',(.9,.58,.16),1,.25,scr=.12)
def podium(x,w,h,col,trim,num,nm,y=0):
    body=mat('b'+num,col,.75,.36,scr=.25);dark=mat('d'+num,[v*.35 for v in col],.7,.5,scr=.3);d=2.4;c=.5
    octo('base',x,w+.22,d+.22,c+.05,0,.16,body);octo('b2',x,w+.1,d+.1,c,.16,.24,trim,.02);octo('body',x,w,d,c,.24,h-.24,body)
    octo('t2',x,w+.1,d+.1,c,h-.24,h-.17,trim,.02);octo('top',x,w+.2,d+.2,c+.04,h-.17,h,body,.035)
    fw=w-2*c;H=h-.48;zc=h/2;yy=y-d/2
    frame(x,yy,zc,fw-.1,H-.1,.16,.05,trim);frame(x,yy+.01,zc,fw-.3,H-.28,.14,.03,dark,.03)
    for sx in(-1,1):
        for sz in(-1,1):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.045,location=(x+sx*(fw/2-.17),yy-.03,zc+sz*(H/2-.17)));bpy.context.object.scale[1]=.6;bpy.context.object.data.materials.append(steel)
        frame(x+sx*(w/2-c/2),yy+c/2,zc,c*1.414-.16,H-.2,.09,.035,trim,.035,rot=sx*math.pi/4)
    return text(num,x,yy-.06,zc+(.02),H*1.02,nm,.07,.022)
X3,X1,X2=3.62,0,-3.62
podium(X3,3.3,1.22,(.02,.10,.62),gold,'3',mat('n3',(1,.72,.25),1,.22))
podium(X1,3.7,2.25,(.72,.012,.02),steel,'1',mat('n1',(1,.9,.9),.2,.3,(1,.4,.35),.3))
podium(X2,3.3,1.72,(.05,.055,.065),steel,'2',mat('n2',(.8,.84,.9),1,.24))
text('?',X1,-.1,3.4,2.45,mat('q1',(1,.5,.5),0,.15,(1,.3,.26),3.2),.2,.05)
text('?',X2,0,2.6,2.1,mat('q2',(.55,.6,.68),1,.25,scr=.1),.16,.045)
# badge: gold coin with the crest on its face
r=.96;bz=2.92;bpy.ops.mesh.primitive_cylinder_add(vertices=128,radius=r,depth=.2,location=(X3,-.1,bz),rotation=(math.pi/2,0,0));o=bpy.context.object;o.data.materials.append(gold);bev(o,.04)
im=bpy.data.images.load(BADGE);m=bpy.data.materials.new('crest');m.use_nodes=True;t=m.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');i=t.nodes.new('ShaderNodeTexImage');i.image=im;t.links.new(i.outputs[0],p.inputs['Base Color']);t.links.new(i.outputs[1],p.inputs['Alpha']);t.links.new(i.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=.12;p.inputs['Roughness'].default_value=.3;p.inputs['Coat Weight'].default_value=.6
s=r*.985;q=mesh('crest',[(-s,0,-s),(s,0,-s),(s,0,s),(-s,0,s)],[(0,1,2,3)],m);uv=q.data.uv_layers.new();[setattr(uv.data[k],'uv',w) for k,w in enumerate(((0,0),(1,0),(1,1),(0,1)))];q.location=(X3,-.205,bz)
# pitch: soil, white line, real blades
mesh('soil',[(-30,-14,0),(30,-14,0),(30,17,0),(-30,17,0)],[(0,1,2,3)],mat('soil',(.018,.05,.012),0,1))
mesh('line',[(-.12,-14,.06),(.12,-14,.06),(.12,-1.6,.06),(-.12,-1.6,.06)],[(0,1,2,3)],mat('ln',(.8,.8,.8),0,.9))
def blades(n,x,y0,y1,hh,m):
    a=np.random.uniform(-x,x,n);b=np.random.uniform(y0,y1,n);h=np.random.uniform(.5,1,n)*hh;g=np.random.uniform(0,6.28,n);w=hh*.07;dx=np.cos(g)*w;dy=np.sin(g)*w;lx=np.random.normal(0,.35,n)*hh;ly=np.random.normal(0,.35,n)*hh
    v=np.stack([np.stack([a-dx,b-dy,0*a],1),np.stack([a+dx,b+dy,0*a],1),np.stack([a+lx,b+ly,h],1)],1).reshape(-1,3)
    d=bpy.data.meshes.new('g');d.vertices.add(3*n);d.vertices.foreach_set('co',v.ravel());d.loops.add(3*n);d.loops.foreach_set('vertex_index',np.arange(3*n));d.polygons.add(n);d.polygons.foreach_set('loop_start',np.arange(0,3*n,3));d.update();d.materials.append(m);link('g',d)
g1=mat('g1',(.045,.17,.02),0,.6);g2=mat('g2',(.09,.24,.035),0,.6)
blades(260000,9,-7,-.8,.11,g1);blades(160000,9,-7,-.8,.12,g2);blades(160000,26,-.8,16,.14,g1);
# light
area(0,-8,10,0,0,1.6,620,(1,.90,.86),4);area(-9,4,7,-2,0,1.5,1500,(1,.25,.22),2.5);area(9,4,7,2,0,1.5,1500,(1,.25,.22),2.5);area(-7,-7,3.4,X3,0,1.5,330,(.75,.86,1),2);area(7,-7,3.4,X2,0,1.4,330,(.8,.88,1),2)
area(0,9,9,0,0,2,1500,(1,.12,.1),8);area(0,5,3.4,0,0,3,160,(1,.1,.1),1.5)
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;bgn=next(x for x in W.node_tree.nodes if x.type=='BACKGROUND');bgn.inputs[0].default_value=(.05,.006,.008,1);bgn.inputs[1].default_value=.7
cam=bpy.data.cameras.new('c');co=link('c',cam);co.location=(0,-15,1.95);co.rotation_euler=(math.pi/2,0,0);cam.lens=46;cam.shift_y=.052;cam.dof.use_dof=True;cam.dof.focus_distance=13.8;cam.dof.aperture_fstop=.9;S.camera=co
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=SP;S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=6;S.cycles.sample_clamp_indirect=6
S.render.resolution_x=2560;S.render.resolution_y=1440;S.render.resolution_percentage=PC;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.film_transparent=True;S.render.threads_mode='FIXED';S.render.threads=4
S.render.image_settings.file_format='PNG';S.render.image_settings.color_depth='16';S.render.filepath=O;bpy.ops.render.render(write_still=True)
