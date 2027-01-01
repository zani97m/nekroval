import * as T from './three.mjs'
let data=null,image=null
try{const r=await fetch(new URL('./assets/lupo.mesh.json',import.meta.url));if(r.ok)data=await r.json()}catch(e){console.warn('Lupo: caricamento mesh',e)}
try{image=new Image();image.src=new URL('./assets/lupo-pelo.webp',import.meta.url).href;await image.decode()}catch{image=null}
const palette={fur:[.030,.034,.035],ruff:[.020,.023,.024],guard:[.052,.057,.055],muzzle:[.031,.035,.036],nose:[.012,.012,.013],inner:[.077,.058,.053],eye:[.25,.55,.49],pupil:[.008,.015,.013],claw:[.055,.058,.056]}
const art=['fur','ruff','guard','muzzle']
let texture=null
if(image){
 texture=new T.Texture(image);texture.colorSpace=T.SRGBColorSpace;texture.wrapS=texture.wrapT=T.MirroredRepeatWrapping;texture.anisotropy=4;texture.needsUpdate=true
}
const cache=new Map()
function geometry(part){
 if(cache.has(part))return cache.get(part)
 const g=new T.BufferGeometry(),p=new T.Float32BufferAttribute(part.p,3),uv=new Float32Array(p.count*2)
 for(let i=0;i<p.count;i++){
  // Longitudinal hair direction changes on legs, tail and the torso.
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),leg=/^[LR][FH]/.test(part.slot)
  uv[i*2]=(leg?Math.atan2(x,z):Math.atan2(x,y-(part.slot==='body'?.8:.1)))/Math.PI*1.6
  uv[i*2+1]=(leg?y:z)*2.8
 }
 g.setAttribute('position',p);g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(part.i);g.computeVertexNormals();g.computeBoundingSphere();cache.set(part,g);return g
}
export function makeWolf(parent,variant='ombra'){
 if(!data)return null
 const root=new T.Group(),body=new T.Group(),slots={body},mats={},legs=[]
 root.add(body);parent.add(root);root.name=variant==='brina'?'Brinalupo':'Lupo d’Ombra'
 root.userData.contactShadow=.68
 for(const [slot,p] of Object.entries(data.pivots)){
  if(slot==='body')continue
  const g=new T.Group();g.position.set(...p);slots[slot]=g
  if(slot.endsWith('lower')){slots[slot.slice(0,-5)].add(g);legs.push([slots[slot.slice(0,-5)],g,slot.startsWith('L')?1:-1,slot.includes('F')?1:-1])}
  else body.add(g)
 }
 for(let [key,c] of Object.entries(palette)){
  const material=new T.MeshStandardMaterial({roughness:key==='nose'||key==='eye'?.4:.9,color:new T.Color().setRGB(...c),metalness:0})
  if(art.includes(key)&&texture){
   // Texture stores the actual dark pelage colours; material tint must not
   // multiply two near-black albedos. CPU gets the same diffuse source.
   material.map=texture;material.color.setRGB(key==='ruff'?.63:.9,key==='ruff'?.67:.94,key==='ruff'?.69:1)
   material.userData.tileImage=image
   material.userData.textureDirect=true
  }
  if(key==='eye'){material.emissive.set(0x357c75);material.emissiveIntensity=.58}
  if(variant==='brina'){
   if(art.includes(key))material.color.multiplyScalar(1.3).lerp(new T.Color(0x9caeb3),.34)
   if(key==='eye'){material.emissive.set(0x8ddedf);material.color.set(0x9edce4)}
  }
  mats[key]=material
 }
 for(const p of data.parts){
  const m=new T.Mesh(geometry(p),mats[p.mat]);m.castShadow=m.receiveShadow=true;slots[p.slot].add(m)
 }
 const pose=(t,moving=0,stride=0,guard=0,lunge=0)=>{
  const phase=stride*2.7
  body.position.y=.016*Math.cos(t*2.6)+moving*.025*Math.cos(phase*2)-guard*.09
  body.rotation.x=-lunge*.13
  for(const [upper,lower,side,front] of legs){
   const q=phase+(side*front>0?0:Math.PI),s=Math.sin(q)
   upper.rotation.x=.39*s*moving+guard*(front?.22:-.2)
   lower.rotation.x=-.48*Math.max(0,-s)*moving-guard*.15
  }
  slots.tail.rotation.y=.15*Math.sin(t*2.3)+moving*.09*Math.cos(phase)
  slots.tail.rotation.x=.06*Math.cos(t*2)
  slots.head.rotation.y=.065*Math.sin(t*1.6)*(1-moving)
  slots.head.rotation.x=-.07*Math.sin(t*2.1)-lunge*.13
 }
 return {root,body,slots,pose,mats,dispose(){parent.remove(root);for(const mat of Object.values(mats))mat.dispose()}}
}
export function followerMotion(wolf){
 let heading=0,last=0,moving=0,stride=0,prev=null,place=null
 return (pet,t,room)=>{
  if(!wolf||!pet||pet.id!=='lupo'){if(wolf)wolf.root.visible=false;prev=null;return false}
  wolf.root.visible=true;wolf.root.scale.setScalar(.68+.10*((pet.stage||1)-1))
  const x=(pet.x-(room?800:1440))/32,z=(pet.y-(room?352:960))/32,dt=Math.max(0,Math.min(.1,t-last));last=t
  if(place!==room||!prev||Math.hypot(x-prev[0],z-prev[1])>2){prev=[x,z];heading=pet.face<0?-Math.PI*.5:Math.PI*.5;wolf.root.rotation.y=heading;place=room}
  else{
   let dx=x-prev[0],dz=z-prev[1],distance=Math.hypot(dx,dz)
   if(distance>.006){heading=Math.atan2(dx,dz);stride+=distance}
   moving+=(Math.min(1,distance/Math.max(.001,dt)/3.6)-moving)*(1-Math.exp(-11*dt));prev=[x,z]
  }
  let diff=heading-wolf.root.rotation.y
  wolf.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-14*dt))
  wolf.root.position.set(x,.055,z);wolf.pose(t,moving,stride)
  return true
 }
}
