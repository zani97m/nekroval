import * as T from './three.mjs'
import {makeWolf} from './lupo.mjs'
export const names=["Cervo dell'Alba","Falco del Vespro","Corvo dell'Impiccato","Brinalupo","Lupo delle Forche"]
export function summon(parent,name,side){
 const id=names.indexOf(name)
 if(id<0)return null
 const wolf=id>=3?makeWolf(parent,id===3?'brina':'ombra'):null
 if(id>=3&&!wolf)return null
 const root=wolf?.root||new T.Group(),geo=[],mats=[],wings=[],legs=[]
 if(!wolf)parent.add(root)
 const group=(p,x,y,z)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 function material(color,emissive=0,metalness=0){
  const m=new T.MeshStandardMaterial({color,emissive,metalness,roughness:metalness?.38:.81,side:T.DoubleSide})
  mats.push(m);return m
 }
 const dark=material(0x191720),gold=material(0xba8642,0x231003,.6),eye=material(0xffedb5,id===2?0xd92d09:0xffae38),ivory=material(0xcdbaa0),fur=material([0x865337,0x674335,0x222536,0x8bcbd9,0x41332d][id]),edge=material([0xc89359,0x98603f,0x39435d,0xc0efff,0x74604c][id])
 // Cross sections follow a curved centre line. Each section controls width and depth.
 function sculpt(p,m,rows,n=10){
  const a=[],indices=[],v=rows.map(r=>new T.Vector3(...r)),axis=new T.Vector3(1,0,0)
  for(let i=0;i<v.length;i++){
   const dir=v[Math.min(i+1,v.length-1)].clone().sub(v[Math.max(i-1,0)]).normalize()
   if(Math.abs(axis.dot(dir))>.98)axis.set(0,1,0)
   axis.addScaledVector(dir,-axis.dot(dir)).normalize()
   const b=dir.clone().cross(axis)
   for(let j=0;j<n;j++){
    const t=j*2*Math.PI/n,r=rows[i],q=v[i].clone().addScaledVector(axis,Math.cos(t)*r[3]).addScaledVector(b,Math.sin(t)*(r[4]??r[3]))
    a.push(...q.toArray())
    const k=i*n+j,l=i*n+(j+1)%n
    if(i)indices.push(k-n,l-n,k,k,l-n,l)
   }
  }
  const last=(rows.length-1)*n
  for(let j=1;j<n-1;j++)indices.push(0,j+1,j,last,last+j,last+j+1)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex(indices);g.computeVertexNormals();geo.push(g)
  const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o)
 }
 const body=group(root,0,0,0)
 let head
 if(id===0){
  sculpt(body,fur,[[0,.81,-.56,.04],[0,.84,-.43,.2,.24],[0,.84,-.2,.19,.23],[0,.81,.12,.21,.27],[0,.86,.36,.19,.28],[0,1.08,.45,.135,.18],[0,1.36,.51,.092,.11]],16)
  head=group(body,0,1.34,.51)
  sculpt(head,fur,[[0,.06,-.13,.052],[0,.064,0,.135,.16],[0,.03,.13,.106,.11],[0,-.055,.3,.069,.061]])
  sculpt(head,dark,[[0,-.05,.29,.07,.058],[0,-.066,.344,.05,.034]])
  sculpt(body,ivory,[[0,1.26,.603,.055],[0,1.01,.636,.097,.027],[0,.75,.622,.058,.02],[0,.63,.54,.002]])
  for(const s of [-1,1]){
   sculpt(head,fur,[[s*.085,.12,0,.035],[s*.21,.19,-.04,.061,.03],[s*.32,.265,-.07,.001]])
   sculpt(head,edge,[[s*.074,.15,0,.045],[s*.17,.32,-.05,.034],[s*.32,.46,-.13,.029],[s*.41,.68,-.08,.019],[s*.38,.86,.07,.001]])
   for(let j=0;j<3;j++)sculpt(head,gold,[[s*[.17,.32,.41][j],[.32,.46,.68][j],[-.05,-.13,-.08][j],.023],[s*(.14+j*.13),.44+j*.16,.024,.015],[s*(.1+j*.14),.57+j*.16,.145,.001]],7)
   for(const f of [-1,1]){
    let leg=group(body,s*.122,.83,f*.35);legs.push([leg,s,f])
    sculpt(leg,fur,[[0,.11,0,.084],[0,-.105,0,f<0?.117:.078,.13],[0,-.29,.04,.055],[0,-.47,f<0?-.11:-.025,.04],[0,-.73,.014,.026],[0,-.78,.033,.037]])
    sculpt(leg,dark,[[0,-.75,.026,.034],[0,-.824,.061,.043,.073]])
   }
  }
 }else if(id<3){
  sculpt(body,fur,[[0,0,-.46,.04],[0,0,-.21,.134,.15],[0,0,.09,.19,.221],[0,.048,.25,.147,.175],[0,.15,.32,.073]],16)
  head=group(body,0,.158,.27)
  sculpt(head,id===1?ivory:dark,[[0,0,-.137,.052],[0,.02,0,.144,.146],[0,.022,.09,.113,.11],[0,.008,.148,.063]])
  sculpt(head,id===1?gold:dark,[[0,0,.105,.087,.069],[0,.012,.2,.056,.053],[0,-.023,id===1?.261:.329,.028],[0,id===1?-.092:-.05,id===1?.255:.36,.002]])
  for(const s of [-1,1]){
   let wing=group(body,s*.105,.05,.07);wings.push([wing,s])
   sculpt(wing,fur,[[0,0,0,.061,.15],[s*.27,.1,.04,.072,.16],[s*.52,.06,.12,.054,.11],[s*.73,.01,.04,.015,.05]])
   for(let j=0;j<14;j++){
    let u=j/13,x=.06+.52*u,z=.04+.1*u,tip=x+u*.36
    sculpt(wing,j%3?fur:edge,[[s*x,.048,z,.019,.036],[s*(x+.07*u),.094,z-.12,.063,.023],[s*(tip-.04),.035,z-.29,.044,.014],[s*tip,-.045,z-.45+.19*u**4,.002]],6)
   }
   for(let j=0;j<5;j++)sculpt(body,j%2?dark:fur,[[0,0,-.25,.04],[s*j*.03,.01,-.53,.063,.019],[s*j*.05,.044,-.79+j*.025,.004]],6)
   for(let j=-1;j<=1;j++)sculpt(body,id===1?gold:dark,[[s*.086,-.11,0,.025],[s*.088,-.24,-.075,.017],[s*.09+j*.027,-.27,.014,.01],[s*.09+j*.029,-.299,.022,.001]],6)
  }
 }else{
  head=wolf.slots.head
  if(id===3)for(let j=-2;j<=2;j++)sculpt(head,j%2?edge:fur,[[j*.043,.055,.12,.046],[j*.062,.174,.07,.035],[j*.091,.37-.041*Math.abs(j),-.082,.001]],5)
  else for(let j=0;j<3;j++){
   let band=Array.from({length:25},(_,k)=>[.219*Math.cos(k*Math.PI/12),.036*j+.205*Math.sin(k*Math.PI/12),-.072,.023])
   sculpt(head,j===1?gold:fur,band,6)
  }
 }
 if(!wolf)for(let s of [-1,1])sculpt(head,eye,[[s*.088,.057,.089,.015],[s*.115,.057,.091,.022],[s*.131,.057,.09,.002]])
 const all=[...mats,...Object.values(wolf?.mats||{})],base=all.map(m=>m.emissive.clone())
 root.rotation.y=(side==='opp'?0:Math.PI)+.41
 return {root,tick(t,scale,alpha,guard,lunge,flash){
  root.visible=alpha>.01;root.scale.setScalar(scale*(wolf?.69:id===0?.89:1.04));root.position.y=.17+(wolf?.09*guard:id===0?.04*guard:0)*scale
  if(wolf)wolf.pose(t,Math.abs(lunge),t*2,guard,lunge)
  else{
   body.position.y=id===0?.012*Math.sin(3*t):.93+.09*Math.sin(t*5)-.28*guard
   body.rotation.x=.16*lunge+.08*guard
   head.rotation.y=.23*Math.sin(1.7*t);head.rotation.x=.38*guard+.32*lunge
   for(const [w,s] of wings)w.rotation.z=s*(.25+.68*Math.sin(t*(id===1?5:6.4))+.35*guard)
   for(const [leg,s,f] of legs)leg.rotation.x=s*f*lunge*.56
  }
  all.forEach((m,j)=>{m.opacity=alpha;m.transparent=alpha<.995;m.depthWrite=alpha>.65;m.emissive.copy(base[j]).addScalar(flash*.75)})
 },dispose(){wolf?.dispose();parent.remove(root);geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())}}
}
