import * as T from './three.mjs'
import {materialTile} from './materials.mjs'
import {kinds} from './finiture.mjs'
const tileCache=new WeakMap()
const lookup=Uint8Array.from({length:4097},(_,i)=>Math.round(255*(i/4096<=.0031308?12.92*i/4096:1.055*(i/4096)**(1/2.4)-.055)))
function srgb(v){return lookup[Math.max(0,Math.min(4096,Math.round(v*4096)))]}
function byte(v){return Math.max(0,Math.min(255,v))|0}
function sampleSource(source){
 if(!source)return null
 if(tileCache.has(source))return tileCache.get(source)
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0,128,128)
 const raw=ctx.getImageData(0,0,128,128).data,mean=[0,0,0]
 for(let i=0;i<raw.length;i+=4)for(let k=0;k<3;k++)mean[k]+=raw[i+k]/16384
 const ar=new Float32Array(128*128*3)
 for(let i=0,j=0;i<raw.length;i+=4)for(let k=0;k<3;k++)ar[j++]=Math.pow(Math.max(.04,raw[i+k]/Math.max(1,mean[k])),.92)
 const result={ar,mean};tileCache.set(source,result);return result
}
function mirrored(x){const i=Math.floor(x);return (i&1)?1-(x-i):x-i}
function tileOffset(u,v){return 3*(Math.min(127,(mirrored(u)*128)|0)+128*Math.min(127,(mirrored(v)*128)|0))}
function contacts(shades){
 // Soft ground contact from the actual collision footprints; no whole-screen darkening.
 const size=320,step=.32,half=size/2,ar=new Float32Array(size*size)
 for(let [x,y,z,ww,dd] of shades){
  let a=ww*.5,b=dd*.5,max=.9
  for(let i=Math.max(0,Math.floor((x-a-max)/step+half));i<Math.min(size,Math.ceil((x+a+max)/step+half));i++)
  for(let j=Math.max(0,Math.floor((z-b-max)/step+half));j<Math.min(size,Math.ceil((z+b+max)/step+half));j++){
   const dx=Math.max(0,Math.abs((i-half)*step-x)-a),dz=Math.max(0,Math.abs((j-half)*step-z)-b)
   const f=.28*Math.max(0,1-Math.hypot(dx,dz)/max)**1.6
   ar[i+j*size]=Math.max(ar[i+j*size],f)
  }
 }
 return (x,z)=>{let i=Math.floor(x/step+half),j=Math.floor(z/step+half);return i>=0&&i<size&&j>=0&&j<size?1-ar[i+j*size]:1}
}
export function software(canvas,town,room=false,shades=[]){
 const scaled=new Map(),sampleTiles=kinds.map(kind=>kind?sampleSource(materialTile(kind)):null),contact=contacts(shades)
 const ctx=canvas.getContext('2d'),proj=new T.Matrix4(),v=new T.Vector3(),normalMatrix=new T.Matrix3(),worldProjection=new T.Matrix4()
 let img,color,depth,w,h,cache,scale,C=room?1880:3328,D=room?1440:1920,S=36,baking=false,renderLights=[]
 const geometryCache=new WeakMap(),lightDirection=new T.Vector3(-.6,.8,.36).normalize()
 function figure(o){
  const source=o.material.map?.image;if(!source)return
  const flip=o.material.map.repeat.x<0,W=Math.max(1,Math.round(scale*Math.abs(o.scale.x))),H=Math.max(1,Math.round(scale*o.scale.y))
  let stamp=scaled.get(source)
  if(!stamp||stamp.W!==W||stamp.H!==H){
   const c=document.createElement('canvas');c.width=W;c.height=H
   const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(source,0,0,W,H)
   stamp={W,H,data:new Uint32Array(q.getImageData(0,0,W,H).data.buffer)};scaled.set(source,stamp)
  }
  v.copy(o.position).applyMatrix4(proj)
  const X=Math.round(w/2+v.x*scale),Y=Math.round(h/2-v.y*scale),x0=X-Math.round(W*o.center.x)
  if(X+W<0||X-W>w||Y+20<0||Y-H>h)return
  for(let y=-H;y<.18*scale;y++){
   if(Y+y<0||Y+y>=h)continue
   for(let x=Math.min(x0,X-Math.ceil(scale));x<Math.max(x0+W,X+scale);x++){
    if(x<0||x>=w)continue
    const k=x+(Y+y)*w
    if(depth[k]>v.z+.07)continue
    let z=color[k],f=Math.max(0,1-((x-X)/scale)**2-(y/(.18*scale))**2)*.44
    if(y<0&&x>=x0&&x<x0+W){
     const p=stamp.data[(y+H)*W+(flip?W-1-x+x0:x-x0)],alpha=(p>>>24)/255
     if(alpha>.32){
      if(alpha>.72){depth[k]=v.z;color[k]=p|0xff000000}
      else color[k]=0xff000000|byte((p&255)*alpha+(z&255)*(1-alpha))|(byte(((p>>8)&255)*alpha+((z>>8)&255)*(1-alpha))<<8)|(byte(((p>>16)&255)*alpha+((z>>16)&255)*(1-alpha))<<16)
      continue
     }
    }
    if(f)color[k]=0xff000000|((z&255)*(1-f))|((((z>>8)&255)*(1-f))<<8)|((((z>>16)&255)*(1-f))<<16)
   }
  }
 }
 function shadow(root){
  if(!root.userData.contactShadow)return
  v.copy(root.position);v.y=.09;v.applyMatrix4(proj)
  let x0=w/2+v.x*scale,y0=h/2-v.y*scale,rx=scale*root.userData.contactShadow,ry=rx*.55
  for(let y=Math.max(0,Math.floor(y0-ry));y<Math.min(h,Math.ceil(y0+ry));y++)
  for(let x=Math.max(0,Math.floor(x0-rx));x<Math.min(w,Math.ceil(x0+rx));x++){
   let k=x+y*w;if(depth[k]>v.z+.19)continue
   let f=1-.48*Math.max(0,1-((x-x0)/rx)**2-((y-y0)/ry)**2)**1.3,z=color[k]
   color[k]=0xff000000|byte((z&255)*f)|(byte(((z>>8)&255)*f)<<8)|(byte(((z>>16)&255)*f)<<16)
  }
 }
 function draw(mesh){
  if(!mesh.isMesh||!mesh.geometry||!mesh.visible)return
  const g=mesh.geometry,pts=g.attributes.position,col=g.attributes.color,idx=g.index,uv=g.attributes.uv,finish=g.attributes.finish,norm=g.attributes.normal
  const mat=Array.isArray(mesh.material)?mesh.material[0]:mesh.material
  if(!pts||!mat||!mat.visible)return
  let row=geometryCache.get(g)
  if(!row||row.vertices.length!==pts.count*6){row={vertices:new Float32Array(pts.count*6)};geometryCache.set(g,row)}
  const data=row.vertices,m=worldProjection.multiplyMatrices(proj,mesh.matrixWorld).elements,wx=mesh.matrixWorld.elements
  normalMatrix.getNormalMatrix(mesh.matrixWorld);const nm=normalMatrix.elements
  const n=lightDirection,constant=mat.color||new T.Color(0xffffff),emissive=mat.emissiveIntensity||0
  const normalLighting=!baking&&norm&&!mat.isMeshBasicMaterial
  const actorTile=!baking?sampleSource(mat.userData.tileImage):null
  for(let i=0,j=0;i<pts.count;i++,j+=6){
   let x=pts.getX(i),y=pts.getY(i),z=pts.getZ(i)
   data[j]=w*.5+(m[0]*x+m[4]*y+m[8]*z+m[12])*scale
   data[j+1]=h*.5-(m[1]*x+m[5]*y+m[9]*z+m[13])*scale
   data[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
   let rr=col?col.getX(i):constant.r,gg=col?col.getY(i):constant.g,bb=col?col.getZ(i):constant.b
   if(normalLighting){
    let u=norm.getX(i),v=norm.getY(i),k=norm.getZ(i),nx=nm[0]*u+nm[3]*v+nm[6]*k,ny=nm[1]*u+nm[4]*v+nm[7]*k,nz=nm[2]*u+nm[5]*v+nm[8]*k
    let l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l
    const d=.47+.61*Math.max(0,nx*n.x+ny*n.y+nz*n.z),e=mat.emissive
    rr=rr*d+(e?.r||0)*emissive*.32;gg=gg*d+(e?.g||0)*emissive*.32;bb=bb*d+(e?.b||0)*emissive*.32
    if(mat.metalness>.45){const f=Math.max(0,.35*nx+.61*ny+.71*nz)**12;rr+=f*.26;gg+=f*.22;bb+=f*.16}
    let X=wx[0]*x+wx[4]*y+wx[8]*z+wx[12],Y=wx[1]*x+wx[5]*y+wx[9]*z+wx[13],Z=wx[2]*x+wx[6]*y+wx[10]*z+wx[14]
    for(const [a,b,c,color,r] of renderLights){let dx=a-X,dy=b-Y,dz=c-Z,dist=Math.hypot(dx,dy,dz);if(dist<r){let f=(1-dist/r)**2*Math.max(0,(nx*dx+ny*dy+nz*dz)/(dist+.001));rr+=f*(color===0x65ffed?.01:.31);gg+=f*(color===0x65ffed?.22:.12);bb+=f*(color===0x65ffed?.28:.025)}}
   }
   data[j+3]=srgb(rr);data[j+4]=srgb(gg);data[j+5]=srgb(bb)
  }
  const count=idx?idx.count:pts.count,two=mat.side===T.DoubleSide
  for(let i=0;i<count;i+=3){
   const ai=idx?idx.getX(i):i,bi=idx?idx.getX(i+1):i+1,ci=idx?idx.getX(i+2):i+2,a=ai*6,b=bi*6,c=ci*6
   const ax=data[a],ay=data[a+1],az=data[a+2],bx=data[b],by=data[b+1],bz=data[b+2],cx=data[c],cy=data[c+1],cz=data[c+2]
   const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx
   if(Math.abs(det)<.00001||(!two&&det>0))continue
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)))
   if(x1<x0||y1<y0)continue
   const R=data[a+3],G=data[a+4],B=data[a+5],dr=data[b+3]-R,dg=data[b+4]-G,db=data[b+5]-B,er=data[c+3]-R,eg=data[c+4]-G,eb=data[c+5]-B
   const kind=finish?finish.getX(ai):6,tile=baking?sampleTiles[kind]:actorTile
   const ua=uv?uv.getX(ai):0,va=uv?uv.getY(ai):0,du=uv?uv.getX(bi)-ua:0,dv=uv?uv.getY(bi)-va:0,eu=uv?uv.getX(ci)-ua:0,ev=uv?uv.getY(ci)-va:0
   const ground=baking&&(kind===3||kind===8),X=ground?pts.getX(ai):0,Z=ground?pts.getZ(ai):0,dx=ground?pts.getX(bi)-X:0,dz=ground?pts.getZ(bi)-Z:0,ex=ground?pts.getX(ci)-X:0,ez=ground?pts.getZ(ci)-Z:0
   const ao=ground?contact(X+(dx+ex)/3,Z+(dz+ez)/3):1
   const inv=1/det
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    let u=((x-ax)*vy-(y-ay)*vx)*inv,f=((y-ay)*ux-(x-ax)*uy)*inv
    if(u<-.00001||f<-.00001||u+f>1.00001)continue
    let z=az+u*(bz-az)+f*(cz-az),k=x+y*w;if(z<=depth[k])continue
    let r=(R+dr*u+er*f)*ao,g=(G+dg*u+eg*f)*ao,b=(B+db*u+eb*f)*ao
    if(mat.userData.textureDirect&&tile){r*=Math.max(46,tile.mean[0])/255;g*=Math.max(49,tile.mean[1])/255;b*=Math.max(53,tile.mean[2])/255}
    if(mat.userData.characterFabric){r*=.42;g*=.43;b*=.45}
    if(tile){let q=tileOffset(ua+du*u+eu*f,va+dv*u+ev*f);if(baking){r*=tile.ar[q];g*=tile.ar[q+1];b*=tile.ar[q+2]}else{
     const strength=mat.userData.characterFabric?.14:.43
     const factor=1+strength*Math.max(-.8,Math.min(.9,tile.ar[q+1]-1))
     r*=factor;g*=factor;b*=factor
    }}
    depth[k]=z;color[k]=0xff000000|(byte(b)<<16)|(byte(g)<<8)|byte(r)
   }
  }
 }
 function frame(cam,actors,lights,dust,t){
  const start=performance.now();proj.copy(cam.matrixWorldInverse)
  if(!cache){
   w=C;h=D;scale=S;color=new Uint32Array(w*h).fill(0xff211d1a);depth=new Float32Array(w*h).fill(-1000)
   let saved=proj.clone();proj.setPosition(0,0,0);baking=true;town.updateMatrixWorld(true);draw(town);baking=false
   cache=[color,depth];proj.copy(saved);geometryCache.delete(town.geometry);canvas.dataset.bakeMs=String(Math.round(performance.now()-start))
  }
  w=canvas.width;h=canvas.height;scale=w/(cam.right-cam.left)
  if(!img||img.width!==w||img.height!==h){img=ctx.createImageData(w,h);color=new Uint32Array(img.data.buffer);depth=new Float32Array(w*h)}
  let e=proj.elements,dx=C/2-S*e[12],dy=D/2+S*e[13],r=S/scale
  for(let y=0;y<h;y++){let row=Math.max(0,Math.min(D-1,Math.floor(dy+(y-h/2)*r)))*C;for(let x=0;x<w;x++){let k=x+y*w,l=row+Math.max(0,Math.min(C-1,Math.floor(dx+(x-w/2)*r)));color[k]=cache[0][l];depth[k]=cache[1][l]+e[14]}}
  renderLights=lights.filter(([x,y,z])=>Math.hypot(x-cam.position.x,z-cam.position.z)<31).slice(0,16)
  for(const o of actors){if(!o?.visible)continue;o.updateMatrixWorld(true);shadow(o);if(o.isSprite)figure(o);else o.traverseVisible(draw)}
  ctx.putImageData(img,0,0)
  function screen(x,y,z){v.set(x,y,z).applyMatrix4(proj);return [w/2+v.x*scale,h/2-v.y*scale,v.z]}
  ctx.globalCompositeOperation='screen'
  for(let [x,y,z,col,size] of lights){
   let [l,k,d]=screen(x,y,z),i=Math.round(l),j=Math.round(k)
   if(i<0||j<0||i>=w||j>=h||depth[i+j*w]>d+.52)continue
   let rad=Math.max(4,size*scale*.28),g=ctx.createRadialGradient(l,k,0,l,k,rad);g.addColorStop(0,col===0x65ffed?'#8dccbf3d':'#e9b46b47');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(l-rad,k-rad,rad*2,rad*2)
  }
  ctx.globalCompositeOperation='source-over'
  canvas.dataset.renderer='software-texture';canvas.dataset.frameMs=String(Math.round(performance.now()-start))
 }
 frame.occluded=(x,y,z)=>{
  if(!depth)return false
  v.set(x,y,z).applyMatrix4(proj)
  let X=Math.round(w/2+v.x*scale),Y=Math.round(h/2-v.y*scale)
  return X>=0&&Y>=0&&X<w&&Y<h&&depth[X+Y*w]>v.z+.16
 }
 return frame
}
