// The same six-sided object is used in the inventory and the duel inspector.
export function relic3D(holder,art,back="./assets/carte/retro.webp"){
 const wrapper=document.createElement('div'),model=document.createElement('div')
 wrapper.style.cssText='position:relative;perspective:880px;touch-action:none;cursor:grab;user-select:none'
 model.style.cssText='position:relative;transform-style:preserve-3d;will-change:transform'
 art.before(wrapper);wrapper.append(model);model.append(art)
 art.draggable=false
 Object.assign(art.style,{transform:'translateZ(4px)',backfaceVisibility:'hidden',borderRadius:'3%',pointerEvents:'none'})
 const rear=document.createElement('div')
 rear.style.cssText='position:absolute;inset:0;background:#221523 url("'+back+'") center/100% 100%;transform:rotateY(180deg) translateZ(4px);backface-visibility:hidden;border-radius:3%'
 model.append(rear)
 for(const vertical of [true,false])for(const side of [0,1]){
  const edge=document.createElement('div')
  const t=vertical?'height:96%;width:8px;top:2%;left:'+side*100+'%;transform:translateX(-50%) rotateY(90deg)':'width:96%;height:8px;left:2%;top:'+side*100+'%;transform:translateY(-50%) rotateX(90deg)'
  edge.style.cssText='position:absolute;'+t+';background:linear-gradient('+(vertical?90:0)+'deg,#fbd68b,#78512d 26%,#302135 48%,#ac7840 73%,#ffe8ae)'
  model.append(edge)
 }
 const rim=document.createElement('div')
 rim.style.cssText='position:absolute;inset:0;box-shadow:inset 0 0 0 2px #e6b560,inset 0 0 0 4px #382437;backface-visibility:hidden;transform:translateZ(5px);border-radius:3%;pointer-events:none'
 model.append(rim)
 const ink=holder.querySelector('.imprint')
 if(ink){model.append(ink);ink.style.transform='translateZ(5px)';ink.style.backfaceVisibility='hidden'}
 let yaw=-12,pitch=4,start
 function paint(){
  model.style.transform='rotateX('+pitch+'deg) rotateY('+yaw+'deg)'
  const t=50+Math.sin(yaw*Math.PI/180)*63
  rim.style.background='linear-gradient(112deg,transparent '+(t-21)+'%,#ffebc72e '+t+'%,transparent '+(t+18)+'%)'
 }
 wrapper.tabIndex=0;wrapper.role='group';wrapper.ariaLabel='Modello della carta. Trascina per ruotare, doppio tocco per raddrizzare.'
 wrapper.onpointerdown=e=>{e.preventDefault();e.stopPropagation();wrapper.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,yaw,pitch];model.style.transition='none'}
 wrapper.onpointermove=e=>{if(!start)return;yaw=start[2]+(e.clientX-start[0])*210/wrapper.offsetWidth;pitch=Math.max(-48,Math.min(48,start[3]-(e.clientY-start[1])*.45));paint()}
 wrapper.onlostpointercapture=()=>{start=null;model.style.transition='transform .25s ease';yaw=Math.round(yaw/180)*180;pitch=0;paint()}
 wrapper.ondblclick=()=>{yaw=pitch=0;paint()}
 wrapper.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){yaw+=e.key==='ArrowRight'?30:-30;paint();e.preventDefault()}}
 paint()
}
