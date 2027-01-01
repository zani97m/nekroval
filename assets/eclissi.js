export function menu(screen,autoplay){
 screen.classList.add('eclipse')
 const card=screen.querySelector('.title-card')
 const replay=document.createElement('button')
 replay.className='replay'
 replay.textContent='▷  Guarda il prologo'
 card.append(replay)
 const version=document.createElement('small');version.textContent='Vespro · 7.1';version.style.cssText='display:block;color:#d4be98;text-align:center;font-size:12px';card.append(version)
 function play(){
   if(screen.querySelector('video'))return
   const scene=document.createElement('div')
   scene.className='film'
   scene.innerHTML='<video muted playsinline preload="auto" aria-label="L’eclissi sopra la Radura"></video><p></p><button>Salta  ›</button>'
   const video=scene.querySelector('video'),line=scene.querySelector('p')
   screen.append(scene)
   const finish=()=>{
     clearTimeout(limit)
     video.pause()
     scene.remove()
     card.inert=false
   }
   const limit=setTimeout(finish,13500)
   scene.querySelector('button').onclick=finish
   scene.onkeydown=e=>{if(e.key==='Escape')finish()}
   video.muted=true
   video.onended=finish
   video.onerror=()=>{finish();replay.hidden=true}
   video.onplaying=()=>{
     if(!scene.isConnected)return
     card.inert=true
     scene.classList.add('rolling')
     scene.querySelector('button').focus({preventScroll:true})
   }
   video.ontimeupdate=()=>{
     const t=video.currentTime
     line.textContent=t<.4?'':t<3.65?'Nella notte dell’eclissi, il tuo nome svanì.':t<7.5?'Quattro spiriti lo ricordano ancora.':''
   }
   video.src='./mappa/prologo.mp4'
   video.play().catch(finish)
 }
 replay.onclick=play
 if(autoplay&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData)play()
}
