// Orthographic cutouts. Artwork coordinates are independent of world units.
// Each silhouette has its own ground contact line, including openings in arches.
const scale=2880/1536
const layers=[
 ['santuario',346,'M119 342V175H150L191 129V87L220 7L253 90V124L300 48L349 124V85L381 6L410 90V129L450 171H476V344Z'],
 ['accademia',348,'M520 342V145L555 55L581 116L609 9L634 111L661 0H879L923 12L950 121L979 54L1012 147V343Z'],
 ['locanda',344,'M1047 342V196L1061 150H1100L1120 95L1232 100V85H1260V99H1298L1310 144H1354L1361 214L1375 229L1358 289H1324V344Z'],
 ['forgia',651,'M108 568L154 497V422H187V484L208 473V447H242L293 421L320 451V422H347V459H412L430 508L460 579V646H105Z'],
 ['archivio',655,'M868 523L901 453L908 428L917 452H993L1018 399L1045 452H1105L1114 429L1124 456L1155 522L1146 529V653H878V531Z'],
 ['serra',655,'M1180 650V530Q1180 479 1252 463Q1257 420 1312 400L1320 379L1327 400Q1380 419 1385 462Q1460 480 1465 531V650Z'],
 ['luna',614,'M631 444Q631 392 689 396L689 400C642 401 643 460 682 458Q697 457 704 436Q699 472 670 475V480L700 484V500L729 516L716 538V585H616V516L635 502V484L655 480V474Q632 468 631 444Z'],
 ['arco',962,'M263 962V879H272L278 858L287 880Q330 824 372 880L382 858L388 877H397V962H357V906Q330 860 302 906V962Z'],
 ['muroOvest',957,'M83 927V873L107 874V895H151V917H263V958H136Z'],
 ['muroEst',957,'M397 918H506V891H535L567 873V929L533 958H397Z'],
 ['acero',836,'M77 785Q65 744 109 743Q126 696 157 712Q195 674 222 721Q253 714 257 742L278 764L260 788L205 794L170 815V839H151L156 798Z'],
 ['riva',1005,'M0 955L44 925L64 948L94 921L144 958L175 939L222 966L182 1024H0Z'],
 ['cipressi',1024,'M619 1024L675 972L699 991L724 943L782 1024Z']
]
function lamp(x,y,base){
 return ['lamp',base,`M${x-11} ${base}v-18h7V${y+9}h-4v-15l8 -13 8 13v15h-4V${base-18}h7v18Z`]
}
for(const a of [[476,419,455],[846,419,455],[1154,419,455],[549,506,550],[780,506,550],[600,620,659],[733,620,659],[470,631,669],[867,631,669],[1170,631,669]])layers.push(lamp(...a))
for(const [x,y] of [[128,854],[208,874],[267,842],[432,868],[485,900]]){
 layers.push(['stone',y,`M${x-14} ${y}v-35q14 -22 28 0v35Z`])
}

// Each cutout is rasterised once at native resolution. Leave a one pixel
// bleed under the edge so fractional camera positions don't expose seams.
let cached
function split(img){
 if(cached?.img===img)return cached
 const base=document.createElement('canvas')
 base.width=img.naturalWidth;base.height=img.naturalHeight
 const ground=base.getContext('2d')
 ground.drawImage(img,0,0)
 const planes=layers.map(([name,feet,data])=>{
   const path=new Path2D(data)
   const left=Number(data.slice(1).split(" ")[0])
   // Relative paths have known local bounds.
   let x,y,w,h
   if(name==='lamp'){x=left-2;y=feet-68;w=26;h=70}
   else if(name==='stone'){x=left-2;y=feet-52;w=32;h=54}
   else [x,y,w,h]=bounds[name]
   const tile=document.createElement('canvas')
   tile.width=w;tile.height=h
   const c=tile.getContext('2d')
   c.translate(-x,-y);c.clip(path);c.drawImage(img,0,0)
   ground.save();ground.clip(path);ground.fillStyle='#241c36';ground.fill(path)
   ground.strokeStyle=ground.createPattern(img,'no-repeat');ground.lineWidth=4;ground.stroke(path);ground.restore()
   return {name,feet,x,y,w,h,tile}
 })
 return cached={img,base,planes}
}
const bounds={
 santuario:[116,4,363,343],accademia:[518,0,496,346],locanda:[1044,82,334,265],
 forgia:[102,418,361,231],archivio:[865,397,293,259],serra:[1177,377,291,276],
 luna:[612,390,120,199],arco:[260,853,140,111],muroOvest:[80,870,186,91],
 muroEst:[394,869,177,92],acero:[60,684,222,158],riva:[0,913,224,111],cipressi:[617,941,168,83]
}
// Hinges are placed on the actual jambs, below the fixed transom.
const portals={
 santuario:[278,282,44,37],accademia:[742,271,46,50],locanda:[1185,287,38,43],
 forgia:[370,585,32,53],archivio:[998,588,39,50],serra:[1298,564,46,74]
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let opening='',since=0
export function openDoor(id){
 if(!portals[id]||reduced.matches)return 0
 opening=id;since=performance.now()
 return 325
}
function door(ctx,img,id,time){
 const [x,y,w,h]=portals[id]
 const progress=Math.min(1,Math.max(0,(time-since)/320))
 if(opening!==id||time-since>750)return
 const angle=(1-(1-progress)**3)*1.44
 ctx.save();ctx.translate(x,y)
 const light=ctx.createLinearGradient(0,0,0,h)
 light.addColorStop(0,'#1a1025');light.addColorStop(.8,'#bc6635');light.addColorStop(1,'#ffecaf')
 ctx.fillStyle=light;ctx.fillRect(0,0,w,h);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
 for(const side of [1,-1]){
   ctx.save()
   ctx.translate(side===1?0:w,0)
   ctx.transform(side*Math.cos(angle),-.42*Math.sin(angle),0,1,0,0)
   if(side<0){ctx.translate(w/2,0);ctx.scale(-1,1)}
   ctx.drawImage(img,side===1?x:x+w/2,y,w/2,h,0,0,w/2,h)
   ctx.restore()
 }
 ctx.restore()
}
function shadow(ctx,x,y,r,depth){
 ctx.save();ctx.translate(x,y);ctx.scale(r,depth)
 const g=ctx.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,'#130d30a8');g.addColorStop(.72,'#190c343d');g.addColorStop(1,'#11072900')
 ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
function spill(ctx,x,y,w,d,color){
 ctx.save();ctx.translate(x,y);ctx.scale(w*2,d)
 const g=ctx.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,color);g.addColorStop(1,'#ffb34e00')
 ctx.fillStyle=g;ctx.fillRect(-1,-.4,2,1.4);ctx.restore()
}
export function relief(ctx,img,queue,visible,time,cameraX,depth){
 const {base,planes}=split(img)
 ctx.drawImage(base,0,0,2880,1920)
 ctx.save();ctx.scale(scale,scale)
 for(const {name,x,y,w,h,feet,tile} of planes){
   if(!visible((x+w/2)*scale,(y+h/2)*scale,Math.max(w,h)*scale/2+150))continue
   if(portals[name]){
     shadow(ctx,x+w*.53,feet,w*.6,34)
     const [a,b,c,d]=portals[name]
     spill(ctx,a+c/2,b+d,c*.48,62,opening===name&&time-since<750?'#ffcd86e6':'#ffc07369')
   }else if(name==='lamp'||name==='stone')shadow(ctx,x+w*.75,feet,w*.8,7)
   queue.push({y:feet*scale,scenery:true,draw(){
     ctx.save();ctx.scale(scale,scale)
     // Project the vertical relief about its ground contact line.
     if(depth<1){
       const tall=portals[name]||name==='acero'||name==='cipressi'
       const rise=tall?1.115:name==='lamp'||name==='stone'?1/depth:1
       const lean=tall?Math.max(-.043,Math.min(.043,(cameraX/scale-x-w*.5)*.00016)):0
       ctx.translate(0,feet);ctx.transform(1,0,lean,rise,0,0);ctx.translate(0,-feet)
     }
     ctx.drawImage(tile,x,y)
     if(portals[name])door(ctx,img,name,time)
     ctx.restore()
   }})
 }
 if(visible(1251,1053,280))shadow(ctx,676,632,159,40)
 ctx.restore()
}

// Light, water and smoke use screen-facing particles at different heights.
export function atmosphere3D(ctx,time,visible){
 if(reduced.matches)return
 ctx.save();ctx.scale(scale,scale)
 const t=time*.001
 ctx.globalCompositeOperation='screen'
 if(visible(1251,1053,280)){
   for(const [x,y,drop] of [[612,523,46],[668,534,51],[721,523,45],[670,491,34]]){
     for(let j=0;j<12;j++){
       const u=(j/12+t*1.72)%1
       ctx.fillStyle=j%3?'#bdffffb8':'#47ddffcf'
       ctx.fillRect(x+Math.sin(j*17)*3,y+u*u*drop,1,1+3*u)
     }
     for(let j=0;j<2;j++){
       const u=(j*.5+t*1.29)%1
       ctx.strokeStyle='rgba(201,255,255,'+(.82*(1-u))+')'
       ctx.beginPath();ctx.ellipse(x,y+drop,u*16,u*6,0,0,Math.PI*2);ctx.stroke()
     }
   }
 }
 for(const [x,y] of [[171,423],[225,448],[1245,83]]){
   if(!visible(x*scale,y*scale,170))continue
   for(let j=0;j<13;j++){
     const u=(t*.29+j/13)%1
     ctx.fillStyle='rgba(190,178,205,'+(.14*(1-u))+')'
     ctx.beginPath();ctx.arc(x+u*50+Math.sin(j*9+t)*4,y-56*u,3+u*7,0,Math.PI*2);ctx.fill()
   }
 }
 if(visible(550,1140,140)){
   spill(ctx,294,637,26,54,'#ff7b3288')
   for(let j=0;j<24;j++){
     const u=(t*(.52+.03*(j%7))+j*.237)%1
     ctx.fillStyle='rgba(255,172,51,'+(1-u)+')'
     ctx.fillRect(292+Math.sin(j*144+t*2)*(9+u*7),615-u*42,1.5,2.4)
   }
 }
 for(const x of [1101,1239]){
   if(!visible(x*scale,1740,220))continue
   for(let j=0;j<18;j++){
     const width=3+6*Math.cos(j+t)**2
     ctx.fillStyle='rgba(255,192,89,'+(.62-j*.032)+')'
     ctx.fillRect(x-width/2+Math.sin(t*3+j)*4,877+j*4,width,1.6)
   }
 }
 ctx.restore()
}

// A sprite's height above its feet determines how far each point of the
// shadow falls from the nearest lantern. Cache silhouettes per animation cell.
const silhouettes=new WeakMap()
export function cast(ctx,frame,x,y,width,height,lamps,flip=false){
 if(!frame?.width||!frame.height)return
 let mask=silhouettes.get(frame)
 if(!mask){
   mask=document.createElement('canvas')
   mask.width=frame.width;mask.height=frame.height
   const c=mask.getContext('2d')
   c.drawImage(frame,0,0);c.globalCompositeOperation='source-in'
   c.fillStyle='#100923';c.fillRect(0,0,mask.width,mask.height)
   silhouettes.set(frame,mask)
 }
 let dx=0,dy=0,total=0
 for(const [a,b] of lamps){
   const u=x-a,v=y-b-45,d=Math.hypot(u,v)
   if(d>360)continue
   const weight=(1-d/360)**2
   dx+=u*weight;dy+=v*weight;total+=weight
 }
 ctx.save()
 ctx.globalAlpha=.27
 ctx.translate(x,y)
 ctx.transform(flip?-1:1,0,-(.32+dx/(130*(total+.32))),-(.15+dy/(260*(total+.32))),0,0)
 ctx.drawImage(mask,-width/2,-height,width,height)
 ctx.restore()
}

export function petals(ctx,time,visible){
 if(reduced.matches)return
 const seconds=time/1000
 ctx.save()
 for(const [a,b] of [[592,205],[168,802],[107,320],[816,807],[1415,147],[421,486]]){
   if(!visible(a*scale,b*scale,460))continue
   for(let j=0;j<12;j++){
     const phase=(seconds*(.098+j*.003)+j*.712+a*.01)%1
     const angle=seconds*2+j*13
     const height=(1-phase)*215
     const x=a*scale+phase*182+Math.cos(angle)*21+Math.sin(j*23)*97
     const y=b*scale+Math.sin(j*17)*41+phase*65
     ctx.globalAlpha=Math.min(1,phase*9,(1-phase)*6)
     ctx.fillStyle='#1c133342';ctx.fillRect(x+height*.19,y,6,2)
     ctx.fillStyle=j%3?'#ffa1c7':'#ffc480'
     ctx.fillRect(x,y-height,2+Math.abs(Math.sin(angle))*4,3)
     ctx.fillStyle='#b84881';ctx.fillRect(x-1,y-height+3,4,2)
   }
 }
 ctx.restore()
}
