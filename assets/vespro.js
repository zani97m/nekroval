// Coordinate della piazza in pixel del fondale 1920 × 1080.
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const emblems = {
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
