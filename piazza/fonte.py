import bpy,math,json,os
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
v=[];faces=[]
for j in range(33):
 t=j/32
 for i in range(16):
  a=i*pi/8
  w=.012+.255*sin(pi*t)**.73
  x=w*cos(a);y=.49+.46*sin(t*3.7)+w*.32*sin(a)+.045*cos(3*a)*sin(pi*t)
  b=.71*t
  v.append((x*cos(b)-y*sin(b),x*sin(b)+y*cos(b),1.04+1.23*t))
  if j:
   k=j*16+i;l=j*16+(i+1)%16;faces.append((k-16,l-16,l,k))
faces.extend([tuple(reversed(range(16))),tuple(range(512,528))])
g=bpy.data.meshes.new('Petalo della memoria');g.from_pydata(v,[],faces);g.validate();g.update();g.calc_loop_triangles()
d={'v':[round(q,5) for p in g.vertices for q in (p.co.x,p.co.z,-p.co.y)],'i':[i for f in g.loop_triangles for i in reversed(f.vertices)]}
json.dump(d,open(os.path.join(os.path.dirname(__file__),'fonte.json'),'w'))
print(len(g.vertices),len(g.loop_triangles))
