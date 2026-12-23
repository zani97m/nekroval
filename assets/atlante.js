// Occupancy is sampled from the same foot collision test used by movement.
const step=16
let grid, trail=[], destination, last
export function route(zone,player,goal,stand){
  const w=Math.ceil(zone.worldW/step), h=Math.ceil(zone.worldH/step)
  const point=id=>({x:(id%w)*step,y:Math.floor(id/w)*step})
  if(!grid){
    const fixed={...zone,npcs:[]}
    grid=Uint8Array.from({length:w*h},(_,id)=>{
      const {x,y}=point(id)
      return stand(fixed,x,y)?1:0
    })
  }
  const pass=grid.slice()
  for(const npc of zone.npcs){
    const center=Math.round(npc.y/step)*w+Math.round(npc.x/step)
    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
      const n=center+i*w+j,pt=point(n)
      if(Math.hypot(npc.x-pt.x,npc.y-pt.y)<36)pass[n]=0
    }
  }
  const prev=new Int32Array(grid.length).fill(-1), queue=[]
  let distance=Infinity,start=-1
  for(let id=0;id<grid.length;id++)if(pass[id]){
    const {x,y}=point(id),d=(x-player.x)**2+(y-player.y)**2
    if(d<distance){start=id;distance=d}
  }
  if(start<0)return []
  queue.push(start);prev[start]=start
  for(let i=0;i<queue.length;i++){
    let id=queue[i]
    const {x,y}=point(id)
    if(Math.hypot(x-goal.x,y-goal.y)<24){
      const path=[]
      for(;id!==start;id=prev[id])path.push(point(id))
      return path.reverse()
    }
    for(const n of [id-1,id+1,id+w,id-w])if(pass[n]&&prev[n]===-1){
      prev[n]=id;queue.push(n)
    }
  }
  return []
}
export function clearPath(){destination=null;trail=[];last=null}
export function drawPath(ctx,zone,player,time,stand){
  if(!destination)return
  if(Math.hypot(destination.x-player.x,destination.y-player.y)<28){clearPath();return}
  if(!last||Math.hypot(player.x-last.x,player.y-last.y)>30||time-last.time>550){
    trail=route(zone,player,destination,stand)
    last={time,x:player.x,y:player.y}
  }
  ctx.save()
  ctx.shadowColor='#172034';ctx.shadowBlur=5
  for(let i=0;i<trail.length;i+=2){
    const {x,y}=trail[i],r=3+Math.sin(time*.005-i*.5)
    ctx.fillStyle='#ffdf8a';ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  ctx.restore()
}
export function atlas(zone,doors,player,bg,onClose,panorama,onZoom){
  const modal=document.createElement('dialog')
  modal.id='atlas'
  modal.innerHTML='<div class="chart"><img alt="Radura dell’Alba"><i></i></div><aside><header>RADURA DELL’ALBA</header><small>Scegli dove andare</small><nav></nav><footer><button class="zoom"></button><button>Rimuovi guida</button><button>Chiudi</button></footer></aside>'
  modal.querySelector('img').src=bg.src
  const chart=modal.querySelector('.chart')
  function locate(el,pt){
    el.style.left=pt.x*100/zone.worldW+'%';el.style.top=pt.y*100/zone.worldH+'%'
  }
  locate(chart.querySelector('i'),player)
  const places=[...doors,...zone.inspectables.filter(o=>['rad_molo','rad_memoria','insp_rad_fontana'].includes(o.id)),...zone.exits]
  places.forEach((place,i)=>{
    const label=({rad_molo:'Molo',rad_memoria:'Giardino',insp_rad_fontana:'Fontana',to_via:'Via del Pellegrino'})[place.id]||place.label
    const pin=document.createElement('button'),entry=document.createElement('button')
    pin.textContent=i+1;pin.ariaLabel=label;entry.textContent=(i+1)+' · '+label
    locate(pin,place)
    entry.onclick=pin.onclick=()=>{clearPath();destination=place;modal.close()}
    chart.append(pin);modal.querySelector('nav').append(entry)
  })
  const zoom=modal.querySelector('.zoom')
  zoom.textContent=panorama?'Vista normale':'Vista ampia'
  zoom.onclick=()=>{onZoom();modal.close()}
  modal.querySelector('footer button:nth-child(2)').onclick=()=>{clearPath();modal.close()}
  modal.querySelector('footer button:last-child').onclick=()=>modal.close()
  modal.onclose=()=>{modal.remove();onClose()}
  document.body.append(modal);modal.showModal()
}
