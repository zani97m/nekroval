import * as T from './three.mjs'
const ball=new T.IcosahedronGeometry(1,0),point=new T.ConeGeometry(1,1,6),materials=new Map()
const black=0x251d36,gold=0xeaa455
export function familiar(id,stage=1){
 const wolf=id==='lupo',bird=id==='corvo',dragon=id==='drago',demon=id==='demone'
 const [coat,mane,fire]=({lupo:[0x65729c,0xc0e2ec,0x71ffff],corvo:[0x282343,0x58649c,0x74ffec],drago:[0x117278,0x45cabb,0xffd25a],demone:[0x6a2846,0xc54447,0xff791c]})[id]
 const root=new T.Group(),body=new T.Group(),legs=[],wings=[],tail=new T.Group()
 root.add(body);body.add(tail)
 function part(parent,c,x,y,z,w,h,d,angle=0,sharp=false){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.72,emissive:c===fire?c:0}))
 let m=new T.Mesh(sharp?point:ball,materials.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=angle;parent.add(m);return m
 }
 const hx=wolf||dragon?.6:.16,hy=bird?.48:.55
 part(body,coat,0,0,0,wolf||dragon?.73:.45,.5,.4)
 part(body,mane,hx*.65+.1,.13,0,.4,.46,.39)
 part(body,coat,hx,hy,0,.49,.44,.47)
 part(body,bird?gold:dragon?mane:black,hx+.39,hy-.1,0,.21,bird?.55:.33,.23,-1.69,true)
 tail.position.set(-.31,.04,0)
 if(!demon)for(let j=0;j<4;j++)part(tail,j===3&&!bird?mane:coat,-.17-j*.19,j*j*.029-.08,0,.32,.21-j*.025,.2)
 for(let s of [-1,1]){
 part(body,fire,hx+.315,hy+.04,.29*s,.105,.061,.084,.21)
 part(body,black,hx+.27,hy+.133,.29*s,.19,.05,.09,-.28)
 if(!bird)part(body,wolf?coat:gold,hx-.12,hy+.47,.27*s,.16,wolf?.49:.72,.15,.37,true)
 if(demon){part(body,mane,.08,.04,.45*s,.18,.43,.17,.35);part(body,gold,.17,-.2,.46*s,.2,.1,.19)}
 for(let j of wolf||dragon?[-1,1]:[1]){
 let leg=new T.Group();body.add(leg);leg.position.set(wolf||dragon?j*.4:0,-.17,s*.21)
 part(leg,bird?gold:coat,0,-.22,0,.14,.36,.13);part(leg,black,.07,-.49,0,.21,.115,.15);legs.push([leg,s*j])
 }
 if(!wolf){
 let wing=new T.Group();body.add(wing);wing.position.set(-.14,.23,s*.28);wings.push([wing,s])
 for(let j=0;j<5;j++){
 let feather=part(wing,j%2?coat:mane,-.11-j*.139,0,s*(.52-j*.05),.155,1.15-j*.1,.125,0,true)
 feather.rotation.x=s*1.57;feather.rotation.y=-s*(.25+j*.105)
 }}
 }
 for(let i=0;i<stage;i++)part(body,i===0?fire:gold,-.05-i*.2,.51,0,.092,.35,.09,.4,true)
 part(body,gold,hx*.6+.12,.29,0,.44,.075,.46)
 return {root,pose(t,p){
 const walk=p.moving?Math.sin((p.walk||0)*1.6):0
 body.position.y=.76+.035*Math.sin(t*3)+.07*Math.abs(walk)
 root.rotation.y=-.67+Math.sin(t*1.8)*.1
 tail.rotation.y=Math.sin(t*3)*.42
 for(let [m,s] of legs)m.rotation.z=walk*s*.62
 for(let [m,s] of wings)m.rotation.x=-s*((p.altitude>2?.22:-.62)+Math.sin(t*(bird?11:6))*(p.altitude>2?.68:.16))
 }}
}
let renderer,scene,cam,failed=false
const cache=new Map()
function init(){

 if(!renderer){
 renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setSize(160,160,false)
 scene=new T.Scene();cam=new T.OrthographicCamera(-1.72,1.72,1.72,-1.72,.1,20)
 cam.position.set(0,3.8,8);cam.lookAt(0,1,0)
 const key=new T.DirectionalLight(0xffe6be,2.4);key.position.set(3,5,4)
 const rim=new T.DirectionalLight(0x75ccff,3);rim.position.set(-3,4,-3)
 scene.add(key,rim,new T.HemisphereLight(0xfafaff,0x905680,1.35))
 }
}
export function drawPet(ctx,p,n,time){
 if(failed||!['lupo','corvo','demone','drago'].includes(n.id))return false
 try{
 init()
 let id=n.id+n.stage
 if(!cache.has(id))cache.set(id,familiar(n.id,n.stage))
 let pet=cache.get(id);pet.pose(time*.001,p);scene.add(pet.root);renderer.render(scene,cam);scene.remove(pet.root)
 let size=66+10*(n.stage||1)
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.face<0?-1:1,1);ctx.fillStyle='#08041577';ctx.beginPath();ctx.ellipse(0,1,size*.24,5,0,0,7);ctx.fill()
 ctx.drawImage(renderer.domElement,-size/2,-size*.79-(p.altitude||0),size,size);ctx.restore();return true
 }catch(err){failed=true;console.warn(err);return false}
}
let land,terrainFailed=false
export function surface(zone,w,h){
 const g=new T.PlaneGeometry(w,h,Math.min(144,Math.ceil(w/16)),Math.min(108,Math.ceil(h/16)))
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
 const x=pos.getX(i)+w/2,y=h/2-pos.getY(i)
 let z=0
 for(const [a,b,c,d] of zone.solid||[]){
 const depth=Math.min(x-a,c-x,y-b,d-y)
 if(depth>0)z=Math.max(z,Math.min(depth*.76,45)*(1+.12*Math.sin(x*.054)*Math.cos(y*.041)))
 }
 pos.setZ(i,z)
 }
 g.computeVertexNormals()
 return g
}
export function ground3D(image,zone,w,h){
 if(failed||terrainFailed||!zone.solid?.length)return image
 if(land?.image===image)return land.canvas
 try{
 init()
 const world=new T.Scene(),camera=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,1,2000)
 camera.position.z=1000
 const geo=surface(zone,w,h),map=new T.Texture(image)
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 const mat=new T.MeshLambertMaterial({map})
 const sun=new T.DirectionalLight(0xffeddb,2.1);sun.position.set(-1,1,.85)
 world.add(new T.Mesh(geo,mat),sun,new T.AmbientLight(0xe4eeff,2.17))
 const canvas=document.createElement('canvas'),s=Math.min(1,2048/Math.max(image.naturalWidth,image.naturalHeight))
 canvas.width=Math.round(image.naturalWidth*s);canvas.height=Math.round(image.naturalHeight*s)
 renderer.setSize(canvas.width,canvas.height,false)
 renderer.render(world,camera)
 canvas.getContext('2d').drawImage(renderer.domElement,0,0)
 geo.dispose();map.dispose();mat.dispose()
 land={image,canvas};return canvas
 }catch(err){terrainFailed=true;console.warn(err);return image}
 finally{if(renderer)renderer.setSize(160,160,false)}
}
