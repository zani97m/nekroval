// Orthographic projection for painted maps. Coordinates remain in foot space.
export function camera(width,height,mapW,mapH,wide,indoors){
 const depth=indoors?.94:.80
 const span=Math.min(wide?1270:940,Math.max(wide?740:450,width/height*(wide?754:491)))
 return {depth,zoom:Math.max(width/span,width/mapW,height/(mapH*depth))}
}
export function approach(dt){return 1-Math.exp(-dt*6)}
export function upright(ctx,x,y,depth,paint){
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(1,1/depth)
 ctx.translate(-x,-y)
 paint()
 ctx.restore()
}
export function move(dx,dy,dt,depth,attempt){
 const length=Math.hypot(dx,dy)
 if(length<.08)return false
 // Match screen velocity on both axes. Preserve sliding against walls.
 const distance=dt*183, steps=Math.ceil(distance/depth/3)
 let moved=false
 for(let j=0;j<steps;j++)moved=attempt(dx*distance/steps,dy*distance/(depth*steps))||moved
 return moved
}
