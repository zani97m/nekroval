import * as T from './three.mjs'
import {stride} from './rites.mjs'
// Same skeletal transforms and foot placement on WebGL and the CPU renderer.
export function actorMotion(hero){
 const origin=new T.Vector3(),prev=new T.Vector3()
 let lastRoom,heading=Math.PI,lastT,initialized=false
 return (player,t,room)=>{
  if(!hero)return false
  hero.root.visible=true
  origin.set((player.x-(room?800:1440))/32,.105,(player.y-(room?352:960))/32)
  if(!initialized||lastRoom!==room||prev.distanceTo(origin)>2){
   prev.copy(origin);hero.walk=null;heading=({up:0,down:Math.PI,left:Math.PI/2,right:-Math.PI/2})[player.dir]??Math.PI
   hero.root.rotation.y=heading;lastRoom=room;initialized=true
  }
  if(prev.distanceToSquared(origin)>.00001)heading=Math.atan2(prev.x-origin.x,prev.z-origin.z)
  const diff=heading-hero.root.rotation.y,dt=Math.min(.1,Math.max(0,lastT===undefined?.05:t-lastT));lastT=t
  hero.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-19*dt))
  hero.root.position.copy(origin);prev.copy(origin)
  let a=stride(hero,t,()=>origin.y)
  hero.updateCape(t,a.speed,a.turn)
  hero.body.rotation.x=-.12*a.speed
  hero.head.rotation.y=.06*Math.sin(t*.89)
  return true
 }
}
