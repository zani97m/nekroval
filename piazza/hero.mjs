import {mantle} from './rites.mjs';
import * as T from './three.mjs';
import {applyPBR} from './materials.mjs';
let parts=null;try{const r=await fetch(new URL('./assets/custode.mesh.json',import.meta.url));if(!r.ok)throw Error(r.status);parts=await r.json();}catch(e){console.warn('Modello Custode non disponibile',e);}
const styles={cloth:[0x9399a8,.95,0],lining:[0x4c4a52,.97,0],leather:[0x70604f,.83,0],steel:[0x777e89,.39,.79],bronze:[0x9c7650,.53,.62],red:[0xa23d3d,.85,.11],mask:[0x30353b,.68,.26],eye:[0xc3aa86,.48,.12]};
function geo(d){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(d.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(d.uv,2));g.setIndex(d.i);g.computeBoundingSphere();return g;}
function group(parent,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);parent.add(a);return a;}
export function makeCustode(scene,forceLOD=false){if(!parts)return null;const root=group(scene),body=group(root),head=group(body,0,1.62,0),cape=group(body),ornament=group(body);root.scale.setScalar(1.04);const arms=[],legs=[],pivots={body,head,cape},materials={},deform=[];
for(let s of [-1,1]){const n=s<0?'left':'right',shoulder=group(body,s*.213,1.43),fore=group(shoulder,0,-.28),leg=group(body,s*.096,.89),shin=group(leg,0,-.39);shoulder.rotation.z=s*.07;arms.push({shoulder,fore});legs.push({leg,shin});pivots[n+'_arm']=shoulder;pivots[n+'_fore']=fore;pivots[n+'_leg']=leg;pivots[n+'_shin']=shin;}
for(let k in styles){let [color,roughness,metalness]=styles[k];let m=new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});if(k==='cloth'||k==='lining'||k==='leather'){applyPBR(m,'cloth',1.5,2);m.userData.characterFabric=true;}materials[k]=m;}
for(const part of parts){let p=pivots[part.slot];if(!p)continue;let g=geo(forceLOD||innerWidth<900?part.lod:part.mesh),low=g;let o=new T.Mesh(g,materials[part.mat]||materials.cloth);o.castShadow=o.receiveShadow=true;p.add(o);if(part.slot==='cape'){deform.push([g,g.attributes.position.array.slice()]);}}
let sword=group(arms[1].fore,0,-.298,-.015);sword.rotation.x=1.42;const blade=new T.Shape();blade.moveTo(-.036,-.1);blade.lineTo(.036,-.1);blade.lineTo(.029,-.81);blade.lineTo(0,-.94);blade.lineTo(-.029,-.81);blade.closePath();
function add(g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;sword.add(o);return o;}
add(new T.ExtrudeGeometry(blade,{depth:.014,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),materials.steel,0,0,-.007);add(new T.BoxGeometry(.23,.026,.046),materials.bronze,0,-.11);add(new T.CylinderGeometry(.023,.026,.15,12),materials.leather,0,-.015);add(new T.SphereGeometry(.029,12,8),materials.bronze,0,.076);
const updateCape=mantle(deform);
return {root,body,head,arms,legs,cape,ornament,sword,updateCape,role:'player'};}
