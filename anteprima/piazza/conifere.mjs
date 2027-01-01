import * as T from './three.mjs'
// Original low-poly botanical meshes. Continuous tapered bark, irregular radial
// boughs and individual volumetric forked needle sprays, no cone crowns.
const palette=[0x302b25,0x26392c,0x344a35,0x43583e]
const variants=[]
function build(seed){
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const groups=palette.map(()=>[])
 const vec=(x,y,z)=>new T.Vector3(x,y,z)
 function tri(h,a,b,c){groups[h].push(...a.toArray(),...b.toArray(),...c.toArray())}
 function tube(points,radii,sides){
  let rings=[]
  for(let i=0;i<points.length;i++){
   const dir=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize()
   const side=vec(1,0,0).cross(dir).normalize();if(side.lengthSq()<.001)side.set(0,0,1)
   const up=dir.clone().cross(side)
   const ring=[]
   for(let j=0;j<sides;j++){
    const a=2*Math.PI*j/sides,r=radii[i]*(1+.16*Math.sin(j*3.1+i*.7))
    ring.push(points[i].clone().addScaledVector(side,Math.cos(a)*r).addScaledVector(up,Math.sin(a)*r))
   }
   rings.push(ring)
  }
  for(let i=1;i<rings.length;i++)for(let j=0;j<sides;j++){
   const k=(j+1)%sides,a=rings[i-1][j],b=rings[i-1][k],c=rings[i][k],d=rings[i][j]
   tri(0,a,b,c);tri(0,a,c,d)
  }
 }
 const lean=(random()-.5)*.045,twist=(random()-.5)*.025
 const spine=y=>vec(lean*y*y,y,twist*y*y)
 tube([0,.09,.24,.43,.65,.82,1].map(spine),[.034,.024,.021,.015,.010,.005,.0006],7)
 // Curved ridged leaf sprays, closed triangular surfaces so they remain
 // legible from overhead, side and below. Jagged side edges mimic pinnae.
 function spray(start,angle,length,width,rise,dye,segments=3){
  const axis=vec(Math.cos(angle),0,Math.sin(angle)),cross=vec(-Math.sin(angle),0,Math.cos(angle))
  const rings=[]
  for(let i=0;i<=segments;i++){
   const t=i/segments,w=width*(i===0?.12:i===segments?.01:Math.sin(Math.PI*t)*(.78+(i%2)*.26))
   const center=start.clone().addScaledVector(axis,length*t)
   center.y+=rise*t*t-.018*Math.sin(Math.PI*t)
   rings.push([center.clone().addScaledVector(cross,w),center.clone().add(vec(0,.035*Math.sin(Math.PI*t)+.002,0)),center.clone().addScaledVector(cross,-w),center.clone().add(vec(0,-.021*Math.sin(Math.PI*t)-.002,0))])
  }
  for(let i=1;i<rings.length;i++)for(let j=0;j<4;j++){
   const k=(j+1)%4,a=rings[i-1][j],b=rings[i-1][k],c=rings[i][k],d=rings[i][j]
   tri(dye,a,c,b);tri(dye,a,d,c)
  }
 }
 const turn=random()*Math.PI*2
 for(let i=0;i<19;i++){
  const t=.22+Math.floor(i/4)*.154+(i%4)*.013+random()*.012
  const a=turn+(i%4)*Math.PI/2+Math.floor(i/4)*.79+(random()-.5)*.34, len=(1-t)*(.38+random()*.09)
  const root=spine(t),axis=vec(Math.cos(a),0,Math.sin(a))
  const elbow=root.clone().addScaledVector(axis,.50*len);elbow.y-=.03
  const tip=root.clone().addScaledVector(axis,len);tip.y+=.018+random()*.027
  tube([root,tip],[.009*(1-t),.0007],3)
  spray(root.clone().addScaledVector(axis,len*.12),a,len*.98,len*.37,.044,1+i%3)
  for(const s of i<15?[i%2?1:-1]:[]){
   const fork=elbow.clone();fork.y+=.011
   spray(fork,a+s*(.54+random()*.13),len*.68,len*.29,.029,1+(i+1+(s===1?1:0))%3,2)
  }
 }
 for(let i=0;i<3;i++){let t=.94+i*.015;spray(spine(t),turn+i*2.4,.05*(1-i*.15),.012,.045,2,2)}
 const result=groups.map((p,i)=>{
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));geometry.computeVertexNormals();geometry.computeBoundingSphere()
  return {geometry,color:palette[i]}
 })
 return result
}
export function conifer(variant){variant=(variant%5+5)%5;return variants[variant]??=build(318+variant*97)}
