const fs=require('fs'),assert=require('assert/strict'),es=require('esbuild');
const read=f=>fs.readFileSync(f,'utf8');
let s=read('../assets/rad.js'),part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const code=part('const story','function Ti(').split('import {')[0]+s.match(/import .*? from .*?;/)[0]+part('const Oi =','function A(')+part('const Ca =','function ai(')+part('const so =','function ni(')+'export {Ia,$e,unlocks,Ce,Ja,Xi,lo,ia,landAt,thresholds,story,He,Ya,Ta,ca,Ra,Ma};';
let js=es.buildSync({stdin:{contents:code,resolveDir:require('path').resolve('../assets')},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const dummy=new Proxy(function(){return dummy},{get:(t,p)=>dummy,construct:()=>dummy});
const {Ia,$e,unlocks,Ce,Ja,Xi,lo,ia,landAt,thresholds,story,He,Ya,Ta,ca,Ra,Ma}=Function('document','window','navigator','let module={};'+js+';return module.exports')(dummy,dummy,dummy);
console.log(Ce.length,Object.keys(Ra).length,Ma.map(c=>[c.id,c.stadi[2].img?.length]));
let save=Ja(); assert.equal(save.zone,'radura_alba');assert.equal(Ce.filter(z=>Ta(save,z.id)).length,1)
let count=0,fails=0;
for(const z of [...Ce,...thresholds.map(d=>lo('radura_alba',d.tipo))]){
 const w=z.worldW,queue=[z.spawn.y*w+z.spawn.x],seen=new Uint8Array(w*z.worldH);
 if(!ia(z,z.spawn.x,z.spawn.y))console.log('spawn',z.id);
 for(let j=0;j<queue.length;j++)for(const p of [queue[j]+4,queue[j]-4,queue[j]+4*w,queue[j]-4*w]){
  if(seen[p])continue;seen[p]=1;if(ia(z,p%w,Math.floor(p/w)))queue.push(p)
 }
 const pts=z.exit?[z.exit,z.chest,...z.npcs,...z.loreProps]:[...z.exits,...z.npcs,...z.lapidi,...z.scrigni,...z.inspectables||[],...z.id==='radura_alba'?thresholds:[]];
 for(const p of pts){count++;if(!queue.some(q=>Math.hypot(q%w-p.x,Math.floor(q/w)-p.y)<(p.tipo?59:70))){console.log('blocked',z.id,p.id||p.tipo);fails++}}
 if(!z.exit){assert(Ta(save,z.id));const req=z.exits.find(e=>e.need)?.need||'arcimago_eclissi';assert(story[req]);save.sconfitti[req]=true}
}
for(const c of Ma){
 save.compagni.attivo=c.id;save.compagni.sbloccati=[c.id];save.compagni.stati[c.id].xp=250;save.started=true;save.zone='valbruma';save.coordSpace='native1280';const saved=Xi(JSON.parse(JSON.stringify(save)));assert.equal(saved.zone,'valbruma');assert.equal(He(saved,c.id).stage,3);assert.equal(saved.compagni.attivo,c.id);assert.equal(Object.keys(saved.sconfitti).length,10)
}
console.log({count,fails});assert.equal(fails,0)
const state=Ja(),result={sfida:'novizio_tutorial',esito:'sconfitta',t:Date.now()+1};
const sim=Function('p','Ra','Ce','Ta','Ia','He','$e','unlocks','story','localStorage','const k=Ce[0],_a="test",Me=()=>{},ee=Me,re=Me,ce=Me,clearReceipt=Me;'+part('async function po()', 'function uo(')+';return po')(state,Ra,Ce,Ta,Ia,He,$e,unlocks,story,{getItem:()=>JSON.stringify(result)});
(async()=>{
 await sim();assert(!state.tutorialDone);assert.equal(state.vittorie,0);
 result.t++;result.esito='vittoria';await sim();assert(state.tutorialDone);const coins=state.oboli;assert.equal(state.vittorie,1);
 await sim();assert.equal(state.oboli,coins);assert.equal(state.vittorie,1);
 result.t++;await sim();assert.equal(state.oboli,coins+Math.round(Ra[result.sfida].oboli/2));const updated=state.oboli;state.updatedAt=result.t+1;result.t--;await sim();assert.equal(state.oboli,updated);console.log('Duel rewards OK (including stale and duplicate receipts)');
})();

// Validate the actual priority of interact(), including competing targets.
const nearby=Function('thresholds','p',part('function ua()', 'async function Je()')+
 ';return (zone,point)=>{k=zone;M=zone.exit?zone:null;b=point;return ua()};var k,M,b')(thresholds,Ja())
let transitions=0
for(const step of [4,7,9]){
 let total=0
 for(const z of [...Ce,...thresholds.map(d=>lo('radura_alba',d.tipo))]){
  const targets=z.exit?[z.exit,z.chest,...z.npcs,...z.loreProps]:[...z.exits,...z.npcs,...z.lapidi,...z.scrigni,...z.inspectables||[],...z.id==='radura_alba'?thresholds:[]]
  const missing=new Set(targets),w=z.worldW,queue=[z.spawn.y*w+z.spawn.x],seen=new Uint8Array(w*z.worldH)
  assert(ia(z,z.spawn.x,z.spawn.y),z.id)
  for(let j=0;j<queue.length;j++){
    const q=queue[j]
    missing.delete(nearby(z,{x:q%w,y:Math.floor(q/w)})?.obj)
    for(const n of [q-step,q+step,q-w*step,q+w*step]){
      if(seen[n])continue
      seen[n]=1
      if(ia(z,n%w,Math.floor(n/w)))queue.push(n)
    }
  }
  for(const t of missing)console.log('unreachable',step,z.id,t.id||t.tipo||t.label)
  total+=missing.size
  for(const source of Ce)for(const e of source.exits.filter(e=>e.to===z.id)){
    if(step===4)transitions++
    if(!ia(z,e.tx,e.ty)||!queue.some(q=>Math.hypot(q%w-e.tx,Math.floor(q/w)-e.ty)<step)){
      console.log('arrival',z.id,e.tx,e.ty);total++
    }
  }
 }
 console.log({step,total,transitions})
 if(total)process.exitCode=1
}
const old=Ja(),actor={x:100,y:100}
old.oboli=120;old.mapVer=4
landAt(Ce[0],actor,old)
assert.equal(old.oboli,120);assert.equal(old.mapVer,5)
assert.deepEqual(actor,Ce[0].spawn)
const blocked={x:1707,y:450}
landAt(Ce[7],blocked,old)
assert(ia(Ce[7],blocked.x,blocked.y)&&blocked.x>1600)
// Sweep both ways through the southern junctions and onto the timber landing.
const walk=[[417,423],[417,612],[205,612],[205,540],[205,612],[417,612],[417,420],[728,420],[728,536],[728,420],[932,420],[930,275],[928,260],[921,257],[920,246],[910,239],[910,228]].map(pair=>pair.map(v=>3*v))
for(let j=1;j<walk.length;j++){
 const [x,y]=walk[j-1],[u,v]=walk[j],length=Math.hypot(u-x,v-y)
 for(let i=0;i<=length;i++)assert(ia(Ce[0],x+i*(u-x)/length,y+i*(v-y)/length),'path '+j)
}
const write=Function('localStorage','Xa','const xa="test";'+part('function Yi(','function Ji(')+'return Yi')({setItem(){throw Error('quota')}},()=>1)
const original={updatedAt:345,zone:'radura_alba'}
assert(!write(original))
assert.equal(original.updatedAt,345)

// Every atlas route must end with the right interaction, even around residents.
const {route}=Function('let module={};'+es.buildSync({entryPoints:['../assets/atlante.js'],bundle:true,format:'cjs',write:false}).outputFiles[0].text+';return module.exports')()
const town=Ce[0],places=[...thresholds,...town.inspectables.filter(t=>['rad_molo','rad_memoria','insp_rad_fontana'].includes(t.id)),...town.exits]
for(const start of [town.spawn,...places])for(const goal of places){
 if(start===goal)continue
 const line=route(town,start,goal,ia)
 assert(line.length,goal.id||goal.tipo)
 let prev=start
 for(const pt of line){
  for(let t=0;t<=1;t+=.125)assert(ia(town,prev.x+(pt.x-prev.x)*t,prev.y+(pt.y-prev.y)*t),'segment '+JSON.stringify(pt))
  prev=pt
 }
 assert.equal(nearby(town,prev)?.obj,goal)
}
console.log('100 atlas paths OK')

// Companion replacement must be idempotent and preserve inactive ownership too.
assert.equal(unlocks.scriba_cripta,'corvo')
assert.deepEqual(Ma.map(c=>c.id),['drago','lupo','corvo','demone'])
for(const xp of [0,99,100,249,250,493])for(const active of ['nonmorto','lupo']){
 const prev=Ja()
 prev.compagni={attivo:active,sbloccati:['nonmorto','lupo'],stati:{nonmorto:{xp},lupo:{xp:81}}}
 const migrated=Xi(prev),c=migrated.compagni
 assert.equal(c.attivo,active==='lupo'?'lupo':'corvo')
 assert.deepEqual(c.sbloccati,['corvo','lupo'])
 assert.equal(c.stati.lupo.xp,81);assert.equal(c.stati.corvo.xp,xp)
 assert.equal(He(migrated,'corvo').stage,xp>=250?3:xp>=100?2:1)
 assert.deepEqual(Xi(migrated).compagni,c)
}
const {place,follow}=Function('let module={};'+es.buildSync({entryPoints:['../assets/seguito.js'],bundle:true,format:'cjs',write:false}).outputFiles[0].text+';return module.exports')()
for(const {id} of Ma)for(const hz of [20,60]){
 const zone=Ce[0],free=(x,y)=>ia(zone,x,y)
 const hero={x:1251,y:1269},pet={}
 place(pet,hero,free)
 const advance=()=>{
   const before={...pet}
   follow(pet,hero,id,1/hz,free)
   assert(free(pet.x,pet.y),id+' clipped '+pet.x+','+pet.y)
   assert(Math.hypot(before.x-pet.x,before.y-pet.y)<=341/hz,id+' jumped')
 }
 for(const [x,y] of [...walk,...walk.slice().reverse()]){
   const u=hero.x,v=hero.y,n=Math.ceil(Math.hypot(x-u,y-v)*hz/205)
   for(let j=1;j<=n;j++){
     hero.x=u+(x-u)*j/n;hero.y=v+(y-v)*j/n;advance()
   }
   for(let j=0;j<hz*3;j++)advance()
   const d=Math.hypot(hero.x-pet.x,hero.y-pet.y)
   assert(d<78&&d>=34,id+' gap '+d+' at '+x+','+y)
   assert.equal(pet.altitude,0)
 }
}
console.log('Legacy companions and return journeys at 20/60 Hz OK')
