// Coordinate della piazza in pixel del fondale 1920 × 1080.
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const emblems = {
  archivio:'M-8 -9H6V7H-8ZM-4 -5H3M-4 -1H3M-4 3H0M-10 10H9V-6',
  serra:'M-6 10Q-3 -2 8 -9M-4 5Q-13 -6 9 -10Q11 6 -4 5Z',
  accademia:'M0 7Q-5 3 -11 4V-7Q-5 -8 0 -4Q5 -8 11 -7V4Q5 3 0 7V-4',
  santuario:'M0 -12L3 -3L10 0L3 3L0 12L-3 3L-10 0L-3 -3Z',
  forgia:'M-10 -7H4L11 -2L5 0H-10ZM-3 0V10H1V0',
  locanda:'M-8 -8H6L4 8H-6ZM6 -5C14 -6 13 4 5 4M-2 -4V5M2 -4V5'
}
const signs=Object.fromEntries(Object.entries(emblems).map(([id,path])=>[id,new Path2D(path)]))
const frame=new Path2D('M-16 10V-6Q-14 -14 0 -20Q14 -14 16 -6V10L0 19Z')
export function seal(ctx,id,x,y,time,near){
  ctx.save()
  ctx.translate(x,y)
  ctx.fillStyle=near?'#66243e':'#171427'
  ctx.strokeStyle=near?'#ffe9a8':'#be914d'
  ctx.lineWidth=1.6
  ctx.shadowColor='#080819';ctx.shadowBlur=4
  ctx.fill(frame);ctx.stroke(frame)
  ctx.strokeStyle='#ffdf94';ctx.stroke(signs[id])
  if(near){
    ctx.globalAlpha=reduced.matches?.6:.6+.25*Math.sin(time*.004)
    ctx.scale(1.16,1.16);ctx.stroke(frame)
  }
  ctx.restore()
}
// Ombre proiettate dai bracieri e luce filtrata dalle finestre ogivali.
export function cloister(g,time){
  const t=reduced.matches?0:time*.001
  g.save()
  for(const x of [946,1069]){
    const side=x<1000?-1:1
    g.fillStyle='#07071788'
    g.beginPath();g.moveTo(x-11,448);g.lineTo(x+11,448)
    g.lineTo(x+side*31+8,476);g.lineTo(x+side*31-8,476);g.fill()
  }
  g.globalCompositeOperation='screen'
  for(const x of [820,910,1020,1130,1220]){
    const h=x===1020?143:91
    const light=g.createLinearGradient(0,444,0,444+h)
    light.addColorStop(0,'#ef98453a');light.addColorStop(1,'#e9884200')
    g.fillStyle=light
    for(const s of [-1,1]){
      g.beginPath();g.moveTo(x+s*2,444);g.lineTo(x+s*12,444)
      g.lineTo(x+s*39,444+h);g.lineTo(x+s*4,444+h);g.fill()
    }
    for(let i=0;i<8;i++){
      const a=(i*.618+t*.13+x)%1
      g.globalAlpha=Math.sin(a*Math.PI)*.82
      g.fillStyle='#ffce7e';g.fillRect(x+Math.sin(i*12.3+t+x)*18,477-a*94,1.6,2)
    }
    g.globalAlpha=1
  }
  g.restore()
}

function moths(g,x,y,t,n){
  g.save()
  g.globalCompositeOperation='screen'
  for(let i=0;i<n;i++){
    const a=2.4*i+t*(.4+i*.04)
    const u=x+Math.sin(a)*87,v=y+26*Math.cos(a*1.7)
    const wing=1+3*Math.abs(Math.sin(t*8+i))
    g.fillStyle='#98edffcc'
    g.fillRect(u-wing,v-2,wing*2,2);g.fillRect(u-1,v,2,2)
  }
  g.restore()
}
let hedge
function planter(g,x,y){
  if(!hedge){
    hedge=document.createElement('canvas')
    hedge.width=176;hedge.height=110
    const c=hedge.getContext('2d')
    for(let i=0;i<32;i++){
      const u=7+i*5,h=30+22*Math.sin(i*17)+12*Math.cos(i)
      c.fillStyle='#181326';c.fillRect(u,85-h,2,h)
      for(let j=0;j<7;j++){
        const side=j%2?1:-1,v=84-j*h/7
        c.fillStyle=['#203443','#235047','#51846d'][j%3]
        c.fillRect(u+side*4-4,v,8,4);c.fillRect(u+side*7-2,v-2,4,3)
      }
      if(i%3)continue
      c.fillStyle='#643365';c.fillRect(u-4,83-h,9,7)
      c.fillStyle='#ce89c2';c.fillRect(u-2,82-h,4,4)
      c.fillStyle='#ffe2ad';c.fillRect(u,85-h,2,2)
    }
    for(const [dy,h,col] of [[85,24,'#131322'],[85,3,'#a88561'],[89,15,'#443440'],[100,4,'#291e2c']]){
      c.fillStyle=col;c.fillRect(2,dy,172,h)
    }
    for(let i=10;i<170;i+=24){c.fillStyle='#746051';c.fillRect(i,89,2,15)}
  }
  g.drawImage(hedge,x-88,y-110)
}
export function gardens(g,time,bloom){
  const t=reduced.matches?0:time/1000
  g.save()
  for(const [x,y] of [[460,437],[796,433],[1285,435],[1631,420],[1078,914],[1806,913]]){
    g.save();g.translate(x,y);g.scale(.61,.61);planter(g,0,0);g.restore()
  }
  // Onde successive nella vasca e una breve scia verso il vicolo sud.
  for(let j=0;j<3;j++){
    const a=(t*.55+j/3)%1
    g.strokeStyle='rgba(157,233,255,'+.65*(1-a)+')'
    g.beginPath();g.ellipse(771,667,5+46*a,2+14*a,0,0,Math.PI*2);g.stroke()
  }
  if(bloom||t%24<7)moths(g,772,623,t,bloom?10:4)
  if(t%24<7)for(let i=0;i<5;i++){
    const q=(t%24)/7-i*.044
    if(q>0)moths(g,799+Math.max(0,q-.48)*795,690+Math.min(q,.48)*548,t+i,1)
  }
  g.restore()
}
export function interiorLight(g,room,time,bloom){
  const t=reduced.matches?0:time/1000
  const hue={archivio:'#507bd0',serra:'#49cb9c',santuario:'#976ad6',accademia:'#97bedf',forgia:'#ff5d21',locanda:'#ffad52'}[room]
  g.save()
  const x=room==='forgia'?310:640,y=room==='locanda'?220:300
  const light=g.createRadialGradient(x,y,1,x,y,410)
  light.addColorStop(0,hue+'42');light.addColorStop(1,hue+'00')
  g.fillStyle=light;g.fillRect(0,0,1280,720)
  if(room==='serra'){
    for(const x of [400,880]){planter(g,x,385);planter(g,x,350)}
    moths(g,640,274,t,bloom?14:3)
  }else if(room==='archivio'){
    g.strokeStyle='#c1cfff6b'
    for(const r of [78,84,119]){g.beginPath();g.ellipse(640,412,r,r*.49,0,0,7);g.stroke()}
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8+t*.09
      g.beginPath();g.moveTo(640+Math.cos(a)*116,412+Math.sin(a)*57)
      g.lineTo(640+Math.cos(a)*(i%4?98:22),412+Math.sin(a)*(i%4?48:11));g.stroke()
    }
  }else{
    for(let i=0;i<28;i++){
      const v=(i*.618+t*(room==='forgia'?.39:.12))%1
      g.fillStyle=hue;g.globalAlpha=Math.sin(v*Math.PI)*.74
      g.fillRect(x+Math.sin(7*i+t*.5)*(room==='forgia'?93:215),y+60-157*v,2,3)
    }
  }
  g.restore()
}
