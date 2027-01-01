import {makeWolf,followerMotion} from './lupo.mjs'
import * as T from './three.mjs'
import {chamber,scene,town,walls,lights,shades,crystal} from './world.mjs?v=7.3'
import {software} from './soft.mjs?v=7.3a'
import {makeCustode} from './hero.mjs?v=7.3'
import {actorMotion} from './actor-motion.mjs'

export const pt=(x,z)=>({x:1440+x*32,y:960+z*32})
export const blocks=walls.map(([x,z,w,d])=>[1440+32*(x-w),960+32*(z-d),1440+32*(x+w),960+32*(z+d)])
blocks.push([0,0,2880,70],[0,0,65,1920],[2815,0,2880,1920],[0,1850,2880,1920])
const view=document.createElement('canvas'),overlay=document.getElementById('map')
view.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none"
view.hidden=true
overlay.before(view)
export function hideTown(){studio?.hide();solidPet=false;if(wolf)wolf.root.visible=false;if(softHero)softHero.root.visible=false;view.hidden=true}
const p=new T.Vector3(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,95),sun=new T.DirectionalLight(0xffe6bd,2.1)
sun.position.set(-4,8,4);scene.add(sun,new T.HemisphereLight(0xd8e3e5,0xa79a83,1.42))
scene.background=new T.Color(0x10233c);scene.fog=new T.FogExp2(0x122644,.013)
let gl=view.getContext('webgl2',{antialias:true,alpha:false}),renderer=gl?new T.WebGLRenderer({canvas:view,context:gl}):null
export let solid=false
let studio=null
if(gl)import('./vespro7.mjs?v=7.3').then(({install})=>{studio=install(scene,town,renderer,sun,lights);last=''}).catch(e=>console.warn('Vespro 7',e))
let far=false,width,height,zoomK=1
function size(){width=Math.min(far?38:29,Math.max(far?22:14,innerWidth/innerHeight*(far?23:15)));height=width*innerHeight/innerWidth
Object.assign(cam,{left:-width/2,right:width/2,top:height/2,bottom:-height/2});cam.updateProjectionMatrix()
if(gl){renderer.setPixelRatio(studio?.ratio()??Math.min(1.7,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false)}
else{zoomK=Math.min(1,930/Math.max(innerWidth,innerHeight));view.width=Math.round(innerWidth*zoomK);view.height=Math.round(innerHeight*zoomK)}}
function texture(){let c=document.createElement('canvas');c.width=c.height=96;let ctx=c.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'white');g.addColorStop(.38,'#ffffff70');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return new T.CanvasTexture(c)}
const tex=texture(),effects=[]
function glow(x,y,z,c,w,alpha){let m=new T.Sprite(new T.SpriteMaterial({map:tex,color:c,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending}));m.scale.set(w,w,1);m.position.set(x,y,z);scene.add(m);return m}
for(let [x,y,z,c,r] of lights)effects.push(glow(x,y,z,c,r*.93,.39))
function shadow(x,y,z,w,d){let m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,color:0x02071c,opacity:.82,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);return m}
if(gl)for(let [x,y,z,w,d] of shades)shadow(x,y+.025,z,w,d)
let leaves=Array.from({length:36},(_,i)=>{let mesh=new T.Mesh(new T.OctahedronGeometry(.098),new T.MeshBasicMaterial({color:i%3?0xe5643e:0xf9ab48}));mesh.scale.set(.86,.21,1.44);scene.add(mesh);return mesh})
let dust=Array.from({length:95},()=>[Math.random()*26-13,Math.random()*4,Math.random()*18-7]),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(dust.flat(),3));scene.add(new T.Points(geo,new T.PointsMaterial({color:0xffdb76,size:.047})))
let marker=glow(0,0,0,0xffda7b,1.6,.9),diamond=new T.Mesh(new T.OctahedronGeometry(.22),new T.MeshBasicMaterial({color:0xffdb87}));diamond.scale.y=1.6;scene.add(diamond)
const wolf=makeWolf(scene),moveWolf=followerMotion(wolf)
if(wolf)wolf.root.visible=false
export let solidPet=false
const softHero=gl?null:makeCustode(scene,true)
if(softHero){softHero.sword.visible=false;softHero.root.visible=false;softHero.root.userData.contactShadow=.49}
const softMotion=actorMotion(softHero)
let soft=gl?null:software(view,town,false,shades),focus=new T.Vector3(0,1,0),offset=new T.Vector3(4,17,21),goal=new T.Vector3()

const vector=new T.Vector3()
export function project(x,y,lift=.1){
 vector.set((x-(inside?800:1440))/32,lift,(y-(inside?352:960))/32).project(cam)
 return [(1+vector.x)*innerWidth/2,(1-vector.y)*innerHeight/2]
}
let last=''
const streams=Array.from({length:48},()=>{const m=new T.Mesh(new T.OctahedronGeometry(.048),new T.MeshBasicMaterial({color:0x9bccbc}));scene.add(m);return m})
const rings=[0,1].map(i=>{
 const m=new T.Mesh(new T.TorusGeometry(1.02+i*.22,.025,5,40),new T.MeshBasicMaterial({color:i?0xbfa172:0x9ac4b9}))
 scene.add(m);return m
})

const residents=new Map()
function citizens(list,t,player){
 for(const {sprite,ground} of residents.values())sprite.visible=ground.visible=false
 const visible=[]
 for(const {n,img} of list){
  if(!img?.naturalWidth)continue
  let row=residents.get(n.id)
  if(!row){
   const source=document.createElement("canvas")
   source.width=img.naturalWidth;source.height=img.naturalHeight
   const ctx=source.getContext("2d");ctx.drawImage(img,0,0)
   const {width:w,height:h}=source,data=ctx.getImageData(0,0,w,h).data
   let top=h,bottom=0
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(data[(y*w+x)*4+3]>100){top=Math.min(top,y);bottom=Math.max(bottom,y)}
   }
   const map=new T.CanvasTexture(source);map.colorSpace=T.SRGBColorSpace
   const reverse=map.clone();reverse.repeat.x=-1;reverse.offset.x=1;reverse.needsUpdate=true
   const sprite=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.32,fog:false}))
   sprite.center.set(.5,(h-bottom-1)/h);scene.add(sprite)
   const ground=shadow(0,.12,0,1.9,1.16)
   row={sprite,ground,map,reverse,size:2.22*h/Math.max(1,bottom-top+1),aspect:w/h}
   residents.set(n.id,row)
  }
  const {sprite,ground,map,reverse,size,aspect}=row
  const face=n._moving?n._face:Math.sign(player.x-n.x)
  sprite.material.map=face<0?reverse:map
  sprite.visible=ground.visible=true
  const bob=n._moving?.082*Math.abs(Math.sin(t*5)):.012*Math.sin(2.4*t+n.x)
  sprite.scale.set(size*aspect,size+(n._moving?0:bob),1)
  sprite.position.set((n.x-(inside?800:1440))/32,.115+(n._moving?bob:0),(n.y-(inside?352:960))/32)
  ground.position.set(sprite.position.x,.12,sprite.position.z)
  visible.push(sprite)
 }
 return visible
}
export function renderTown(player,wide,t,dt,target,opening,list,room,opened,pet){
 if(room)return renderRoom(room,opened,list,player,wide,t,dt,pet)
 if(inside){leaveRoom();last="";view.hidden=true}
 solidPet=moveWolf(opening?null:pet,t,null)
 const people=citizens(list,t,player)
 const key=[innerWidth,innerHeight,wide,opening].join('/')
 if(key!==last){last=key;far=wide;size()}
 p.set((player.x-1440)/32,0,(player.y-960)/32)
 marker.visible=diamond.visible=!!target
 if(target){
  diamond.position.set((target.x-1440)/32,3.98+Math.sin(t*3)*.18,(target.y-960)/32)
  diamond.rotation.y=t;marker.position.copy(diamond.position)
 }
 streams.forEach((m,j)=>{const a=Math.floor(j/8)*Math.PI/3+t*.21,u=(j/8+t*1.1)%1,r=.16+u*1.28;m.position.set(r*Math.cos(a),1.01+3.1*u*(1-u),r*Math.sin(a));m.scale.y=1+u*1.4})
 rings.forEach((m,i)=>{m.position.set(0,2.43,0);m.rotation.set(1.2+Math.sin(t+i*3)*.44,t*(i?1:-1),0)})
crystal.rotation.y=t;crystal.position.y=2.5+.14*Math.sin(t*2);effects.forEach((a,i)=>a.material.opacity=.4+.05*Math.sin(i+t*5))
leaves.forEach((m,i)=>{let fall=(i*.722+t*(.115+i%4*.015))%1;m.position.set((i%2?1:-1)*(10.6-6*fall)+Math.sin(4*t+i)*.44,5.6*(1-fall),i*3.79%14-5+Math.sin(t+i));m.rotation.set(t*3+i,t+i,t*2)})
dust.forEach(([a,b,c],i)=>geo.attributes.position.setXYZ(i,a+.27*Math.sin(i+t),(b+t*.28)%4,c));geo.attributes.position.needsUpdate=true

 goal.set(p.x*.97,1,p.z*.96-(far?3:2.6))
 if(opening)goal.set(0,1,6.65)
 if(view.hidden||opening)focus.copy(goal)
 view.hidden=false
 focus.lerp(goal,1-Math.exp(-dt*6))
 cam.position.copy(focus).add(offset);cam.lookAt(focus);cam.updateMatrixWorld()
 solid=gl?(studio?.tick(player,t,null,null,opening)??false):softMotion(player,t,null)
 if(gl)renderer.render(scene,cam);else soft(cam,[crystal,diamond,...streams,...rings,...leaves,...people,...(solidPet?[wolf.root]:[]),...(softHero?[softHero.root]:[])],lights,dust,t)
 return innerWidth/width
}
let inside
function leaveRoom(){
 for(const o of inside.exterior)o.visible=true
 scene.remove(inside.mesh,...inside.sparks)
 inside.mesh.geometry.dispose();for(const m of Array.isArray(inside.mesh.material)?inside.mesh.material:[inside.mesh.material])m.dispose()
 for(const m of inside.sparks){m.geometry.dispose();m.material.dispose()}
 inside=null
}
function renderRoom(room,opened,list,player,wide,t,dt,pet){
 const key=[room.id,opened].join()
 if(inside?.key!==key){
  if(inside)leaveRoom()
  for(const {sprite,ground} of residents.values())sprite.visible=ground.visible=false
  const exterior=scene.children.filter(o=>o.visible&&!o.isLight)
  exterior.forEach(o=>o.visible=false)
  const {mesh,spots}=chamber(room,opened)
  scene.add(mesh)
  const sparks=Array.from({length:18},(_,j)=>{
   const m=new T.Mesh(new T.OctahedronGeometry(.043),new T.MeshBasicMaterial({color:j%3?0xffdb91:0xa4fff3}))
   scene.add(m);return m
  })
  inside={key,exterior,mesh,spots,sparks,draw:gl?null:software(view,mesh,true)}
  focus.set(-5,1.08,1.85);last=''
 }
 solidPet=moveWolf(pet,t,room)
 const id=[innerWidth,innerHeight,wide,'room'].join()
 if(last!==id){
  last=id;far=wide;size()
  width=Math.min(wide?39:32,Math.max(18,innerWidth/innerHeight*(wide?20:15)))
  height=width*innerHeight/innerWidth
  Object.assign(cam,{left:-width/2,right:width/2,top:height/2,bottom:-height/2});cam.updateProjectionMatrix()
 }
 view.hidden=false
 const actors=citizens(list,t,player)
 goal.set(-5+(player.x-640)/32*(wide?.18:.53),1.08,1.25+(player.y-413)/32*.54)
 focus.lerp(goal,1-Math.exp(-dt*6))
 cam.position.copy(focus).add(offset);cam.lookAt(focus);cam.updateMatrixWorld()
 const item=room.loreProps[0]
 inside.sparks.forEach((m,j)=>{
  const a=t+j*2.39
  m.position.set((item.x-800)/32+.7*Math.cos(a),1+(j*.44+t*.66)%1.54,(item.y-352)/32+.7*Math.sin(a))
 })
 solid=gl?(studio?.tick(player,t,room,inside.mesh,false)??false):softMotion(player,t,room)
 if(gl)renderer.render(scene,cam)
 else inside.draw(cam,[...actors,...inside.sparks,...(solidPet?[wolf.root]:[]),...(softHero?[softHero.root]:[])],inside.spots,[],t)
 return innerWidth/width
}
