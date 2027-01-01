import * as T from './three.mjs'
import {makeCustode} from './hero.mjs'
import {applyPBR} from './materials.mjs'
export function court(scene,floor,stone,updates,camera){
 const paving=applyPBR(floor,'pave',1/5.5,1/5.5)
 paving.emissiveMap=null;paving.emissive.set(0);paving.roughness=.38;paving.metalness=.13;paving.normalScale.set(.48,.48);paving.roughnessMap=paving.map;paving.needsUpdate=true
 applyPBR(stone,'stone',.85,.85);stone.color.set(0xc9c3bc)
 const brass=new T.MeshStandardMaterial({color:0xb79462,metalness:.61,roughness:.36,emissive:0x36200c})
 const torus=new T.TorusGeometry(1,.012,6,96)
 const group=new T.Group();scene.add(group)
 for(const side of [-1,1]){
 const z=side*5.12
 const actor=makeCustode(group)
 if(actor){
 actor.root.position.set(0,0,z);actor.root.rotation.y=side<0?Math.PI:0;actor.sword.visible=false
 actor.root.scale.setScalar(.97)
 actor.root.traverse(o=>{if(o.isMesh&&o.material.color.getHex()===0xa23d3d)o.material.color.set(side<0?0x609aa6:0xb18950)})
 updates.push(t=>{actor.root.visible=side<0||camera.position.y>5||Math.abs(camera.position.x)>2.7;actor.body.position.y=.009*Math.sin(t*2+side);actor.head.rotation.y=.07*Math.sin(t*.84);actor.arms[0].shoulder.rotation.x=.32+.1*Math.sin(t*1.35);actor.updateCape(t,.09,side*.4)})
 }
 for(let radius of [.78,1.02,1.08]){
 const ring=new T.Mesh(torus,brass);ring.rotation.x=Math.PI/2;ring.scale.setScalar(radius);ring.position.set(0,.014,z);group.add(ring)
 }
 const fire=new T.PointLight(0xff9b45,12,6,2);fire.position.set(side*4.75,1.55,-2.8);group.add(fire)
 const cloth=new T.PlaneGeometry(1.05,3.8,12,30),pos=cloth.attributes.position,rest=pos.array.slice()
 const fabric=applyPBR(new T.MeshStandardMaterial({color:0xae7394,side:T.DoubleSide,roughness:.98}),'cloth',1,3)
 const banner=new T.Mesh(cloth,fabric);banner.position.set(side*4.74,3.32,-6.18);group.add(banner)
 const rail=new T.Mesh(new T.CylinderGeometry(.035,.035,1.37,10),brass);rail.rotation.z=Math.PI/2;rail.position.set(side*4.74,5.23,-6.18);group.add(rail)
 updates.push(t=>{fire.intensity=11.2+Math.sin(7*t+side)+.45*Math.sin(13*t)
 for(let i=0;i<pos.count;i++){
 let x=rest[i*3],y=rest[i*3+1],v=(1.9-y)/3.8
 pos.setXYZ(i,x,y+Math.pow(v,9)*Math.abs(x)*.8,.044*Math.cos(23*x)+v*.18*Math.sin(t*1.9+side+x*5-v*4))
 }pos.needsUpdate=true;cloth.computeVertexNormals()})
 }
}
