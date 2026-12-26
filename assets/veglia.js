const lesson=[
 ['La prima sfida','Porta a zero i Punti Vita del rivale. Evoca un mostro in Assalto per attaccare o in Guardia per difenderti. Nel primo duello ti mostrerò i comandi.'],
 ['Solvyr · Mostro','Ha 1100 di attacco e 800 di difesa. Quando lo richiami, puoi cercare un mostro LUCE tra le prime tre carte del mazzo.','solvyr'],
 ['Bagliore dell’Alba · Arcano','Protegge un tuo mostro LUCE dalla distruzione in battaglia per questo turno. Senza un bersaglio LUCE, conserva la carta.','bagliore_dellalba'],
 ['Valanga · Insidia','Preparala coperta. Quando il rivale evoca un mostro, puoi spendere un Cristallo per metterlo in Guardia coperta.','valanga']
]
const memories={
 drago:'Una scaglia incandescente brilla tra le sue zampe. Ricordi di averlo protetto dalle fiamme della torre. Ora è lui a farti scudo.',
 lupo:'Ti riconosce dall’odore del mantello. È stato lui a trascinarti fuori dal bosco. Forse sa ritrovare il sentiero.',
 corvo:'Lascia cadere un frammento di carta con la tua firma. Ha visto chi ha strappato la pagina dal registro.',
 demone:'Ti offre una brace che non si spegne. Nella fiamma rivedi la notte in cui avete chiuso il varco insieme.'
}
export function introduction(name,spirits,choose){
 const pages=[
   ['Novizio delle Veglie',name+'… Hai aperto gli occhi. Ti ho trovato accanto alla fontana, con una pagina stretta nel pugno.'],
   [name,'Come fai a conoscere il mio nome? Io non ricordo nemmeno come ho fatto ad arrivare qui.'],
   ['Novizio delle Veglie','L’ho letto sulla pagina. Poi l’inchiostro è svanito. A Nekrovahl, quando nessuno ricorda più il tuo nome, svanisci anche tu.'],
   ['Novizio delle Veglie','Questi quattro spiriti ti ricordano. Un patto terrà vivo il tuo nome. Prima, lascia che ti mostri come difenderlo con le carte.'],
   ...lesson
 ]
 const replay=!spirits.length
 const root=document.createElement('section')
 root.id='veglia'
 root.innerHTML='<button class="skip">Vai al patto</button><div class="summons"></div><article><img hidden alt=""><div aria-live="polite"><strong></strong><p></p></div><footer><button class="prev">Indietro</button><button class="next">Avanti</button></footer></article>'
 document.body.append(root)
 if(replay){root.classList.add("review");root.querySelector(".skip").textContent="Chiudi"}
 const find=q=>root.querySelector(q),next=find('.next'),prev=find('.prev'),skip=find('.skip'),art=find('img')
 let index=0,selected
 function show(){
   const picking=index===pages.length
   const [title,line,file]=pages[index]||[selected?.nome||'Il patto delle Veglie',selected?memories[selected.id]:'Tocca uno spirito nella piazza per scoprire cosa ricorda di te. Puoi incontrarli tutti prima di scegliere.']
   find('strong').textContent=title
   find('p').textContent=line
   art.hidden=!file
   if(file){art.src='./assets/carte/'+file+'.webp';art.alt=title}
   prev.disabled=index===0;skip.hidden=picking
   next.disabled=picking&&!selected
   next.classList.toggle('oath-confirm',picking)
   next.textContent=replay&&index===pages.length-1?"Chiudi":picking?'Stringi il patto':index===pages.length-1?'Incontra gli spiriti':'Avanti'
   for(const el of find('.summons').children){
     el.hidden=!picking;el.setAttribute('aria-pressed',String(selected?.id===el.dataset.spirit))
   }
 }
 const actors=spirits.map((spirit,i)=>{
   const el=document.createElement('button')
   el.dataset.spirit=spirit.id
   el.textContent=['Drago','Lupo','Corvo','Demone'][i]
   el.onclick=()=>{selected=spirit;show()}
   find('.summons').append(el)
   return {el,spirit,x:[1201,1316,1564,1679][i],y:1094-(i-1.5)*24,face:i<2?1:-1,walk:0,idle:2,altitude:0}
 })
 next.onclick=()=>{
   if(replay&&index===pages.length-1){root.remove();return}
   if(index<pages.length){index++;show();return}
   if(selected){root.remove();choose(selected.id)}
 }
 prev.onclick=()=>{index--;show()}
 skip.onclick=()=>{if(replay){root.remove();return}index=pages.length;show()}
 show()
 return (queue,h,u,zoom,w,height,time,draw,project)=>{
   for(const a of actors){
     const active=a.spirit===selected&&index===pages.length
     const phase=time*.003+a.x
     a.moving=active;a.walk=time*.007;a.idle=active?0:3
     a.altitude=active&&['corvo','drago'].includes(a.spirit.id)?19+4*Math.sin(phase):0
     const x=a.x+(active?18*Math.sin(phase):0)
     const [sx,sy]=project(a.x,a.y);a.el.style.left=sx+'px'
     a.el.style.top=(sy+4)+'px'
     queue.push({x,y:a.y,draw:()=>draw({...a,x},a.spirit)})
   }
 }
}
