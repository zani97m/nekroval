import * as T from './three.mjs'
import {applyPBR} from './materials.mjs'
import {makeCustode} from './hero.mjs'
import {stride} from './rites.mjs'
import {kinds,roughness} from './finiture.mjs'
import {actorMotion} from './actor-motion.mjs'
export function install(scene,town,renderer,sun,lights){
 const hero=makeCustode(scene),lamps=[],origin=new T.Vector3()
 if(hero){hero.sword.visible=false;hero.root.visible=false;hero.root.name='Custode'}
 const motion=actorMotion(hero)
 let quality=innerWidth<900?1:2,frames=0,start=0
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
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05
 const seen=new WeakSet()
 function surface(obj){
 if(seen.has(obj))return;seen.add(obj)
 const g=obj.geometry,pos=g.attributes.position,classes=g.attributes.finish
 if(!classes)return
 const counts=new Uint32Array(kinds.length),offsets=new Uint32Array(kinds.length)
 for(let i=0;i<pos.count;i+=3)counts[classes.getX(i)]+=3
 let off=0;g.clearGroups();counts.forEach((v,i)=>{offsets[i]=off;if(v)g.addGroup(off,v,i);off+=v})
 const indices=new Uint32Array(pos.count)
 for(let i=0;i<pos.count;i+=3){let k=classes.getX(i),j=offsets[k];indices[j]=i;indices[j+1]=i+1;indices[j+2]=i+2;offsets[k]+=3}
 g.setIndex(new T.BufferAttribute(indices,1))
 if(g.attributes.albedo)g.setAttribute('color',g.attributes.albedo)
 obj.material.dispose()
 obj.material=kinds.map((kind,i)=>{
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:roughness[i],metalness:i===4?.54:0})
 if(kind){applyPBR(m,kind);m.normalScale.setScalar(i===3?.7:.55);m.roughnessMap=m.map}
 if(i===5){m.emissive.set(0xa98259);m.emissiveIntensity=.33}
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
 return motion(player,t,room)
 }}
}
