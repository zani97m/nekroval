import {drawPet} from "../piazza/familiari.mjs"
// Foot positions stay in map coordinates. Height affects only drawing.
const profiles={
 corvo:{gap:59,speed:340,accel:940,beat:4.7},
 drago:{gap:62,speed:301,accel:650,beat:2.6},
 lupo:{gap:50,speed:323,accel:1090,beat:3.1},
 demone:{gap:53,speed:315,accel:850,beat:2.8}
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function clear(a,b,free){
 const n=Math.ceil(distance(a,b)/5)
 for(let i=1;i<=n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false
 return true
}
// Search only when the direct path is blocked. Reuse the turn until it
// becomes obsolete, and bound work even when a resident blocks a narrow lane.
function detour(origin,hero,free){
 const q=[{x:origin.x,y:origin.y,parent:null,key:0}],seen=new Set([0])
 let best=q[0],cost=distance(origin,hero)
 for(let i=0;i<q.length&&i<1200;i++){
   const p=q[i],d=distance(p,hero)
   if(d<cost){best=p;cost=d}
   if(d<30||i&&i%4===0&&d<160&&clear(p,hero,free)){best=p;break}
   for(const [x,y,key] of [[12,0,1],[-12,0,-1],[0,12,4096],[0,-12,-4096]]){
     const n=p.key+key
     if(seen.has(n))continue
     const next={x:p.x+x,y:p.y+y,key:n,parent:p}
     if(!free(next.x,next.y)||!free(p.x+x/2,p.y+y/2))continue
     seen.add(n);q.push(next)
   }
 }
 while(best.parent&&!clear(origin,best,free))best=best.parent
 return {x:best.x,y:best.y}
}
export function place(p,hero,free){
 Object.assign(p,{speed:0,walk:0,idle:0,altitude:0,moving:false,turn:null,retry:0,face:1})
 for(const radius of [51,36,22,10,0])for(let i=0;i<16;i++){
   const a=Math.PI+i*Math.PI/8
   const goal={x:hero.x+radius*Math.cos(a),y:hero.y+radius*Math.sin(a)}
   if(clear(hero,goal,free)){Object.assign(p,goal);return}
 }
}
export function follow(p,hero,id,dt,free){
 if(dt<=0)return
 if(p.kind!==id){
   p.kind=id;p.altitude=0;p.idle=2;p.walk=0;p.speed=0
 }
 const spec=profiles[id],gap=spec.gap,d=distance(p,hero)
 p.retry-=dt
 let target=hero,remaining=d-gap
 if(d>24&&!clear(p,hero,free)){
   if(p.retry<=0){
     p.turn=detour(p,hero,free)
     p.retry=.17
   }
   target=p.turn||hero
   remaining=distance(p,target)
 }else{
   p.retry=0;p.turn=null
   if(d<40){
     const a=Math.atan2(p.y-hero.y,p.x-hero.x)
     // On a U-turn, move to the side instead of running ahead indefinitely.
     const ahead=hero.moving&&({left:-Math.cos(a),right:Math.cos(a),up:-Math.sin(a),down:Math.sin(a)})[hero.dir]>.48
     for(const delta of (ahead?[1.3,-1.3,1.95,-1.95,Math.PI,0]:[0,.62,-.62,1.3,-1.3,1.95,-1.95,Math.PI])){
       const candidate={x:hero.x+gap*Math.cos(a+delta),y:hero.y+gap*Math.sin(a+delta)}
       if(clear(p,candidate,free)){target=candidate;remaining=distance(p,target);break}
     }
   }
 }
 const limit=Math.min(spec.speed,Math.max(0,remaining)*8)
 p.speed=Math.max(p.speed-spec.accel*dt,Math.min(limit,p.speed+spec.accel*dt))
 const len=distance(p,target),step=Math.min(p.speed*dt,Math.max(0,remaining))
 const before={x:p.x,y:p.y}
 if(step>.06&&len){
   const next={x:p.x+(target.x-p.x)*step/len,y:p.y+(target.y-p.y)*step/len}
   if(clear(p,next,free))Object.assign(p,next)
   else p.retry=0
 }
 const moved=distance(p,before)
 p.moving=moved>dt*6
 p.idle=p.moving?0:p.idle+dt
 p.vx=(p.x-before.x)/dt;p.vy=(p.y-before.y)/dt
 if(Math.abs(p.vx)>15)p.face=Math.sign(p.vx)
 else if(p.idle>.4&&Math.abs(hero.x-p.x)>12)p.face=Math.sign(hero.x-p.x)
 p.walk+=moved/14
 const lift=id==='corvo'?(p.idle<.7?32:0):id==='drago'?(p.idle<1.6?18:0):0
 p.altitude+=Math.max(-55*dt,Math.min(lift-p.altitude,90*dt))
}
export function drawFollower(ctx,p,n,time,image,demonWalk){
 if(drawPet(ctx,p,n,time))return
 const t=time*.001,stage=n.stage,kind=n.id,base=image(n.img)
 const cycle=t*profiles[kind].beat
 const raven=kind==='corvo',flight=raven&&p.altitude>3
 const sheet=raven?image('mappe/compagni/volo.webp'):null
 const animation=kind==='demone'&&demonWalk[stage-1]
 const pose=animation&&p.moving?image(animation[[0,1,2,1][Math.floor(p.walk)%4]]):base
 const sprite=pose?.naturalWidth?pose:base
 if(!sprite?.naturalWidth)return
 const size=(raven?[0,47,58,68]:[0,47,55,64])[stage]
 const hop=kind==='demone'?Math.abs(Math.sin(p.walk*.8))*10:kind==='lupo'?Math.abs(Math.sin(p.walk))*4:0
 const height=p.altitude+(p.altitude?Math.sin(cycle*Math.PI*2)*2:p.moving?hop:0)
 ctx.save();ctx.translate(Math.round(p.x),Math.round(p.y))
 ctx.fillStyle='rgba(12,6,25,'+(.56-height*.009)+')'
 ctx.beginPath();ctx.ellipse(0,1,size*.35-height*.11,5,0,0,Math.PI*2);ctx.fill()
 ctx.translate(0,-height)
 ctx.imageSmoothingEnabled=true
 ctx.scale(raven?p.face:-p.face,1)
 if(flight&&sheet?.naturalWidth){
   const down=cycle%1>.5,w=size*1.27
   ctx.drawImage(sheet,down?192:0,(stage-1)*192,192,192,-w*.5,-w*(down ? .69 : .82),w,w)
 }else{
   const ratio=size/Math.max(sprite.naturalWidth,sprite.naturalHeight)
   const w=sprite.naturalWidth*ratio,h=sprite.naturalHeight*ratio
   if(p.idle>1){
     const glance=Math.max(0,Math.sin(t*1.9))**6
     ctx.rotate((kind==='lupo'?-.16:kind==='corvo' ? .12 : -.06)*glance)
   }
   ctx.drawImage(sprite,-w/2,-h+(kind==='demone'&&stage===3?h*.08:0),w,h)
 }
 ctx.restore()
}
