import bpy, math, json, os, random
from mathutils import Vector
from math import sin, cos, pi
from collections import defaultdict

# Coordinates used by Nekrovahl: Y up, Z forward. The Blender scene uses Z up.
ROOT=os.path.dirname(os.path.abspath(__file__))
random.seed(982)
PIVOTS={'body':(0,0,0),'head':(0,1.04,.73),'tail':(0,.84,-.73)}
for side in (-1,1):
 for front in (False,True):
  key=('L' if side<0 else 'R')+('F' if front else 'H')
  PIVOTS[key]=(side*(.205 if front else .19),.8 if front else .76,.49 if front else -.53)
  PIVOTS[key+'lower']=(0,-.39,.015 if front else .13)
matcolors={'fur':(0.048,.052,.054),'ruff':(.020,.023,.024),'guard':(.052,.057,.055),
 'muzzle':(.031,.035,.036),'nose':(.012,.012,.013),'inner':(.077,.058,.053),'eye':(.25,.55,.49),'pupil':(.008,.015,.013),'claw':(.055,.058,.056)}
G=defaultdict(lambda:[[],[]])
def add(slot,mat,verts,faces):
 V,F=G[slot,mat];o=len(V);V.extend([tuple(v) for v in verts]);F.extend([tuple(o+i for i in f) for f in faces])
def loft(slot,mat,rings,n=16,grain=.065):
 # rings: centres plus lateral/vertical radii along the local spine
 V=[];F=[]
 for i,(center,rx,ry) in enumerate(rings):
  p=Vector(center)
  a=Vector(rings[max(0,i-1)][0]);b=Vector(rings[min(i+1,len(rings)-1)][0])
  d=(b-a).normalized()
  ref=Vector((0,1,0)) if abs(d.y)<.9 else Vector((0,0,1))
  u=ref.cross(d).normalized();v=d.cross(u).normalized()
  for j in range(n):
   a=2*pi*j/n
   f=1+grain*(sin(j*3.1+i*.7)+.4*sin(j*6.6-i*1.6))
   V.append(p+u*(rx*cos(a)*f)+v*(ry*sin(a)*f))
 for i in range(len(rings)-1):
  for j in range(n):
   a=i*n+j;b=i*n+(j+1)%n;c=(i+1)*n+(j+1)%n;d=(i+1)*n+j
   F.extend([(a,b,c),(a,c,d)])
 F.extend([(0,i+1,i) for i in range(1,n-1)])
 k=(len(rings)-1)*n
 F.extend([(k,k+i,k+i+1) for i in range(1,n-1)])
 add(slot,mat,V,F)
def tuft(slot,mat,start,aim,r,w=.62,n=6):
 a=Vector(start);d=Vector(aim);b=a+d*.53;c=a+d
 loft(slot,mat,[(a,r*.81,r*w*.58),(b,r*.51,r*w*.40),(c,.0015,.0015)],n,.15)
# A single continuous volume runs from haunches to the neck and shoulders.
loft('body','fur',[
 ((0,.77,-.81),.07,.10),((0,.76,-.70),.206,.21),((0,.75,-.53),.252,.24),
 ((0,.765,-.26),.226,.218),((0,.82,.04),.245,.24),((0,.86,.27),.280,.26),
 ((0,.87,.49),.275,.285),((0,.91,.65),.244,.27),((0,1.00,.80),.202,.22),
 ((0,1.06,.87),.16,.175)],26,.05)
# Jagged guard hairs overlap the chest and neck, sweeping backwards/downward.
for i in range(8):
 z=.28+i*.069;y=.96+(z-.28)*.24
 for j in range(9):
  a=j*2*pi/9+(i%2)*.3
  x=.26*cos(a)*(1-.17*i/8);h=y+.23*sin(a)
  tuft('body','ruff' if j%3 else 'guard',(x,h,z),(x*.48,-.10-abs(sin(a))*.08,-.105-random.random()*.07),.052+.012*random.random(),.64,5)
# Subtle ridged fur on the spine and flanks.
for i in range(12):
 z=-.63+i*.075
 tuft('body','guard',(0,.99+.10*max(0,z),z),(random.uniform(-.07,.07),.045,-.115),.034,.5,5)
for s in (-1,1):
 for i in range(7):
  z=-.55+i*.145
  tuft('body','fur',(s*.21,.80,z),(s*.07,-.075,-.09),.035,.7,5)
# Head local to the anatomical neck joint.
loft('head','fur',[
 ((0,.065,-.145),.13,.14),((0,.11,-.04),.20,.19),((0,.14,.08),.213,.192),
 ((0,.12,.19),.175,.145),((0,.063,.30),.111,.096),
 ((0,.043,.43),.083,.076),((0,.035,.49),.068,.060)],24,.055)
loft('head','muzzle',[((0,-.003,.17),.132,.073),((0,-.033,.32),.091,.055),((0,-.017,.47),.069,.043)],16,.03)
loft('head','nose',[((0,.039,.452),.065,.047),((0,.045,.505),.075,.045),((0,.04,.528),.045,.027)],16,.025)
# Cheek hair and pointed pinnae.
for s in (-1,1):
 for j in range(7):
  a=.11+j*.035;tuft('head','ruff',(s*(.14+.02*sin(j)),.16-j*.027,.06+j*.008),(s*.10,-.055,-.15-j*.008),.041,.58,5)
 loft('head','fur',[((s*.127,.245,.01),.075,.076),((s*.152,.33,.00),.07,.058),((s*.177,.40,-.035),.049,.039),((s*.19,.46,-.052),.003,.003)],10,.08)
 loft('head','inner',[((s*.137,.28,.05),.047,.015),((s*.16,.37,.025),.045,.012),((s*.183,.43,-.025),.002,.002)],8,.04)
 # Recessed orbital rims with a small non-cartoon luminous iris.
 loft('head','muzzle',[((s*.152,.172,.143),.034,.026),((s*.19,.175,.161),.041,.028),((s*.203,.174,.175),.017,.018)],14,.0)
 loft('head','eye',[((s*.196,.177,.169),.025,.016),((s*.202,.178,.177),.017,.012),((s*.208,.176,.184),.009,.008)],12,0)
 loft('head','pupil',[((s*.207,.178,.18),.006,.007),((s*.211,.178,.183),.004,.005)],10,0)
# Four independent joint chains; actual paws and dewclaws.
for s in (-1,1):
 for front in (False, True):
  slot=('L' if s<0 else 'R')+('F' if front else 'H')
  dy=.015 if front else .13
  loft(slot,'fur',[((0,.115,0),.105,.133),((0,.017,.007),.126,.157) if not front else ((0,.017,.007),.105,.115),
   ((s*.012,-.16,-.02 if front else .095),.071,.086),((0,-.31,dy*.84),.059,.063),((0,-.455,dy),.054,.058)],14,.07)
  low=slot+'lower'
  loft(low,'fur',[((0,.095,0),.06,.067),((0,-.12,-.03 if front else -.078),.036,.045),
   ((0,-.245,-.006 if front else -.15),.042,.05),((0,-.32,-.02 if front else -.12),.048,.052)],12,.075)
  z=-.015 if front else -.12
  loft(low,'muzzle',[((0,-.32,z-.065),.045,.043),((0,-.334,z+.03),.073,.054),((0,-.339,z+.105),.065,.039),((0,-.339,z+.14),.037,.028)],14,.07)
  for toe in [-1,0,1]:
   loft(low,'claw',[((toe*.035,-.347,z+.081),.014,.016),((toe*.035,-.354,z+.14),.01,.012),((toe*.035,-.362,z+.17),.001,.001)],6,.02)
# A tapering, curved tail with overlapping guard hair; not a chain of spheres.
loft('tail','fur',[((0,0,.03),.095,.10),((0,-.05,-.13),.125,.13),((.024,-.14,-.27),.123,.114),((.062,-.25,-.43),.098,.089),((.102,-.36,-.57),.063,.061),((.125,-.35,-.73),.035,.035),((.14,-.31,-.85),.004,.005)],16,.10)
for j in range(12):
 z=-.11-j*.05;y=-.04-j*.027;a=j*2.399
 tuft('tail','ruff',(cos(a)*(.10-j*.004)+j*.009,y+sin(a)*.07,z),(.026,-.041,-.09),.038-j*.0015,.62,5)
# Construct and validate in Blender and export a compact game-readable mesh.
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
materials={}
for n,(r,g,b) in matcolors.items():
 m=bpy.data.materials.new(n);m.use_nodes=True;m.diffuse_color=(r,g,b,1)
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(r,g,b,1);bs.inputs['Roughness'].default_value=.31 if n in ('nose','eye','pupil') else .82
 if n=='eye':bs.inputs['Emission Color'].default_value=(r,g,b,1);bs.inputs['Emission Strength'].default_value=.55
 materials[n]=m
def origin(slot):
 p=Vector(PIVOTS[slot])
 if slot.endswith('lower'):p+=Vector(PIVOTS[slot[:-5]])
 return p
def blender(p):return (p[0],-p[2],p[1])
parts=[]
for (slot,mat),(V,F) in G.items():
 mesh=bpy.data.meshes.new(slot+'_'+mat);mesh.from_pydata([blender(Vector(v)+origin(slot)) for v in V],[],F);mesh.validate(verbose=False);mesh.update()
 ob=bpy.data.objects.new(mesh.name,mesh);bpy.context.collection.objects.link(ob);ob.data.materials.append(materials[mat])
 for p in mesh.polygons:p.use_smooth=True
 mesh.calc_loop_triangles()
 parts.append({'slot':slot,'mat':mat,'p':[round(c,5) for v in V for c in v],'i':[i for f in F for i in f]})
assert all(part['p'] and part['i'] for part in parts)
out=os.path.join(ROOT,'assets','lupo.mesh.json')
with open(out,'w') as f:json.dump({'pivots':PIVOTS,'parts':parts},f,separators=(',',':'))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/nekrovahl-lupo.blend')
print('LUPO',len(parts),'parts',sum(len(p['i'])//3 for p in parts),'triangles',os.path.getsize(out),'bytes')
# Local review render, not used as gameplay.
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False
scene.render.resolution_x=800;scene.render.resolution_y=480;scene.render.resolution_percentage=100
scene.world.color=(.12,.12,.12)
def aim(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(3.0,-4.2,2.4));cam=bpy.context.object;aim(cam,(0,-.13,.65));cam.data.type='ORTHO';cam.data.ortho_scale=3.6;scene.camera=cam
for loc,power,color,size in [((3,-3,4),570,(1,.82,.67),3),((-3,-2,2),310,(.53,.73,1),2.6),((0,3,3),680,(.74,.89,1),2.2)]:
 bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.data.energy=power;l.data.color=color;l.data.shape='DISK';l.data.size=size;aim(l,(0,0,.65))
scene.render.filepath='/tmp/nekrovahl-lupo.png';bpy.ops.render.render(write_still=True)
