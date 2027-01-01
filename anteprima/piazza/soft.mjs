import * as T from './three.mjs'
export function software(canvas,town,room=false){
const scaled=new Map()
function figure(o){
 const source=o.material.map.image,flip=o.material.map.repeat.x<0,W=Math.round(scale*Math.abs(o.scale.x)),H=Math.round(scale*o.scale.y)
 let stamp=scaled.get(source)
 if(!stamp||stamp.W!==W||stamp.H!==H){
  const c=document.createElement('canvas');c.width=W;c.height=H
  const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(source,0,0,W,H)
  stamp={W,H,data:new Uint32Array(q.getImageData(0,0,W,H).data.buffer)};scaled.set(source,stamp)
 }
 v.copy(o.position).applyMatrix4(proj)
 const X=Math.round(w/2+v.x*scale),Y=Math.round(h/2-v.y*scale),x0=X-Math.round(W*o.center.x)
 for(let y=-H;y<.18*scale;y++){
  if(Y+y<0||Y+y>=h)continue
  for(let x=Math.min(x0,X-Math.ceil(scale));x<Math.max(x0+W,X+scale);x++){
   if(x<0||x>=w)continue
   const k=x+(Y+y)*w
   if(depth[k]>v.z+.07)continue
   let z=color[k],f=Math.max(0,1-((x-X)/scale)**2-(y/(.18*scale))**2)*.57
   if(y<0&&x>=x0&&x<x0+W){
    const p=stamp.data[(y+H)*W+(flip?W-1-x+x0:x-x0)],alpha=(p>>>24)/255
    if(alpha>.32){depth[k]=v.z;color[k]=p|0xff000000;continue}
   }
   if(f)color[k]=0xff000000|((z&255)*(1-f))|((((z>>8)&255)*(1-f))<<8)|((((z>>16)&255)*(1-f))<<16)
  }
 }
}
let ctx=canvas.getContext('2d'),img,color,depth,w,h,cache,scale,proj=new T.Matrix4(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),rgb=new T.Color(),C=room?1880:3328,D=room?1440:1920,S=36
function draw(mesh){
let g=mesh.geometry,pts=g.attributes.position,col=g.attributes.color,idx=g.index
function point(p,i){p.fromBufferAttribute(pts,idx?idx.getX(i):i).applyMatrix4(mesh.matrixWorld).applyMatrix4(proj);p.x=w/2+p.x*scale;p.y=h/2-p.y*scale}
for(let i=0;i<(idx||pts).count;i+=3){point(a,i);point(b,i+1);point(c,i+2)
let ux=b.x-a.x,uy=b.y-a.y,vx=c.x-a.x,vy=c.y-a.y,det=ux*vy-uy*vx;if(det>=-.00001)continue
let x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),x1=Math.min(w-1,Math.floor(Math.max(a.x,b.x,c.x))),y0=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))),y1=Math.min(h-1,Math.floor(Math.max(a.y,b.y,c.y)))
if(col)rgb.fromBufferAttribute(col,i);else rgb.copy(mesh.material.color)
let first=rgb.getHex(),second=col?rgb.fromBufferAttribute(col,i+1).getHex():first,third=col?rgb.fromBufferAttribute(col,i+2).getHex():first
let R=first>>16,G=(first>>8)&255,B=first&255,dr=(second>>16)-R,dg=((second>>8)&255)-G,db=(second&255)-B,er=(third>>16)-R,eg=((third>>8)&255)-G,eb=(third&255)-B
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
let u=((x-a.x)*vy-(y-a.y)*vx)/det,f=((y-a.y)*ux-(x-a.x)*uy)/det;if(u<-.00001||f<-.00001||u+f>1.00001)continue
let z=a.z+u*(b.z-a.z)+f*(c.z-a.z),k=x+y*w;if(z>depth[k]){depth[k]=z;color[k]=0xff000000|((B+db*u+eb*f)<<16)|((G+dg*u+eg*f)<<8)|(R+dr*u+er*f)}
}}}
return(cam,actors,lights,dust,t)=>{
proj.copy(cam.matrixWorldInverse)
if(!cache){w=C;h=D;scale=S;color=new Uint32Array(w*h).fill(0xff402614);depth=new Float32Array(w*h).fill(-1000);let saved=proj.clone();proj.setPosition(0,0,0);draw(town);cache=[color,depth];proj.copy(saved)}
w=canvas.width;h=canvas.height;scale=w/(cam.right-cam.left)
if(!img||img.width!==w||img.height!==h){img=ctx.createImageData(w,h);color=new Uint32Array(img.data.buffer);depth=new Float32Array(w*h)}
let e=proj.elements,dx=C/2-S*e[12],dy=D/2+S*e[13],r=S/scale
for(let y=0;y<h;y++){let row=Math.max(0,Math.min(D-1,Math.floor(dy+(y-h/2)*r)))*C;for(let x=0;x<w;x++){let k=x+y*w,l=row+Math.max(0,Math.min(C-1,Math.floor(dx+(x-w/2)*r)));color[k]=cache[0][l];depth[k]=cache[1][l]+e[14]}}
actors.forEach(o=>{o.updateMatrixWorld();if(o.visible)o.isSprite?figure(o):o.traverse(draw)})
ctx.putImageData(img,0,0)
function screen(x,y,z){v.set(x,y,z).applyMatrix4(proj);return [w/2+v.x*scale,h/2-v.y*scale]}
ctx.globalCompositeOperation='lighter'
for(let [x,y,z,col,size] of lights){let [l,k]=screen(x,y,z),rad=size*scale*.43,g=ctx.createRadialGradient(l,k,0,l,k,rad);g.addColorStop(0,col===0x65ffed?'#18dfff64':'#ff96336a');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(l-rad,k-rad,rad*2,rad*2)}
ctx.fillStyle='#ffcb74';for(let [x,y,z] of dust){let [a,b]=screen(x,(y+t*.28)%4,z);ctx.fillRect(a,b,1.3,1.3)}
ctx.globalCompositeOperation='source-over'
}}
