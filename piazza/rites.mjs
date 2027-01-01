import * as T from './three.mjs';
const clamp=T.MathUtils.clamp;
export function stride(f,t,H){
 const p=f.root.position,y=f.root.rotation.y,s=f.root.scale.x;
 const a=f.walk??={p:p.clone(),y,t,phase:0,speed:0,turn:0};
 const dt=clamp(t-a.t,.001,.1),dist=p.distanceTo(a.p),step=dist<1.6?dist:0;
 a.speed+=(Math.min(1,step/dt/4.5)-a.speed)*(1-Math.exp(-14*dt));
 a.turn+=(clamp(Math.sin(y-a.y)/dt,-5,5)-a.turn)*(1-Math.exp(-9*dt));
 a.phase+=step*Math.PI/1.03;a.p.copy(p);a.y=y;a.t=t;
 const v=a.speed,c=Math.cos(y),sn=Math.sin(y);
 f.body.position.y=-.065+.012*Math.sin(2*t)+v*(.026*Math.cos(2*a.phase)-.024);
 f.body.rotation.z=-.024*a.turn*v+.026*v*Math.sin(a.phase);
 for(let i=0;i<2;i++){
 const phase=a.phase+i*Math.PI,side=(i?1:-1)*.096,z=.375*v*Math.asin(Math.sin(phase))*2/Math.PI;
 const ground=(H(p.x+s*(side*c+z*sn),p.z+s*(z*c-side*sn))-p.y)/s;
 const down=.847+f.body.position.y-ground-.225*v*Math.max(0,-Math.cos(phase));
 const l=clamp(Math.hypot(z,down),.19,.7799),bend=Math.acos(l/.78);
 const {leg,shin}=f.legs[i];leg.rotation.x=Math.atan2(-z,down)+bend;shin.rotation.x=-2*bend;
 if(f.arms){f.arms[i].shoulder.rotation.x=.52*v*Math.sin(phase);f.arms[i].fore.rotation.x=.18+.31*v;}
 }
 return a;
}
// Damped connected strips, pinned at the shoulders. Both LODs share their motion.
export function mantle(parts){
 const nodes=Array.from({length:13},()=>({x:0,z:0,vx:0,vz:0}));let last=0;
 return (t,m,turn=0)=>{
 let dt=clamp(t-last,0,.1);last=t;
 while(dt>0){const h=Math.min(.012,dt);dt-=h;
 for(let j=12;j>0;j--){let a=nodes[j],b=nodes[j-1],k=nodes[j+1]||a,u=j/12;
 for(let axis of ['x','z']){let vel='v'+axis,force=axis==='x'?turn*2.9+2*Math.sin(t*2.4-u*4):m*17+2.6*Math.sin(t*4-u*5);
 a[vel]+=h*(force*u*u-56*a[axis]-10*a[vel]+180*(b[axis]+k[axis]-2*a[axis]));a[axis]+=h*a[vel];}
 }}
 for(let [g,base] of parts){let attr=g.attributes.position;for(let i=0;i<attr.count;i++){
 let x=base[3*i],y=base[3*i+1],z=base[3*i+2],u=clamp((1.48-y)/1.32,0,.9999)*12,j=Math.floor(u),f=u-j;
 let dx=T.MathUtils.lerp(nodes[j].x,nodes[j+1].x,f),dz=T.MathUtils.lerp(nodes[j].z,nodes[j+1].z,f)*clamp(.52+z*2,.1,1);
 attr.setXYZ(i,x+dx,y+.4*(dx*dx+dz*dz),z+dz);
 }attr.needsUpdate=true;}
 };
}
