import * as T from './three.mjs'
import {conifer} from './conifere.mjs'
import {finishFor,colours,planarUV} from './finiture.mjs'
export const scene=new T.Scene(), walls=[],lights=[],spots=[],shades=[],houses=[]
let seed=754,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pi=Math.PI
const cube=new T.BoxGeometry(),stone=[0x49516b,0x535975,0x3e4961,0x586079],slate=0x184258,gold=0xd49d54,iron=0x192039,wood=0x452a35,cyan=0x65ffed,lit=0xffcf73
let root=scene
function put(g,x,y,z,c,rx=0,ry=0,rz=0){let m=new T.Mesh(g);m.position.set(x,y,z);m.rotation.set(rx,ry,rz,'YXZ');m.userData.c=c;root.add(m);return m}
function box(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){let m=put(cube,x,y,z,c,rx,ry,rz);m.scale.set(w,h,d);return m}
function cyl(x,y,z,a,b,h,c,n=8){return put(new T.CylinderGeometry(a,b,h,n),x,y,z,c)}
function gem(x,y,z,w,h,c){let m=put(new T.OctahedronGeometry(),x,y,z,c);m.scale.set(w,h,w);return m}
function shade(x,z,w,d,y=.05){shades.push([x,y,z,w,d])}
function wall(x,z,w,d){walls.push([x,z,w/2,d/2]);shade(x,z,w*1.7,d*1.75)}
function lamp(x,y,z,col=lit,r=2){lights.push([x,y,z,col,r])}
function rock(){return stone[Math.floor(rand()*4)]}
function arch(x,y,z,w,h,c){
 const outline=new T.Shape()
 outline.moveTo(-w/2,0);outline.lineTo(-w/2,h*.65)
 outline.quadraticCurveTo(-w/2,h*.86,0,h)
 outline.quadraticCurveTo(w/2,h*.86,w/2,h*.65)
 outline.lineTo(w/2,0);outline.closePath()
 return put(new T.ExtrudeGeometry(outline,{depth:.13,bevelEnabled:false,curveSegments:4}),x,y,z-.065,c)
}
function windowG(x,y,z,w,h){arch(x,y-.14,z,w+.28,h+.24,iron);arch(x,y,z+.09,w,h,lit);for(let t of [-1,0,1])box(x+t*w*.48,y+h*.41,z+.18,.055,h*.83,.09,wood);box(x,y+h*.6,z+.17,w,.06,.12,wood);box(x,y-.09,z+.12,w+.35,.15,.4,rock());lamp(x,y+.5,z+.36,lit,1.7)}
function spire(x,z,y,r,h){for(let i=0;i<5;i++){let a=1-i/5,b=a-.2;cyl(x,y+(i+.5)*h/5,z,r*b*.92,r*a,h/5, i%2?0x1d5265:slate,8);cyl(x,y+i*h/5,z,r*a,r*a+.04,.09,iron)}cyl(x,y+h,z,.015,.07,1.2,gold);gem(x,y+h+.32,z,.13,.21,gold)}
function tower(x,z,y,r,h){cyl(x,y+h/2,z,r,r*1.04,h,0x45495f);for(let q of [.1,.68,.94,1])cyl(x,y+q*h,z,r+.12,r+.17,.18,0x70728b);for(let i=0;i<8;i++){let a=i*pi/4;box(x+Math.sin(a)*r*.94,y+h*.81,z+Math.cos(a)*r*.94,.22,h*.19,.12,lit,0,a)}spire(x,z,y+h,r*1.32,r*3.4)}
function house(x,z,w,d,h,name,cat=false){
const trim=name==='Locanda'?0xa13640:name==='Forgia'?0x854431:cat?0x295a72:0x37534c
const front=z+d/2
for(const sign of [-1,1]){
 const bx=x+sign*w*.295
 // Projecting stone bays and pitched copper hoods
 if(!cat){
 box(bx,.48,front+.21,1.56,.86,.83,stone[1])
 box(bx,1.5,front+.29,1.25,1.38,.67,wood)
 windowG(bx,.96,front+.65,.7,.98)
 for(const side of [-1,1])box(bx+side*.4,2.38,front+.48,1,.13,1.12,trim,0,0,-side*.54)
 box(bx,.87,front+.49,1.61,.14,.95,gold)
 }
 const post=x+sign*1.03
 box(post,2.79,front+.72,.11,1.34,.12,iron)
 box(post,3.35,front+.48,.13,.14,1.5,gold)
 gem(post,3.58,front+.95,.11,.29,lit)
}
for(let j=0;j<6;j++)box(x+(j-2.5)*.39,3.49,front+.66,.4,.12,1.53,j%2?trim:iron,.32)
box(x,3.26,front+1.39,2.43,.12,.13,gold)
for(let j=-2;j<=2;j++)gem(x+j*.43,3.12,front+1.39,.12,.23,trim)
let face=z+d/2;wall(x,z,w+.3,d+.25);houses.push([x,z,w,d,h]);spots.push([x,face+.85,name])
box(x,h/2,z,w,h,d,cat?0x424761:name==='Locanda'?0x814749:0x594652)
for(let i=0;i<4;i++)box(x,[.21,.6,h-.18,h*.52][i],z,w+.32,.19,d+.36,i%2?iron:rock())
for(let sign of [-1,1]){
let edge=x+sign*(w/2-.16)
for(let i=0;i<h/.55;i++)box(edge,i*.55+.26,face,.5,.5,.53,rock())
for(let k=0;k<2;k++)windowG(x+sign*w*.295,.92+k*h*.47,face+.05,.74,h*.32)
for(let i=0;i<3;i++){let a=z+(i-1)*d*.31;box(edge+sign*.2,h*.67,a,.12,1.12,.56,lit);box(edge+sign*.29,h*.67,a,.06,1.15,.06,iron)}
if(cat)tower(edge,face-.7,0,1.04,h+1)
else box(x+sign*w*.195,h*.5,face+.1,.16,h,.22,wood)
}
let slope=name==="Forgia"?.63:name==="Locanda"?1.07:.93,run=w/2+.5
for(let sign of [-1,1])for(let i=0;i<8;i++){
let a=(i+.5)*run/8;box(x+sign*(run-a),h+a*slope,z,run*Math.hypot(slope,1)*.142,.2,d+.9,name==="Locanda"?(i%2?0x80213b:0xa03141):name==="Forgia"?(i%2?0x302438:0x493448):i%2?slate:0x205065,0,0,-sign*Math.atan(slope))}
for(let k=0;k<8;k++){let a=run*(1-k/8);box(x,h+(k+.5)*slope*run/8,z,a*2,slope*run/8,d,cat?0x444761:wood)}
box(x,h+run*slope,z,.22,.23,d+1,gold)
for(let sign of [-1,1])box(x+sign*run/2,h+run*slope/2,face+.5,run*Math.hypot(slope,1),.19,.24,iron,0,0,-sign*Math.atan(slope))
if(cat){tower(x,z-.6,h,1.65,4.7);for(let i=0;i<12;i++){let a=i*pi/6;box(x+Math.cos(a)*.75,h+.99+Math.sin(a)*.75,face+.15,.23,.5,.2,lit,0,0,a-pi/2)}gem(x,h+1,face+.2,.43,.55,cyan)}
else{windowG(x,h+.16,face,.68,1.25);box(x+w*.29,h+1,z-.5,.78,3.8,.82,rock());box(x+w*.29,h+2.92,z-.5,.99,.3,.99,iron)}
arch(x,.08,face+.1,2.1,3.28,iron);arch(x,.1,face+.23,1.64,2.97,wood)
for(let i=-3;i<=3;i++)box(x+i*.22,1.22,face+.31,.024,2.3,.04,iron)
for(let y of [.5,1.9])box(x,y,face+.35,1.58,.08,.08,gold)
gem(x,2.47,face+.42,.16,.28,lit)
for(let i=0;i<3;i++)box(x,.05+i*.065,face+.57-i*.2,2.8-i*.25,.13,1.3-i*.36,rock())
for(let a of [-1,1]){box(x+a*1.24,2.04,face+.35,.28,.52,.28,lit);lamp(x+a*1.24,2,face+.65,lit,3)}
}
function tree(x,z,h){
 wall(x,z,.85,.85);shade(x,z,3.8,3.8)
 // Keep the original four PRNG reads: every later prop, collision and map
 // coordinate remains identical to the existing Vespro world.
 const a=rand(),b=rand(),c=rand(),d=rand()
 const parts=conifer(Math.floor(a*5))
 for(const [i,{geometry,color}] of parts.entries()){
  const m=put(geometry,x,0,z,i===0?wood:color,0,b*Math.PI*2)
  m.scale.set(h*(.84+c*.16),h,h*(.84+d*.16))
 }
}
function pole(x,z){wall(x,z,.42,.42);cyl(x,1.18,z,.065,.12,2.36,iron);cyl(x,.25,z,.17,.31,.52,rock());cyl(x,2.39,z,.27,.2,.6,lit,6);cyl(x,2.79,z,.02,.4,.32,iron,6);for(let a of [-1,1])box(x+a*.17,2.4,z+.14,.04,.64,.04,iron);lamp(x,2.4,z,lit,4.4)}
box(0,-.23,0,136,.4,108,0x182737)
for(let i=-28;i<=28;i++)for(let k=-24;k<=24;k++){
let x=i*.99+(k%2)*.49,z=k*.71,r=Math.hypot(x,z)
let road=r<7.3||Math.abs(x)<2.5||Math.abs(z-2)<2.3
box(x,-.068+rand()*.025,z,.968,.16,.685,road?[0x45536a,0x526279,0x536076,0x47586d][Math.floor(rand()*4)]:[0x243d49,0x293f4c,0x354858][Math.floor(rand()*3)],0,rand()*.025)}
for(let r of [3.1,6.65])for(let i=0;i<64;i++){let a=i*pi/32;box(Math.sin(a)*r,.045,Math.cos(a)*r,r*.094,.045,.23,i%4?0x87919b:gold,0,a)}
house(0,-11,9,6,6,'Accademia',true);house(-11,1.25,6.2,5.4,4.5,'Forgia');house(11,-10.7,6.2,5.4,4.5,'Locanda')
for(let side of [-1,1]){
for(let z of [-17,-12,-8,-4,0,4,8,12,16])for(let i=0;i<3;i++)tree(side*(24+i*2+rand()),z+rand()*2+(z===0?5:0),4+rand()*6)
for(let i=0;i<16;i++)tree(side*(i*1.55+3),-15-rand()*3,6+rand()*6)
for(let z of [11,13,15])tree(side*(9+rand()*3),z,4+rand()*3)
for(let z of [-4,4])pole(5.2*side,z)
pole(side*2.7,9)
for(let z of [-3.6,6.4]){let x=side*6.05;wall(x,z,.5,.5);cyl(x,2,z,.06,.09,4,iron);gem(x,4,z,.15,.32,gold);box(x+side*.58,3.64,z,1.45,.07,.07,gold);box(x+side*.63,2.75,z,1,1.78,.07,0xa12743);gem(x+side*.63,2.78,z+.09,.29,.49,gold)}
for(let i=0;i<37;i++){let x=side*(7+rand()*6),z=-2+rand()*13;for(let k=0;k<4;k++)gem(x+rand()*.46,.16,z+rand()*.45,.09,rand()*.42,0x30716a)}
}
wall(0,0,3.6,3.6);spots.push([0,2.32,'Fonte degli Echi'])
for(let [y,a,b,h,c] of [[.14,2.06,2.12,.27,iron],[.33,1.8,1.98,.22,0x777e93],[.57,1.72,1.72,.38,0x364663],[.78,1.85,1.78,.15,gold],[.88,1.63,1.63,.08,0x13576f],[1.13,.45,.8,.58,slate],[1.48,.65,.41,.19,gold]])cyl(0,y,0,a,b,h,c,12)
for(let i=0;i<8;i++){let a=i*pi/4;gem(Math.cos(a)*1.76,.91,Math.sin(a)*1.76,.13,.27,cyan)}
lamp(0,2,0,cyan,5)
for(let side of [-1,1]){for(let i=0;i<6;i++)tree(side*(4+i*2),14+rand()*2,5+rand()*3)}
const ico=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1)
function oval(x,y,z,w,h,d,c,low=false){let m=put(low?ico:round,x,y,z,c);m.scale.set(w,h,d);return m}
function beam(x,y,z,X,Y,Z,r,c){
 let d=new T.Vector3(X-x,Y-y,Z-z),a=cyl((x+X)/2,(y+Y)/2,(z+Z)/2,r,r,d.length(),c,5)
 a.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
}
const ring=(x,y,z,r,thick,c,angle=0)=>put(new T.TorusGeometry(r,thick,5,32),x,y,z,c,angle)
const burg=0x93213c,sand=0xcfb181,plum=0x442445
// Glowing seal within a carved basin
for(let i=0;i<16;i++){
 let a=i*pi/8,s=Math.sin(a),c=Math.cos(a)
 box(1.88*s,.57,c*1.88,.686,.35,.285,i%2?0x33405b:0x43506a,0,a)
 box(1.88*s,.795,c*1.88,.707,.116,.34,0x928689,0,a)
 gem(2*s,.55,c*2,.087,.134,i%2?gold:cyan)
 if(i%2===0){cyl(s*1.79,1.04,c*1.79,.084,.19,.43,gold,6);gem(s*1.79,1.3,c*1.79,.09,.19,cyan)}
 for(let j of [-1,1]){box(s*3.48,.061,c*3.48,.056,.018,.49,gold,0,a+j*.52);box(s*6.28,.062,c*6.28,.08,.02,.45,0x9b907b,0,a+j*.62)}
}
ring(0,.944,0,1.44,.021,cyan,pi/2);ring(0,.945,0,1.23,.019,0x95dfdd,pi/2)
ring(0,2.49,-.13,1.15,.048,gold);ring(0,2.49,-.14,1.035,.019,sand)
for(let i=0;i<12;i++){let a=i*pi/6;gem(Math.cos(a)*1.15,2.49+Math.sin(a)*1.15,-.13,.089,i%3?.13:.245,i%3?gold:cyan)}
// Stone courses and vaulted entrances
for(let [x,z,w,d,h] of houses){
 let f=z+d/2,inn=x>0,cat=x===0
 for(let s of [-1,1]){
  for(let i=0;i<5;i++)box(x+s*.99,.28+i*.464,f+.34,.204,.433,.28,rock())
  for(let i=0;i<5;i++)box(x+s*(.94-i*.203),2.425+i*.229,f+.34,.25,.276,.29,i===4?gold:rock(),0,0,s*.734)
  for(let y of [.23,2.245])box(x+s*.99,y,f+.36,.34,.144,.39,sand)
  for(let i=0;i<3;i++)box(x+.57*s,.55+i*.63,f+.39,.43,.075,.055,iron)
  ring(x+.172*s,1.41,f+.382,.087,.024,gold)
  for(let y of [1.71,3.8])for(let j of [-1,1])box(x+s*w*.295+j*.14,y,f+.197,.028,.534,.039,wood,0,0,.55*j)
  if(cat){
   for(let y of [.48,1.03,3.54,4.23,5.8])cyl(x+s*(w/2-.16),y,f-.7,1.115,1.164,.147,rock())
   let a=x+s*3.99
   box(a,3.34,f+.557,1.12,3,.08,0x263e9c)
   for(let j of [-1,1])box(a+j*.514,3.34,f+.61,.047,3,.044,gold)
   box(a,4.91,f+.563,1.52,.092,.139,gold);ring(a,3.6,f+.629,.331,.029,sand)
   gem(a,3.39,f+.638,.159,.64,gold)
  }else{
   for(let i=0;i<4;i++){let a=x+s*(1.46+i*.39);box(a,4.42,f+.24,.151,.55,.31,wood)}
   box(x+s*2.15,2.51,f+.31,1.58,.12,.29,wood)
   for(let j of [-1,1])box(x+s*2.12+j*.49,2.26,f+.26,.12,.78,.17,wood,0,0,j*.9)
  }
 }
 if(cat){for(let j=0;j<3;j++)ring(x,4.685,f+.27,1.02-j*.13,.069,j===1?gold:iron)
 for(let j=0;j<8;j++){let a=j*pi/4;box(x+.46*Math.sin(a),4.685+.46*Math.cos(a),f+.29,.199,.7,.13,cyan,0,0,-a)}
 gem(x,4.685,f+.38,.19,.29,gold)}
 else{
  // Striped tavern awning and blacksmith's hammer sign
  let a=x+(inn?-1.98:1.98)
  box(a,3.58,f+.79,.089,.119,1.67,iron);box(a,3.159,f+1.49,.06,.78,.06,gold)
  cyl(a,2.689,f+1.49,.602,.602,.13,wood,12).rotation.x=pi/2
  ring(a,2.69,f+1.58,.557,.038,gold)
  if(inn){box(a,2.66,f+1.59,.396,.47,.048,gold);ring(a+.21,2.694,f+1.61,.14,.041,gold);box(a,2.92,f+1.62,.45,.126,.05,0xffefcf)}
  else{box(a,2.68,f+1.59,.098,.69,.07,gold,0,0,-.6);box(a+.128,2.86,f+1.6,.59,.229,.071,sand,0,0,-.6)}
  for(let i=-4;i<=4;i++){let a=x+i*.37,c=inn?(i%2?0xc68a62:burg):slate;box(a,3.3,f+.8,.37,.101,1.61,c,.3);box(a,2.977,f+1.555,.37,.223,.095,c);box(a,2.86,f+1.58,.369,.052,.084,gold)}
 }
}
function maple(x,z,h){wall(x,z,.61,.61);
 beam(x,0,z,x+.2,h*.75,z,.255,wood)
 for(let i=0;i<8;i++){
 let a=i*pi/4,u=x+Math.sin(a)*1.32,v=z+Math.cos(a)*1.18,y=h*(.68+rand()*.16)
 beam(x,h*.38,z,u,y,v,.11,wood)
 for(let k=0;k<4;k++)oval(u+rand()*.94-.46,y+k*.21,v+rand()*.94-.46,1.08-k*.085,.81,.99,[0x421f49,0x802459,0xb32c69,0xe75586][k],true).rotation.y=a
 }
 oval(x,h+.1,z,1.46,1.17,1.49,0xa52b49,true)
 for(let j=0;j<90;j++){let a=rand()*6.28,r=rand()*3.2;box(x+Math.cos(a)*r,.062,z+Math.sin(a)*r,.1,.015,.19,j%2?burg:0xe6783b,0,a)}
}
for(let s of [-1,1]){
 maple(s*15.3,-1.62,5.23);maple(s*10.55,12.85,4.23);maple(s*6.28,-10.32,6.6)
 for(let i=0;i<90;i++){let x=s*(7.6+rand()*5.28),z=rand()*7.8-2.67
 for(let k=0;k<3;k++)gem(x+k*.08,.14,z,.09,.18+rand()*.19,k%2?0x2d6762:0x184b4e).rotation.z=k*.68
 if(i%3===0)gem(x,.385,z,.094,.12,i%2?0xc880ac:0xf9aa5d)}
 for(let j=0;j<4;j++){let x=s*(7.95+j*.62),z=s<0?4.35:-7.68
 cyl(x,.39,z,.334,.298,.72,wood);for(let y of [.15,.61])cyl(x,y,z,.341,.341,.072,iron)
 for(let k=0;k<9;k++)oval(x+rand()*.43-.22,.765+rand()*.17,z+rand()*.34-.17,.13,.115,.129,s===1?(k%2?0xbf2843:0xf49031):0x738299,true)}
 for(let z of [4,-4,9]){let x=s*(z===9?2.7:5.2)
 for(let y of [.54,1.76,2.088,2.656])cyl(x,y,z,.171,.194,.079,gold)
 gem(x,3.043,z,.078,.199,gold)}
}
for(let i=0;i<440;i++){let x=rand()*22-11,z=rand()*15-5;if(Math.abs(Math.hypot(x,z)-6.65)<1.02||Math.abs(x)>8)box(x,.066,z,.053+rand()*.082,.011,.16,i%3?0xb04533:gold,0,rand()*pi)}

export function merge(group,bake=true){
 const total=group.children.reduce((sum,o)=>sum+(o.geometry.index?.count??o.geometry.attributes.position.count),0)
 const finish=new Uint8Array(total),pos=new Float32Array(total*3),colors=new Float32Array(total*3),albedo=new Float32Array(total*3),normals=new Float32Array(total*3),uv=new Float32Array(total*2)
 let at=0,p=new T.Vector3(),n=new T.Vector3(),col=new T.Color(),base=new T.Color(),tint=new T.Color(),normalMatrix=new T.Matrix3(),coord=[0,0]

 const sun=new T.Vector3(-.6,.8,.36).normalize()
 for(let obj of group.children){
  obj.updateMatrix();normalMatrix.getNormalMatrix(obj.matrix)
  if(obj.matrix.elements.some(x=>!Number.isFinite(x)))throw Error('Invalid scenery transform')
  let g=obj.geometry,idx=g.index,attrs=g.attributes,c=obj.userData.c
  let near=bake?lights.filter(([x,y,z,_,r])=>Math.hypot(x-obj.position.x,z-obj.position.z)<r+6):[]
  let material=6
  for(let j=0;j<(idx?idx.count:attrs.position.count);j++){
   let i=idx?idx.array[j]:j
   p.fromBufferAttribute(attrs.position,i).applyMatrix4(obj.matrix)
   n.fromBufferAttribute(attrs.normal,i).applyNormalMatrix(normalMatrix)
   if(!Number.isFinite(p.z))throw Error('Invalid scenery vertex')
   if(j%3===0){material=finishFor(c,obj,p.x,p.y,p.z,n);colours(c,material,base,tint)}
   let q=at*3;pos[q]=p.x;pos[q+1]=p.y;pos[q+2]=p.z;normals[q]=n.x;normals[q+1]=n.y;normals[q+2]=n.z;finish[at]=material
   planarUV(material,p,n,coord);uv[at*2]=coord[0];uv[at*2+1]=coord[1];albedo[q]=tint.r;albedo[q+1]=tint.g;albedo[q+2]=tint.b
   col.copy(base)
   if(material!==5&&bake){
    let d=.55+Math.max(0,n.dot(sun))*.52+Math.max(0,-n.z)*.07
    col.r*=d*.94;col.g*=d*.97;col.b*=d*1.03
    for(let [x,y,z,c,r] of near){
     let dx=x-p.x,dy=y-p.y,dz=z-p.z,dist=Math.hypot(dx,dy,dz)
     if(dist<r){let f=(1-dist/r)**2*(.22+.78*Math.max(0,(n.x*dx+n.y*dy+n.z*dz)/(dist+.001)))
      col.r+=f*(c===cyan?.015:.38);col.g+=f*(c===cyan?.26:.18);col.b+=f*(c===cyan?.31:.045)}
    }
   }
   colors[q]=col.r;colors[q+1]=col.g;colors[q+2]=col.b;at++
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.BufferAttribute(normals,3))
 geo.setAttribute('color',new T.BufferAttribute(colors,3))
 geo.setAttribute('albedo',new T.BufferAttribute(albedo,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setAttribute('finish',new T.BufferAttribute(finish,1))
 geo.computeBoundingSphere()
 return new T.Mesh(geo,bake?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}))
}

function section(){
 const a=scene.children.length,b=walls.length,c=lights.length,d=shades.length
 return (dx,dz)=>{
  for(const item of scene.children.slice(a)){item.position.x+=dx;item.position.z+=dz}
  for(const [list,i,j] of [[walls,b,1],[lights,c,2],[shades,d,2]])for(const item of list.slice(i)){item[0]+=dx;item[j]+=dz}
 }
}
let relocate=section()
// Forge kiln, iron braces and an open hearth.
for(let j=0;j<13;j++){
 let y=.33+j*.5
 box(-12.1,y,-3.38,1.48-j*.041,.51,1.38,j%2?0x584145:0x674f56)
 if(j%3===0)box(-12.1,y,-3.38,1.67-j*.041,.15,1.54,iron)
}
box(-12.1,6.83,-3.38,1.32,.37,1.73,iron)
arch(-12.1,.19,-2.62,1.36,1.59,iron);arch(-12.1,.25,-2.49,.97,1.25,0xff4816)
for(let j=-2;j<=2;j++)gem(-12.1+j*.16,.61,-2.39,.118,.63-Math.abs(j)*.11,lit)
lamp(-12.1,1,-2.1,lit,3.8)
relocate(-1.35,7.25);relocate=section()
// Inn balcony with timber trusses, rails and flower boxes.
box(9.65,4.31,-2.78,5.31,.24,1.51,wood)
for(let j=-8;j<=8;j++)box(9.65+j*.31,4.78,-2.09,.076,.88,.084,j%4?wood:gold)
box(9.65,5.24,-2.09,5.27,.125,.133,wood)
for(let side of [-1,1]){
 let x=9.65+side*1.88
 beam(x,3.38,-3.18,x,4.31,-2.21,.117,wood)
 box(x,4.53,-1.92,1.17,.23,.34,0x714338)
 for(let j=0;j<15;j++)oval(x+rand()-.5,4.71+rand()*.16,-1.91,.132,.148,.154,j%2?0xa73155:0x356454,true)
}
relocate(1.35,-4.7)
for(let s of [-1,1])for(let i=0;i<5;i++){
 let x=2.3+s*.11
 box(s*(x+i*.43),.91,-7.5,.18,1.81,.25,0x727893)
}
relocate=section()
// Sanctuary west of the forge
house(-18,-6,7,6,5.5,"Santuario",true)
for(let s of [-1,1]){
 const x=-18+s*2.15
 arch(x,1,-2.62,1.1,3.8,iron);arch(x,1.2,-2.53,.81,3.34,0xb8427b)
 for(let j of [-1,0,1])box(x+j*.24,2.77,-2.42,.051,2.91,.083,gold)
 tower(-18+s*1.53,-6.8,4.7,.67,5.11)

}
for(let i=0;i<12;i++){
 let a=i*pi/6
 gem(-18+.66*Math.cos(a),4.97+.66*Math.sin(a),-2.52,.23,.47,i%2?0x9a60fd:0xfe69ad).rotation.z=a-pi/2
}
ring(-18,4.97,-2.45,1.13,.09,gold);lamp(-18,4.97,-2.1,0xe563bb,4)
relocate(7,-5)
for(let sign of [-1,1]){
 tower(sign*2.62,-11.65,5.36,.91,4.7)
 for(let j=0;j<4;j++)windowG(sign*(.65+j*.65),7.2-j*.63,-7.9,.36,.83)
}
ring(0,10.05,-7.7,1.08,.063,gold)
gem(0,10.05,-7.7,.45,1.05,cyan)
relocate=section()
house(18,-6,6.6,6,4.6,"Archivio")
for(let k=-2;k<=2;k++)windowG(18+k*.92,3.48,-2.56,.52,1.67)
for(let x of [15.15,20.85])tower(x,-3.3,0,.59,5.48)
for(let sign of [-1,1]){spire(18+sign*2.7,-5,4.8,.84,3.8)}
relocate(-7,7)
for(let s of [-1,1]){
 maple(s*21.84,-2.85,5.7);maple(s*13.39,10.48,4.3)
 for(let z of [9])pole(16*s,z)
 for(let i=0;i<5;i++)tree(s*(15+i*1.85),13.3+rand(),5+rand()*2)
}
relocate=section()
// Copper ribs over faceted green glass
wall(19,5,6,5.95)
cyl(19,1.48,5,2.95,3.12,3,0x17444d,16)
for(let k=0;k<6;k++){
 let a=k*pi/12,b=a+pi/12
 cyl(19,3+1.6*(Math.sin(a)+Math.sin(b)),5,3*Math.cos(b),3*Math.cos(a),3.2*(Math.sin(b)-Math.sin(a)),k%2?0x227e73:0x409588,16)
 ring(19,3+3.2*Math.sin(a),5,3*Math.cos(a),.058,gold,pi/2)
}
for(let j=0;j<16;j++){
 let a=j*pi/8,dx=Math.sin(a),dz=Math.cos(a)
 box(19+dx*3.06,1.54,5+dz*3.06,.12,3.05,.12,gold)
 for(let k=0;k<6;k++){
  let b=k*pi/12,c=b+pi/12
  beam(19+dx*3*Math.cos(b),3+3.2*Math.sin(b),5+dz*3*Math.cos(b),19+dx*3*Math.cos(c),3+3.2*Math.sin(c),5+dz*3*Math.cos(c),.05,gold)
 }
}
arch(19,.03,8.1,1.93,2.96,wood);gem(19,2.33,8.24,.23,.39,cyan);lamp(19,2.33,8.47,cyan,4)
spire(19,5,6.11,.42,1.28)
relocate(0,-2.7)
for(let z of [-5.65,-1.95])tower(22.7,z,0,.57,3.7)
beam(22.7,3.5,-5.65,22.7,3.5,-1.95,.16,gold)
for(let x of [-21,-18,-15])for(let z of [3,6]){
 box(x,.62,z,.81,1.24,.4,rock());box(x,1.01,z+.21,.58,.12,.08,sand)
 box(x,.88,z+.21,.12,.73,.08,sand);wall(x,z,.81,.4)
}
box(-6,-.005,13,9,.14,6,0x175372)
for(let i=0;i<11;i++)box(-6,.11,9+i*.42,2.54,.15,.4,wood)
for(let x of [-7.3,-4.7])for(let z of [9,12.6])cyl(x,.47,z,.11,.14,1.12,wood)
for(const [x,z] of [[-11,-8],[0,-8],[11,-8],[-11,4],[11,4],[19,5.3]]){
 for(let side of [-1,1])for(let j=0;j<13;j++){
  const u=x+side*(1.55+j*.118)
  oval(u,.19,z+.69,.21,.23,.21,0x205d45,true)
  gem(u,.37+rand()*.16,z+.69,.09,.13,[0xda488a,0xe89cf0,0x9367ce][j%3])
 }
}
for(let j=0;j<22;j++){
 let a=.42*pi+j*.067*pi
 gem(1.09*Math.cos(a),2.75+1.09*Math.sin(a),.21,.09+.13*Math.sin(j*pi/21),.22,gold).rotation.z=a
}
for(let side of [-1,1]){
 for(let j=0;j<21;j++)tree(side*(j*1.29+3),17.8+rand()*2.2,5+rand()*5)
 for(let j=0;j<15;j++)tree(side*(j*1.76+3),22+rand()*2.6,6+rand()*5)
}
for(let j=0;j<12;j++){
 const a=j*pi/6
 cyl(1.39*Math.cos(a),.99,1.39*Math.sin(a),.04,.11,.24,cyan)
}
for(let j=0;j<4;j++){
 box(-16.5,.22+j*.38,4.4,1.09-j*.1,.38,.42,rock())
}
gem(-16.5,1.77,4.4,.29,.45,0xa37bff);lamp(-16.5,1.77,4.4,0xa37bff,2.4)
// Outer ring, with walkable lanes to the four courts.
for(let side of [-1,1]){
 for(let j=-13;j<=13;j++){
  const z=j*2
  box(side*35,.012,z,5,.075,1.96,j%2?0x374458:0x414f65)
  if(j%3===0){tree(side*40,z,4+rand()*3);tree(side*43,z+1,5+rand()*4)}
 }
 for(let j=-20;j<=20;j++){
  box(j*2,.013,side*24,1.95,.08,4,j%2?0x384759:0x465266)
  tree(j*2,side*(28+rand()),3+rand()*4)
 }
 for(let j=0;j<20;j++){
  box(side*(23+j*.92),.04,2,.9,.09,3.8,0x535f77)
  box(0,.04,side*(8+j*.9),3.7,.09,.88,0x4d5a70)
 }
 for(let z of [-20,-11,9,19]){pole(side*32,z);pole(side*38,z)}
 for(let x of [-29,-18,-9,9,18,29])pole(x,side*21.6)
 for(let z of [-11,12])for(let x of [30,39])tree(side*x,z,4+rand()*2)
}
for(const [x,z,c] of [[-35,1,0xba98ff],[35,1,cyan],[0,-24,lit],[0,26,0xcd84fa]]){
 for(let i=0;i<3;i++)cyl(x,.13+i*.23,z,1.45-i*.29,1.5-i*.29,.25,stone[i],10)
 wall(x,z,2.4,2.4);gem(x,1.66,z,.56,1,c);lamp(x,1.8,z,c,4)
 for(let s of [-1,1]){
  const h=x<0?4.7:3
  tower(x+s*3,z,0,.62,h);wall(x+s*3,z,1.35,1.35)
  gem(x+s*3,h+.25,z,.17,.45,c)
 }
}
for(const x of [-35,35])for(let z of [-17,16]){
 for(let j=-1;j<=1;j++)box(x+j*1.15,.16,z,1.08,.32,2.7,stone[1])
 for(let s of [-1,1]){cyl(x+s*1.43,1.82,z,.22,.31,3.12,stone[2]);wall(x+s*1.43,z,.6,.6)}
 box(x,3.45,z,3.77,.4,.7,stone[1]);gem(x,3.91,z,.23,.55,gold)
}
export const town=merge(scene);scene.clear();scene.add(town)
export const crystal=gem(0,2.52,0,.51,.88,cyan);crystal.material=new T.MeshStandardMaterial({color:0x548d89,flatShading:true,emissive:0x25645b,roughness:.27})

// Interior construction shares the same world units as interactions.
export function chamber(room,opened){
 const previous=root,group=new T.Group(),outside=lights.splice(0)
 root=group
 const X=x=>(x-800)/32,Z=y=>(y-352)/32
 const kind=room.tipo,tavern=kind==='locanda',forge=kind==='forgia',garden=kind==='serra',chapel=kind==='santuario',lib=kind==='archivio',school=kind==='accademia'
 const tone=({serra:0x50f1bd,santuario:0xfa62b4,locanda:0xff9d43,forgia:0xff5322,accademia:0x57bdfa,archivio:0xb798ff})[kind]
 const rug=({serra:0x185745,santuario:0x752544,locanda:0x8c3629,forgia:0x582e36,accademia:0x183e7a,archivio:0x443570})[kind]
 const left=X(room.solid[1][2]),right=X(room.solid[2][0]),back=Z(room.solid[0][3]),mid=X(640)
 const timber=lib||tavern
 box(mid,-.4,2,70,.46,60,0x0c1020)
 box(mid,-.15,back+8,right-left,.24,16,iron)
 for(let row=0;row<20;row++)for(let j=0;j<20;j++){
  const w=(right-left)/20
  box(left+(j+.5)*w,-.046,back+.4+row*.8,w-.018,.1,.78,timber?[0x965437,0x874732,0x784736][(j+row*7)%3]:garden?0x395861:rock())
 }
 for(let side of [-1,1]){
  const edge=side<0?left:right
  box(edge,1.1,back+8,.38,2.2,16,0x393246)
  for(let i=0;i<5;i++){
   let z=back+.28+i*3.8
   cyl(edge,1.47,z,.3,.43,2.94,rock())
   for(let h of [.3,2.68,2.92])cyl(edge,h,z,.48,.48,.1,gold)
   gem(edge,3.3,z,.21,.39,tone)
  }
  box(mid+side*2.15,.048,back+9,.062,.025,13,gold)
 }
 box(mid,.021,back+9,4.24,.036,13,rug)
 for(let j=0;j<9;j++)for(let side of [-1,1])box(mid+side*1.88,.059,back+3.3+j*1.45,.23,.022,.23,gold,0,pi/4)
 box(mid,2.9,back-.32,right-left,6,.45,0x252137)
 function shelf(x,z,w){
  box(x,2.35,z,w,4.7,.58,wood)
  for(let j=0;j<5;j++){
   let u=x-w/2+.1,h=.24+.87*j
   box(x,h,z+.39,w,.11,.44,0x935634)
   while(u<x+w/2-.2){
    let t=.13+rand()*.16,b=.4+.34*rand()
    box(u,h+.06+b/2,z+.385,t,b,.25,[0x872d49,0x406281,0x296961,0x99492d][Math.floor(rand()*4)])
    box(u,h+.2,z+.52,t,.032,.018,gold);u+=t+.033
   }
  }
 }
 function flora(x,z,h,base=0){
  const start=root.children.length
  cyl(x,.3,z,.36,.25,.6,0xa95736)
  cyl(x,.6,z,.41,.42,.09,gold)
  for(let i=0;i<9;i++){
   let a=i*2.4,f=h*(.55+rand()*.46)
   let o=oval(x+.28*Math.sin(a),.54+f/2,z+.26*Math.cos(a),.13,f*.54,.2,[0x257764,0x56b471,0x3f9154][i%3],true)
   o.rotation.z=.51*Math.sin(a);o.rotation.x=.44*Math.cos(a)
  }
  gem(x,h+.56,z,.14,.29,cyan);for(const mesh of root.children.slice(start))mesh.position.y+=base
 }
 for(let j=-3;j<=3;j++){
  const w=(right-left)/7,x=mid+j*w
  if(j&&(lib||school&&Math.abs(j)>1))shelf(x,back,w-.35)
  else{
   arch(x,.36,back,w-.37,5.25,iron);arch(x,.5,back+.12,w-.79,4.8,tone)
   for(let k=-1;k<=1;k++)box(x+k*.68,2.56,back+.25,.075,4.19,.1,iron)
   for(let k=1;k<=4;k++)box(x,k,back+.26,w-.64,.06,.12,iron)
   for(let side of [-1,1])for(let k=0;k<4;k++)box(x+side*.54,1.25+k*.84,back+.31,.058,1.42,.09,gold,0,0,side*(k%2?1:-1)*.88)
   ring(x,4.44,back+.34,.55,.073,gold);gem(x,4.44,back+.4,.19,.4,lit)
  }
  if(j!==3){
   cyl(x+w/2,2.72,back+.14,.22,.33,5.44,rock())
   for(let y of [.29,4.73,5.46])cyl(x+w/2,y,back+.14,.38,.38,.19,gold)
  }
  if(garden&&Math.abs(j)>1)flora(x,back+.79,1.4+rand())
 }
 if(tavern||forge){
  const x=forge?X(347):mid
  box(x,2.42,back+.23,4,4.84,1.17,rock())
  arch(x,0,back+.88,3.3,3.3,iron);arch(x,.1,back+.96,2.72,2.74,0xa1321d)
  for(let i=-5;i<=5;i++)gem(x+i*.21,.64,back+1.12,.21,.55+rand()*.86,i%2?lit:0xff5d19)
  for(let i=0;i<5;i++)box(x,3.3+i*.4,back+.41,4.5-i*.45,.45,1.36,rock())
  lamp(x,1,back+1.6,lit,6)
 }
 for(const [x0,y0,x1,y1] of room.solid.slice(lib||garden?3:5)){
  const x=X((x0+x1)/2),z=Z((y0+y1)/2),w=(x1-x0)/32,d=(y1-y0)/32
  for(let a of [-1,1])for(let b of [-1,1])box(x+a*w*.4,.47,z+b*d*.36,.18,.94,.18,wood)
  box(x,1,z,w,.23,d,forge||chapel?rock():wood)
  box(x,1,z+d/2,w,.075,.05,gold)
  if(garden){for(let i=-1;i<=1;i++)flora(x+i*w*.33,z,.57+rand(),1.12);continue}
  if(lib||school){
   for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)box(x+i*w*.3,1.18+j*.13,z,.92,.123,.68,[burg,slate,gold][j],0,.25*i+.1*j)
  }else if(forge){
   box(x,1.46,z,1.5,.7,.76,iron);box(x,1.89,z,2.4,.28,.96,0x647189)
   for(let j=-2;j<=2;j++)box(x+j*.36,2.11,z,.24,.14,.61,0xaf6954)
  }else for(let i=-2;i<=2;i++){
   cyl(x+i*w*.17,1.31,z,.14,.15,.4,chapel?0xf9dfaa:0x8b5137)
   if(chapel)gem(x+i*w*.17,1.66,z,.073,.18,lit)
  }
 }
 // Furnish the alcoves outside the walking corridor.
 for(let side of [-1,1]){
  const edge=side<0?left:right
  for(let i=0;i<4;i++){
   const z=back+2.1+i*3.8
   if(garden){flora(edge,z,1.55+rand());continue}
   box(edge,1.24,z,.34,2.4,2.97,timber?wood:0x3f435e)
   box(edge,2.51,z,.49,.21,3.04,gold)
   for(let j=0;j<4;j++){
    const u=z-1.11+j*.75
    if(tavern||lib){
     cyl(edge,2.88,u,.12,.19,.56,j%2?0x397863:burg)
     cyl(edge,3.21,u,.071,.071,.16,gold)
    }else{
     cyl(edge,2.84,u,.087,.094,.51,0xf5c583)
     gem(edge,3.23,u,.075,.19,lit)
    }
   }
  }
 }
 if(chapel||school){
  for(let side of [-1,1]){
   const x=mid+side*3.62
   box(x,3.55,back+.66,1.48,3.29,.084,rug)
   for(let j of [-1,1])box(x+j*.69,3.55,back+.72,.05,3.28,.07,gold)
   ring(x,3.95,back+.76,.48,.052,gold)
   gem(x,3.48,back+.79,.22,.71,lit)
   box(x,5.21,back+.66,1.82,.092,.17,gold)
  }
 }
 for(let side of [-1,1])for(let i=0;i<4;i++){
  const x=mid+side*8.46,z=back+4.1+i*2.85
  box(x,.036,z,1.45,.026,1.45,gold,0,pi/4);box(x,.051,z,1.35,.016,1.35,rug,0,pi/4)
  box(x,.063,z,.99,.022,.99,iron,0,pi/4)
  gem(x,.077,z,.39,.015,tone)
 }
 const item=room.loreProps[0],x=X(item.x),z=Z(item.y)
 cyl(x,.48,z,.43,.58,.96,rock());cyl(x,1,z,.65,.65,.12,gold)
 if(lib||school){for(let side of [-1,1])box(x+side*.28,1.18,z,.6,.11,.84,0xffd692,.2,0,side*.22)}
 else if(garden)flora(x,z,.85,1.08)
 else if(forge){box(x,1.29,z,.77,.41,.57,iron);box(x,1.55,z,1.33,.18,.64,0xa1adbe)}
 else gem(x,1.68,z,.32,.6,tone)
 lamp(x,1.9,z,tone,3.4)
 for(let radius of [1.01,1.17])ring(x,.082,z,radius,.038,gold,pi/2)
 if(!opened){
  let x=X(room.chest.x),z=Z(room.chest.y)
  box(x,.49,z,1.49,.97,1.06,0x6a2c25)
  for(let j of [-.56,.56])box(x+j,.49,z,.13,1.04,1.11,gold)
  box(x,.63,z,1.55,.096,1.13,gold);gem(x,.64,z+.6,.14,.22,lit)
  lamp(x,1.16,z,lit,2.8)
 }
 for(const [a,b] of room.lamps)lamp(X(a),2.34,Z(b),lit,4.1)
 for(let side of [-1,1]){box(mid+side*1.83,.28,Z(655),.37,.56,.47,gold);gem(mid+side*1.83,.93,Z(655),.16,.41,lit)}
 for(let i=0;i<3;i++)box(mid,.06,Z(647+i*11),3.12,.1,.23,rock())
 const mesh=merge(group),spots=lights.splice(0)
 lights.push(...outside);root=previous
 for(const o of group.children){if(o.geometry!==cube&&o.geometry!==round&&o.geometry!==ico)o.geometry.dispose();o.material.dispose()}
 return {mesh,spots}
}
