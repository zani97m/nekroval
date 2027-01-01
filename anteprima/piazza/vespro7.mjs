import * as T from './three.mjs'
import {applyPBR} from './materials.mjs'
import {makeCustode} from './hero.mjs'
import {stride} from './rites.mjs'
export function install(scene,town,renderer,sun,lights){
 const hero=makeCustode(scene),lamps=[],origin=new T.Vector3(),prev=new T.Vector3()
 if(hero){hero.sword.visible=false;hero.root.visible=false;hero.root.name='Custode'}
 let quality=innerWidth<900?1:2,frames=0,start=0,lastRoom,heading=0
 const levels=['Basso','Medio','Alto','Ultra']
 try{const saved=localStorage.getItem('nk.grafica');if(saved!==null&&levels.includes(saved))quality=levels.indexOf(saved)}catch{}
 const control=document.createElement('button')
 control.style.cssText='position:fixed;bottom:env(safe-area-inset-bottom,0px);left:50%;transform:translateX(-50%);z-index:4;font:12px Georgia;color:#efdcb8;background:#100e18df;border:1px solid #8e7651;border-radius:12px;padding:5px 11px;touch-action:manipulation'
 control.hidden=true;document.body.append(control)
 const radius=[0,1,2,3],dpi=[.8,1,1.35,1.75]
 const ratio=()=>Math.min(devicePixelRatio,dpi[quality])
 for(let i=0;i<3;i++){let l=new T.PointLight(0xffbd73,0,6);lamps.push(l);scene.add(l)}
 function apply(){
 control.textContent='Grafica · '+levels[quality]
 renderer.setPixelRatio(ratio());renderer.shadowMap.enabled=quality>=2
 renderer.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=quality>=2
 sun.shadow.mapSize.setScalar(quality===3?2048:1024)
 if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:65});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.025
 }
 control.onclick=()=>{quality=(quality+1)%4;apply();try{localStorage.setItem('nk.grafica',levels[quality])}catch{}}
 scene.add(sun.target);apply()
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22
 const seen=new WeakSet()
 function surface(obj){
 if(seen.has(obj))return;seen.add(obj)
 const g=obj.geometry,pos=g.attributes.position,classes=g.attributes.finish
 if(!classes)return
 const bins=Array.from({length:7},()=>[]),uv=new Float32Array(pos.count*2)
 g.computeVertexNormals();let normal=g.attributes.normal
 for(let i=0;i<pos.count;i+=3){
 let k=classes.getX(i),x=Math.abs(normal.getX(i)),y=Math.abs(normal.getY(i)),z=Math.abs(normal.getZ(i)),flat=y>=x&&y>=z
 for(let j=i;j<i+3;j++){bins[k].push(j);uv[2*j]=(flat||z>=x?pos.getX(j):pos.getZ(j))*.37;uv[2*j+1]=(flat?pos.getZ(j):pos.getY(j))*.37}
 }
 g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(bins.flat());g.clearGroups()
 let off=0;bins.forEach((v,i)=>{if(v.length)g.addGroup(off,v.length,i);off+=v.length})
 obj.material.dispose()
 obj.material=['stone','roof','bark','pave',null,null,null].map((kind,i)=>{
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:[.84,.7,.9,.42,.36,.48,.87][i],metalness:i===4?.58:0})
 if(kind){applyPBR(m,kind);m.color.setScalar(i===2?3.7:2.5);m.normalScale.setScalar(.52);m.roughnessMap=m.map}
 if(i===5){m.emissive.set(0xffaf55);m.emissiveIntensity=.58}
 return m})
 obj.castShadow=obj.receiveShadow=true
 }
 surface(town)
 fetch(new URL('./fonte.json',import.meta.url)).then(r=>r.json()).then(data=>{
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(data.v,3));geo.setIndex(data.i);geo.computeVertexNormals()
 const petals=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:0xb78a58,roughness:.43,metalness:.45,side:T.DoubleSide}),7)
 for(let i=0;i<7;i++)petals.setMatrixAt(i,new T.Matrix4().makeRotationY(i*Math.PI*2/7))
 petals.castShadow=petals.receiveShadow=true;town.add(petals)
 }).catch(e=>console.warn('Fonte',e))
 return {ratio,hide(){control.hidden=true;if(hero)hero.root.visible=false},tick(player,t,room,mesh,opening){
 control.hidden=!!opening||document.hidden
 if(mesh)surface(mesh)
 origin.set((player.x-(room?800:1440))/32,.105,(player.y-(room?352:960))/32)
 sun.position.copy(origin).add(new T.Vector3(-12,21,9));sun.target.position.copy(origin)
 const nearest=room?[]:lights.map(l=>[l,Math.hypot(l[0]-origin.x,l[2]-origin.z)]).sort((a,b)=>a[1]-b[1])
 lamps.forEach((l,i)=>{let item=nearest[i];l.intensity=0;if(!item||i>=radius[quality]||item[1]>14)return
 let [x,y,z,c]=item[0];l.position.set(x,y,z);l.color.set(c);l.intensity=6+.42*Math.sin(5*t+i)})
 if(!start)start=t
 if(++frames>=60&&t>start){control.title=(frames/(t-start)).toFixed(1)+' fps · '+renderer.info.render.triangles+' triangoli';frames=0;start=t}
 if(!hero)return false
 hero.root.visible=true
 if(lastRoom!==room||prev.distanceTo(origin)>2){prev.copy(origin);hero.walk=null;heading=Math.PI;lastRoom=room}
 if(prev.distanceToSquared(origin)>.00001)heading=Math.atan2(prev.x-origin.x,prev.z-origin.z)
 let diff=heading-hero.root.rotation.y
 hero.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-19*Math.min(.1,t-(hero.walk?.t??t-.05))))
 hero.root.position.copy(origin);prev.copy(origin)
 let a=stride(hero,t,()=>origin.y);hero.updateCape(t,a.speed,a.turn)
 hero.body.rotation.x=-.12*a.speed;hero.head.rotation.y=.09*Math.sin(t*.89)
 return true
 }}
}
